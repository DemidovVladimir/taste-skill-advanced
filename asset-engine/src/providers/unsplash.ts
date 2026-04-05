import type { AssetRequest, ScoredAsset, SearchProvider } from '../types.js'
import { scoreAsset, compositeScore } from '../scorer.js'

const BASE = 'https://api.unsplash.com'

interface UnsplashPhoto {
  id: string
  width: number
  height: number
  description: string | null
  alt_description: string | null
  tags?: { title: string }[]
  urls: { raw: string; full: string; regular: string; small: string }
  user: { name: string }
}

function buildQuery(req: AssetRequest): string {
  const parts = [req.description, req.mood]
  if (req.palette?.background === 'dark') parts.push('dark moody')
  if (req.palette?.background === 'light') parts.push('bright clean')
  return parts.join(' ')
}

function orientationParam(req: AssetRequest): string {
  const ratio = req.aspectRatio
  if (ratio === '9:16' || ratio === '4:5') return 'portrait'
  if (ratio === '1:1') return 'squarish'
  return 'landscape'
}

export class UnsplashProvider implements SearchProvider {
  name = 'unsplash'
  private accessKey: string

  constructor(accessKey: string) {
    this.accessKey = accessKey
  }

  async search(request: AssetRequest): Promise<ScoredAsset[]> {
    // Unsplash only has images, skip video requests
    if (request.type === 'video') return []

    const query = buildQuery(request)
    const orientation = orientationParam(request)

    const params = new URLSearchParams({
      query,
      orientation,
      per_page: '30',
    })

    const res = await fetch(`${BASE}/search/photos?${params}`, {
      headers: { Authorization: `Client-ID ${this.accessKey}` },
    })

    if (!res.ok) {
      console.error(`Unsplash ${res.status}: ${await res.text()}`)
      return []
    }

    const data = await res.json()
    const photos: UnsplashPhoto[] = data.results ?? []

    return photos.map((p) => {
      const tags = (p.tags ?? []).map((t) => t.title)
      const desc = p.description ?? p.alt_description ?? ''

      const breakdown = scoreAsset(
        { width: p.width, height: p.height, tags, description: desc },
        request
      )

      // Construct optimized URL with Unsplash params
      const optimizedUrl = `${p.urls.raw}&w=${request.minWidth ?? 1920}&q=85&fm=webp&fit=crop`

      return {
        url: optimizedUrl,
        thumbnailUrl: p.urls.small,
        width: p.width,
        height: p.height,
        type: 'image' as const,
        source: 'unsplash' as const,
        score: compositeScore(breakdown),
        scoreBreakdown: breakdown,
        attribution: `Photo by ${p.user.name} on Unsplash`,
      }
    }).sort((a, b) => b.score - a.score)
  }
}
