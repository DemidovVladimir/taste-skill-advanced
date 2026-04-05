import type { AssetRequest, ScoredAsset, SearchProvider } from '../types.js'
import { scoreAsset, compositeScore } from '../scorer.js'

const BASE = 'https://api.pexels.com'

interface PexelsPhoto {
  id: number
  width: number
  height: number
  alt: string
  src: { original: string; large2x: string; large: string }
  photographer: string
}

interface PexelsVideo {
  id: number
  width: number
  height: number
  video_files: { link: string; width: number; height: number; quality: string }[]
  user: { name: string }
}

function buildQuery(req: AssetRequest): string {
  // Combine description + mood for richer search
  const parts = [req.description, req.mood]
  if (req.palette?.background === 'dark') parts.push('dark')
  if (req.palette?.background === 'light') parts.push('bright')
  return parts.join(' ')
}

function orientationParam(req: AssetRequest): string {
  const ratio = req.aspectRatio
  if (ratio === '9:16' || ratio === '4:5') return 'portrait'
  if (ratio === '1:1') return 'square'
  return 'landscape'
}

export class PexelsProvider implements SearchProvider {
  name = 'pexels'
  private apiKey: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async search(request: AssetRequest): Promise<ScoredAsset[]> {
    const query = buildQuery(request)
    const orientation = orientationParam(request)

    const endpoint = request.type === 'video'
      ? `${BASE}/videos/search`
      : `${BASE}/v1/search`

    const params = new URLSearchParams({
      query,
      orientation,
      per_page: '30',
    })

    const res = await fetch(`${endpoint}?${params}`, {
      headers: { Authorization: this.apiKey },
    })

    if (!res.ok) {
      console.error(`Pexels ${res.status}: ${await res.text()}`)
      return []
    }

    const data = await res.json()

    if (request.type === 'video') {
      const videos: PexelsVideo[] = data.videos ?? []
      return videos.map((v) => {
        const best = v.video_files
          .filter((f) => f.quality === 'hd' || f.quality === 'sd')
          .sort((a, b) => b.width - a.width)[0]

        const breakdown = scoreAsset(
          { width: v.width, height: v.height, description: query },
          request
        )
        return {
          url: best?.link ?? v.video_files[0].link,
          thumbnailUrl: best?.link ?? v.video_files[0].link,
          width: v.width,
          height: v.height,
          type: 'video' as const,
          source: 'pexels' as const,
          score: compositeScore(breakdown),
          scoreBreakdown: breakdown,
          attribution: `Video by ${v.user.name} on Pexels`,
        }
      }).sort((a, b) => b.score - a.score)
    }

    const photos: PexelsPhoto[] = data.photos ?? []
    return photos.map((p) => {
      const breakdown = scoreAsset(
        { width: p.width, height: p.height, tags: [p.alt], description: p.alt },
        request
      )
      return {
        url: p.src.large2x,
        thumbnailUrl: p.src.large,
        width: p.width,
        height: p.height,
        type: 'image' as const,
        source: 'pexels' as const,
        score: compositeScore(breakdown),
        scoreBreakdown: breakdown,
        attribution: `Photo by ${p.photographer} on Pexels`,
      }
    }).sort((a, b) => b.score - a.score)
  }
}
