import type { AssetRequest, ScoredAsset, GenerationProvider, AspectRatio } from '../types.js'

const FAL_BASE = 'https://fal.run/fal-ai/nano-banana-2'
const NANOPHOTO_BASE = 'https://nanophoto.ai/api/nano-banana-2'

function buildPrompt(request: AssetRequest): string {
  const parts: string[] = []

  // Style prefix based on mood
  const moodStyles: Record<string, string> = {
    minimal: 'clean minimal composition, negative space, subtle tones',
    luxury: 'luxury editorial photography, rich textures, warm tones, premium feel',
    editorial: 'high-end editorial photography, magazine quality, sharp focus',
    corporate: 'modern professional photography, clean lighting, corporate environment',
    energetic: 'dynamic composition, vibrant colors, sense of motion and energy',
    cinematic: 'cinematic photography, dramatic lighting, deep shadows, wide angle',
    abstract: 'abstract artistic composition, organic textures, fluid forms',
    nature: 'landscape photography, natural light, atmospheric, high detail',
    tech: 'futuristic technology aesthetic, clean digital interface, cool tones',
  }

  parts.push(moodStyles[request.mood] ?? 'professional photography')
  parts.push(request.description)

  if (request.palette?.background === 'dark') {
    parts.push('dark background, moody lighting')
  } else if (request.palette?.background === 'light') {
    parts.push('bright, well-lit, light background')
  }

  // Negative prompt via exclusion keywords
  if (request.exclude?.length) {
    parts.push(`without: ${request.exclude.join(', ')}`)
  }

  parts.push('no text, no watermark, no logos, 8k quality')

  return parts.join('. ')
}

function mapAspectRatio(ratio: AspectRatio): string {
  // fal.ai accepts these aspect ratios directly
  const map: Record<AspectRatio, string> = {
    '16:9': '16:9',
    '4:3': '4:3',
    '1:1': '1:1',
    '9:16': '9:16',
    '4:5': '4:5',
    '21:9': '21:9',
  }
  return map[ratio] ?? '16:9'
}

/**
 * Generate via fal.ai (preferred -- synchronous mode, cleaner API).
 */
async function generateViaFal(
  request: AssetRequest,
  apiKey: string
): Promise<ScoredAsset> {
  const prompt = buildPrompt(request)

  const res = await fetch(FAL_BASE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Key ${apiKey}`,
    },
    body: JSON.stringify({
      prompt,
      num_images: 1,
      resolution: '2K',
      aspect_ratio: mapAspectRatio(request.aspectRatio),
      output_format: 'webp',
      sync_mode: true,
      safety_tolerance: 4,
    }),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`fal.ai ${res.status}: ${text}`)
  }

  const data = await res.json()
  const image = data.images?.[0]

  if (!image) {
    throw new Error('fal.ai returned no images')
  }

  return {
    url: image.url,
    thumbnailUrl: image.url,
    width: image.width ?? 1920,
    height: image.height ?? 1080,
    type: 'image',
    source: 'generated',
    score: 1.0, // Generated to spec, perfect match by definition
    scoreBreakdown: {
      keywordMatch: 1,
      aspectFit: 1,
      resolution: 1,
      moodMatch: 1,
    },
  }
}

/**
 * Generate via NanoPhoto.ai (fallback -- async with polling).
 */
async function generateViaNanoPhoto(
  request: AssetRequest,
  apiKey: string
): Promise<ScoredAsset> {
  const prompt = buildPrompt(request)

  // Start generation
  const genRes = await fetch(`${NANOPHOTO_BASE}/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      prompt,
      mode: 'generate',
      aspectRatio: mapAspectRatio(request.aspectRatio),
      imageQuality: '2K',
    }),
  })

  if (!genRes.ok) {
    const text = await genRes.text()
    throw new Error(`NanoPhoto ${genRes.status}: ${text}`)
  }

  const genData = await genRes.json()
  const generationId: string = genData.generationId

  // Poll for completion (max 60 seconds)
  const deadline = Date.now() + 60_000
  while (Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, 4000))

    const checkRes = await fetch(`${NANOPHOTO_BASE}/check-status`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ generationId }),
    })

    if (!checkRes.ok) continue

    const checkData = await checkRes.json()

    if (checkData.status === 'completed' && checkData.imageUrl) {
      return {
        url: checkData.imageUrl,
        thumbnailUrl: checkData.imageUrl,
        width: 1920,
        height: 1080,
        type: 'image',
        source: 'generated',
        score: 1.0,
        scoreBreakdown: {
          keywordMatch: 1,
          aspectFit: 1,
          resolution: 1,
          moodMatch: 1,
        },
      }
    }

    if (checkData.status === 'failed') {
      throw new Error(`NanoPhoto generation failed: ${checkData.error ?? 'unknown'}`)
    }
  }

  throw new Error('NanoPhoto generation timed out after 60s')
}

export class NanoBananaProvider implements GenerationProvider {
  name = 'nano-banana'
  private falKey?: string
  private nanoPhotoKey?: string

  constructor(opts: { falKey?: string; nanoPhotoKey?: string }) {
    this.falKey = opts.falKey
    this.nanoPhotoKey = opts.nanoPhotoKey
  }

  async generate(request: AssetRequest): Promise<ScoredAsset> {
    // Try fal.ai first (synchronous, faster)
    if (this.falKey) {
      try {
        return await generateViaFal(request, this.falKey)
      } catch (err) {
        console.warn(`fal.ai failed, trying NanoPhoto fallback:`, err)
      }
    }

    // Fallback to NanoPhoto.ai
    if (this.nanoPhotoKey) {
      return await generateViaNanoPhoto(request, this.nanoPhotoKey)
    }

    throw new Error(
      'No AI generation API key configured. Set FAL_KEY or NANOPHOTO_API_KEY in .env'
    )
  }
}
