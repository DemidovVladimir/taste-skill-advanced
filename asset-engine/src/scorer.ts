import type { AssetRequest, AspectRatio, ScoredAsset } from './types.js'

const ASPECT_RATIOS: Record<AspectRatio, number> = {
  '21:9': 21 / 9,
  '16:9': 16 / 9,
  '4:3': 4 / 3,
  '1:1': 1,
  '4:5': 4 / 5,
  '9:16': 9 / 16,
}

/**
 * Mood-associated keyword banks. When an asset's source tags/description
 * overlap with these, the mood score increases.
 */
const MOOD_KEYWORDS: Record<string, string[]> = {
  minimal: ['minimal', 'clean', 'simple', 'white space', 'monochrome', 'flat', 'geometric'],
  luxury: ['luxury', 'gold', 'marble', 'silk', 'elegant', 'premium', 'sophisticated', 'rich'],
  editorial: ['editorial', 'magazine', 'fashion', 'portrait', 'studio', 'artistic', 'curated'],
  corporate: ['office', 'business', 'professional', 'meeting', 'corporate', 'workspace', 'team'],
  energetic: ['dynamic', 'motion', 'energy', 'vibrant', 'action', 'speed', 'bold', 'bright'],
  cinematic: ['cinematic', 'film', 'dramatic', 'dark', 'moody', 'shadow', 'contrast', 'atmospheric'],
  abstract: ['abstract', 'texture', 'pattern', 'gradient', 'fluid', 'organic', 'waves', 'particles'],
  nature: ['nature', 'landscape', 'ocean', 'mountain', 'forest', 'sky', 'water', 'sunset'],
  tech: ['technology', 'digital', 'code', 'data', 'circuit', 'interface', 'screen', 'futuristic'],
}

/**
 * Score how well a candidate asset fits the request.
 * Returns a normalized 0-1 score with a breakdown.
 */
export function scoreAsset(
  candidate: {
    width: number
    height: number
    tags?: string[]
    description?: string
  },
  request: AssetRequest
): ScoredAsset['scoreBreakdown'] {
  // --- Keyword match (0-1) ---
  const searchTerms = request.description.toLowerCase().split(/\s+/)
  const candidateText = [
    ...(candidate.tags ?? []),
    candidate.description ?? '',
  ]
    .join(' ')
    .toLowerCase()

  let keywordHits = 0
  for (const term of searchTerms) {
    if (term.length > 2 && candidateText.includes(term)) keywordHits++
  }
  const keywordMatch = searchTerms.length > 0
    ? Math.min(keywordHits / Math.max(searchTerms.length * 0.5, 1), 1)
    : 0.5

  // Penalize if excluded terms appear
  let excludePenalty = 0
  if (request.exclude) {
    for (const ex of request.exclude) {
      if (candidateText.includes(ex.toLowerCase())) excludePenalty += 0.3
    }
  }

  // --- Aspect ratio fit (0-1) ---
  const targetRatio = ASPECT_RATIOS[request.aspectRatio]
  const candidateRatio = candidate.width / candidate.height
  const ratioDiff = Math.abs(targetRatio - candidateRatio) / targetRatio
  const aspectFit = Math.max(1 - ratioDiff * 2, 0)

  // --- Resolution (0-1) ---
  const minW = request.minWidth ?? 1280
  const resolution = candidate.width >= minW
    ? 1
    : candidate.width >= minW * 0.7
      ? 0.7
      : 0.3

  // --- Mood match (0-1) ---
  const moodTerms = MOOD_KEYWORDS[request.mood] ?? []
  let moodHits = 0
  for (const term of moodTerms) {
    if (candidateText.includes(term)) moodHits++
  }
  const moodMatch = moodTerms.length > 0
    ? Math.min(moodHits / Math.max(moodTerms.length * 0.3, 1), 1)
    : 0.5

  return {
    keywordMatch: Math.max(keywordMatch - excludePenalty, 0),
    aspectFit,
    resolution,
    moodMatch,
  }
}

/**
 * Weighted composite score from breakdown.
 */
export function compositeScore(breakdown: ScoredAsset['scoreBreakdown']): number {
  return (
    breakdown.keywordMatch * 0.35 +
    breakdown.aspectFit * 0.25 +
    breakdown.resolution * 0.15 +
    breakdown.moodMatch * 0.25
  )
}

/**
 * Minimum threshold to accept a stock result vs falling back to generation.
 */
export const GENERATION_THRESHOLD = 0.45
