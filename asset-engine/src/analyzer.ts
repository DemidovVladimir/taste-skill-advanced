import type { AssetRequest, Mood, AssetType, AspectRatio } from './types.js'

/**
 * Section patterns the analyzer looks for in blueprint/website descriptions.
 * Each maps to default asset requirements.
 */
const SECTION_PATTERNS: {
  pattern: RegExp
  defaults: Partial<AssetRequest>
}[] = [
  {
    pattern: /hero|landing|splash|banner/i,
    defaults: {
      section: 'hero',
      type: 'video',
      aspectRatio: '16:9',
      minWidth: 1920,
    },
  },
  {
    pattern: /about|story|mission/i,
    defaults: {
      section: 'about',
      type: 'image',
      aspectRatio: '4:3',
      minWidth: 1280,
    },
  },
  {
    pattern: /service|feature|capability/i,
    defaults: {
      section: 'services',
      type: 'video',
      aspectRatio: '16:9',
      minWidth: 1280,
    },
  },
  {
    pattern: /portfolio|work|project|case.?study/i,
    defaults: {
      section: 'work',
      type: 'video',
      aspectRatio: '16:9',
      minWidth: 1440,
    },
  },
  {
    pattern: /testimonial|review|quote/i,
    defaults: {
      section: 'testimonial',
      type: 'image',
      aspectRatio: '1:1',
      minWidth: 400,
    },
  },
  {
    pattern: /contact|cta|footer/i,
    defaults: {
      section: 'contact',
      type: 'image',
      aspectRatio: '16:9',
      minWidth: 1920,
    },
  },
  {
    pattern: /card|grid|gallery/i,
    defaults: {
      section: 'card',
      type: 'image',
      aspectRatio: '4:3',
      minWidth: 800,
    },
  },
]

/**
 * Infer mood from text cues in a blueprint or website description.
 */
function inferMood(text: string): Mood {
  const lower = text.toLowerCase()
  const signals: [Mood, string[]][] = [
    ['luxury', ['luxury', 'premium', 'elegant', 'yacht', 'gold', 'marble', 'exclusive']],
    ['minimal', ['minimal', 'clean', 'simple', 'whitespace', 'sparse']],
    ['editorial', ['editorial', 'magazine', 'instrument serif', 'serif', 'fashion']],
    ['cinematic', ['cinematic', 'film', 'dramatic', 'dark', 'moody', 'shadow']],
    ['abstract', ['abstract', 'gradient', 'fluid', 'particles', 'organic', 'texture']],
    ['nature', ['nature', 'ocean', 'forest', 'mountain', 'landscape', 'sea', 'water']],
    ['tech', ['tech', 'digital', 'data', 'saas', 'platform', 'dashboard', 'interface']],
    ['energetic', ['energetic', 'vibrant', 'dynamic', 'bold', 'action']],
    ['corporate', ['corporate', 'business', 'office', 'professional']],
  ]

  let bestMood: Mood = 'cinematic'
  let bestCount = 0

  for (const [mood, keywords] of signals) {
    const count = keywords.filter((k) => lower.includes(k)).length
    if (count > bestCount) {
      bestCount = count
      bestMood = mood
    }
  }

  return bestMood
}

/**
 * Detect if the overall palette is dark or light.
 */
function inferPalette(text: string): { primary: string; background: 'dark' | 'light' } {
  const lower = text.toLowerCase()
  const darkSignals = ['bg-black', 'bg-slate-900', 'dark', 'black background', '#000', 'text-white']
  const lightSignals = ['bg-white', 'light', 'white background', '#fff', '#f8f8f8', 'text-black']

  const darkScore = darkSignals.filter((s) => lower.includes(s)).length
  const lightScore = lightSignals.filter((s) => lower.includes(s)).length

  return {
    primary: darkScore >= lightScore ? '#ffffff' : '#000000',
    background: darkScore >= lightScore ? 'dark' : 'light',
  }
}

export interface AnalyzedSlot {
  /** Auto-detected section type */
  section: string
  /** Inferred description for search */
  description: string
  /** Whether this slot already has an asset URL */
  hasExistingUrl: boolean
  /** The existing URL if found */
  existingUrl?: string
  /** Generated asset request */
  request: AssetRequest
}

/**
 * Analyze a blueprint markdown file and extract asset slots that need filling.
 *
 * Returns a list of asset requests derived from the blueprint's structure,
 * with existing URLs noted (so they can be skipped or replaced).
 */
export function analyzeBlueprint(content: string): AnalyzedSlot[] {
  const slots: AnalyzedSlot[] = []
  const mood = inferMood(content)
  const palette = inferPalette(content)

  // Find sections with video/image URLs
  const urlPattern = /(?:url|src|video|image)[:\s]*[`"']?(https?:\/\/[^\s`"'<>]+)/gi
  const existingUrls = new Set<string>()
  let match: RegExpExecArray | null

  while ((match = urlPattern.exec(content)) !== null) {
    existingUrls.add(match[1])
  }

  // Split by markdown headings to find section blocks
  const sections = content.split(/^#{1,4}\s+/m).filter(Boolean)

  for (const section of sections) {
    const firstLine = section.split('\n')[0].trim()

    // Match against known patterns
    for (const { pattern, defaults } of SECTION_PATTERNS) {
      if (pattern.test(firstLine) || pattern.test(section.slice(0, 300))) {
        // Extract any URLs in this section
        const sectionUrls: string[] = []
        const localUrlMatch = section.matchAll(
          /https?:\/\/[^\s`"'<>)]+/g
        )
        for (const m of localUrlMatch) {
          if (m[0].match(/\.(mp4|webm|mov|jpg|jpeg|png|webp|gif)/i)) {
            sectionUrls.push(m[0])
          }
        }

        // Build a description from the section content
        const descLines = section
          .split('\n')
          .filter((l) => l.trim() && !l.startsWith('#') && !l.startsWith('|') && !l.startsWith('-'))
          .slice(0, 3)
          .join(' ')
          .replace(/[`*_]/g, '')
          .slice(0, 200)

        const description = descLines || firstLine

        const request: AssetRequest = {
          section: defaults.section ?? 'general',
          description,
          mood,
          type: (defaults.type ?? 'image') as AssetType,
          aspectRatio: (defaults.aspectRatio ?? '16:9') as AspectRatio,
          palette,
          minWidth: defaults.minWidth ?? 1280,
        }

        const hasExistingUrl = sectionUrls.length > 0

        slots.push({
          section: defaults.section ?? firstLine.slice(0, 40),
          description,
          hasExistingUrl,
          existingUrl: sectionUrls[0],
          request,
        })

        break // Only match first pattern per section
      }
    }
  }

  return slots
}

/**
 * Analyze a website config/description and generate asset requests
 * for all visual slots that need filling.
 */
export function analyzeWebsiteSpec(spec: {
  name: string
  sections: {
    name: string
    purpose: string
    assetType?: AssetType
    aspectRatio?: AspectRatio
  }[]
  mood?: Mood
  palette?: { primary: string; background: 'dark' | 'light' }
}): AssetRequest[] {
  return spec.sections.map((section) => ({
    section: section.name,
    description: section.purpose,
    mood: spec.mood ?? 'cinematic',
    type: section.assetType ?? 'image',
    aspectRatio: section.aspectRatio ?? '16:9',
    palette: spec.palette,
    minWidth: 1920,
  }))
}
