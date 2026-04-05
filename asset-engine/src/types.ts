export type AssetType = 'image' | 'video'

export type AspectRatio = '16:9' | '4:3' | '1:1' | '9:16' | '4:5' | '21:9'

export type Mood =
  | 'minimal'
  | 'luxury'
  | 'editorial'
  | 'corporate'
  | 'energetic'
  | 'cinematic'
  | 'abstract'
  | 'nature'
  | 'tech'

export interface AssetRequest {
  /** What section this asset is for (e.g. "hero background", "services card") */
  section: string
  /** What the asset should depict or convey */
  description: string
  /** Target mood/aesthetic */
  mood: Mood
  /** Preferred asset type */
  type: AssetType
  /** Preferred aspect ratio */
  aspectRatio: AspectRatio
  /** Color palette context -- helps scoring */
  palette?: {
    primary: string
    background: 'dark' | 'light'
  }
  /** Keywords that must NOT appear (e.g. "people", "text overlay") */
  exclude?: string[]
  /** Minimum width in pixels */
  minWidth?: number
}

export interface ScoredAsset {
  url: string
  thumbnailUrl: string
  width: number
  height: number
  type: AssetType
  source: 'pexels' | 'unsplash' | 'generated'
  /** 0-1 relevance score */
  score: number
  /** Attribution string (required for stock) */
  attribution?: string
  /** Why this score was assigned */
  scoreBreakdown: {
    keywordMatch: number
    aspectFit: number
    resolution: number
    moodMatch: number
  }
}

export interface AssetResult {
  request: AssetRequest
  /** Best match found, or generated fallback */
  selected: ScoredAsset
  /** All candidates considered, sorted by score */
  candidates: ScoredAsset[]
  /** Whether AI generation was used */
  wasGenerated: boolean
}

export interface SearchProvider {
  name: string
  search(request: AssetRequest): Promise<ScoredAsset[]>
}

export interface GenerationProvider {
  name: string
  generate(request: AssetRequest): Promise<ScoredAsset>
}
