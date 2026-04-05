import type {
  AssetRequest,
  AssetResult,
  ScoredAsset,
  SearchProvider,
  GenerationProvider,
} from './types.js'
import { GENERATION_THRESHOLD } from './scorer.js'

export interface EngineConfig {
  searchProviders: SearchProvider[]
  generationProvider?: GenerationProvider
  /** Override the score threshold below which we generate instead of using stock */
  generationThreshold?: number
  /** Max candidates to return in results */
  maxCandidates?: number
}

export class AssetEngine {
  private searchProviders: SearchProvider[]
  private generationProvider?: GenerationProvider
  private threshold: number
  private maxCandidates: number

  constructor(config: EngineConfig) {
    this.searchProviders = config.searchProviders
    this.generationProvider = config.generationProvider
    this.threshold = config.generationThreshold ?? GENERATION_THRESHOLD
    this.maxCandidates = config.maxCandidates ?? 10
  }

  /**
   * Find or generate the best asset for a request.
   *
   * Algorithm:
   * 1. Search all stock providers in parallel
   * 2. Merge and deduplicate results
   * 3. Sort by composite score
   * 4. If best score >= threshold → use it
   * 5. If best score < threshold → generate with Nano Banana
   */
  async findAsset(request: AssetRequest): Promise<AssetResult> {
    console.log(`\n🔍 Searching for: "${request.description}" (${request.mood}, ${request.type})`)

    // 1. Search all providers in parallel
    const searchResults = await Promise.allSettled(
      this.searchProviders.map((p) => p.search(request))
    )

    // 2. Merge results
    const allCandidates: ScoredAsset[] = []
    for (const result of searchResults) {
      if (result.status === 'fulfilled') {
        allCandidates.push(...result.value)
      } else {
        console.warn(`Search provider failed:`, result.reason)
      }
    }

    // 3. Sort by score descending
    allCandidates.sort((a, b) => b.score - a.score)

    const topCandidates = allCandidates.slice(0, this.maxCandidates)
    const bestStock = topCandidates[0]

    console.log(`   Found ${allCandidates.length} candidates`)
    if (bestStock) {
      console.log(`   Best score: ${bestStock.score.toFixed(3)} from ${bestStock.source}`)
      console.log(`   Breakdown: kw=${bestStock.scoreBreakdown.keywordMatch.toFixed(2)} aspect=${bestStock.scoreBreakdown.aspectFit.toFixed(2)} res=${bestStock.scoreBreakdown.resolution.toFixed(2)} mood=${bestStock.scoreBreakdown.moodMatch.toFixed(2)}`)
    }

    // 4. Check threshold
    if (bestStock && bestStock.score >= this.threshold) {
      console.log(`   ✅ Score above threshold (${this.threshold}), using stock result`)
      return {
        request,
        selected: bestStock,
        candidates: topCandidates,
        wasGenerated: false,
      }
    }

    // 5. Fall back to generation
    console.log(
      `   ⚡ Score ${bestStock?.score.toFixed(3) ?? 'N/A'} below threshold (${this.threshold}), generating with AI...`
    )

    if (!this.generationProvider) {
      if (bestStock) {
        console.log(`   ⚠️  No generation provider configured, using best stock anyway`)
        return {
          request,
          selected: bestStock,
          candidates: topCandidates,
          wasGenerated: false,
        }
      }
      throw new Error('No results found and no generation provider configured')
    }

    const generated = await this.generationProvider.generate(request)
    console.log(`   🎨 Generated via ${this.generationProvider.name}`)

    return {
      request,
      selected: generated,
      candidates: [generated, ...topCandidates],
      wasGenerated: true,
    }
  }

  /**
   * Process multiple asset requests in parallel.
   */
  async findAssets(requests: AssetRequest[]): Promise<AssetResult[]> {
    return Promise.all(requests.map((r) => this.findAsset(r)))
  }
}
