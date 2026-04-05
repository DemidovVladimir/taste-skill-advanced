#!/usr/bin/env node
import { AssetEngine } from './engine.js'
import { PexelsProvider } from './providers/pexels.js'
import { UnsplashProvider } from './providers/unsplash.js'
import { NanoBananaProvider } from './providers/nano-banana.js'
import type { AssetRequest, Mood, AssetType, AspectRatio } from './types.js'

// Load .env if dotenv available
try {
  const dotenv = await import('dotenv')
  dotenv.config()
} catch {
  // dotenv not installed, rely on environment
}

function printUsage() {
  console.log(`
Asset Engine CLI — Find or generate visual assets for websites

Usage:
  npx tsx src/cli.ts --description "dark cinematic ocean waves" --mood cinematic --type video
  npx tsx src/cli.ts --description "minimal abstract gradient" --mood abstract --type image --aspect 16:9

Options:
  --description, -d   What the asset should depict (required)
  --mood, -m          Mood: minimal|luxury|editorial|corporate|energetic|cinematic|abstract|nature|tech
  --type, -t          Asset type: image|video (default: image)
  --aspect, -a        Aspect ratio: 16:9|4:3|1:1|9:16|4:5|21:9 (default: 16:9)
  --section, -s       Section name, e.g. "hero background" (default: "general")
  --dark              Search for dark-themed assets
  --light             Search for light-themed assets
  --exclude, -x       Comma-separated terms to exclude (e.g. "people,text")
  --threshold         Score threshold for generation fallback (default: 0.45)
  --json              Output full JSON result
  --help, -h          Show this help
`)
}

function parseArgs(argv: string[]) {
  const args: Record<string, string> = {}
  const flags: Set<string> = new Set()

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--help' || arg === '-h') { flags.add('help'); continue }
    if (arg === '--json') { flags.add('json'); continue }
    if (arg === '--dark') { flags.add('dark'); continue }
    if (arg === '--light') { flags.add('light'); continue }

    if (arg.startsWith('--') || arg.startsWith('-')) {
      const key = arg.replace(/^-+/, '')
      const next = argv[i + 1]
      if (next && !next.startsWith('-')) {
        args[key] = next
        i++
      }
    }
  }

  return { args, flags }
}

async function main() {
  const { args, flags } = parseArgs(process.argv.slice(2))

  if (flags.has('help') || !args.description && !args.d) {
    printUsage()
    process.exit(0)
  }

  // Build providers from env
  const searchProviders = []
  if (process.env.PEXELS_API_KEY) {
    searchProviders.push(new PexelsProvider(process.env.PEXELS_API_KEY))
  }
  if (process.env.UNSPLASH_ACCESS_KEY) {
    searchProviders.push(new UnsplashProvider(process.env.UNSPLASH_ACCESS_KEY))
  }

  if (searchProviders.length === 0) {
    console.error('⚠️  No search API keys found. Set PEXELS_API_KEY or UNSPLASH_ACCESS_KEY in .env')
    console.error('   Falling back to AI generation only.\n')
  }

  let generationProvider: NanoBananaProvider | undefined
  if (process.env.FAL_KEY || process.env.NANOPHOTO_API_KEY) {
    generationProvider = new NanoBananaProvider({
      falKey: process.env.FAL_KEY,
      nanoPhotoKey: process.env.NANOPHOTO_API_KEY,
    })
  }

  const engine = new AssetEngine({
    searchProviders,
    generationProvider,
    generationThreshold: args.threshold ? parseFloat(args.threshold) : undefined,
  })

  const request: AssetRequest = {
    section: args.section ?? args.s ?? 'general',
    description: args.description ?? args.d ?? '',
    mood: (args.mood ?? args.m ?? 'cinematic') as Mood,
    type: (args.type ?? args.t ?? 'image') as AssetType,
    aspectRatio: (args.aspect ?? args.a ?? '16:9') as AspectRatio,
    palette: flags.has('dark')
      ? { primary: '#ffffff', background: 'dark' }
      : flags.has('light')
        ? { primary: '#000000', background: 'light' }
        : undefined,
    exclude: (args.exclude ?? args.x)?.split(',').map((s) => s.trim()),
  }

  const result = await engine.findAsset(request)

  if (flags.has('json')) {
    console.log(JSON.stringify(result, null, 2))
  } else {
    console.log('\n━━━ Result ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log(`Selected:    ${result.selected.url}`)
    console.log(`Source:      ${result.selected.source}`)
    console.log(`Score:       ${result.selected.score.toFixed(3)}`)
    console.log(`Generated:   ${result.wasGenerated ? 'yes' : 'no'}`)
    console.log(`Dimensions:  ${result.selected.width}×${result.selected.height}`)
    if (result.selected.attribution) {
      console.log(`Attribution: ${result.selected.attribution}`)
    }
    console.log(`Candidates:  ${result.candidates.length} total`)
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')
  }
}

main().catch((err) => {
  console.error('Fatal:', err.message)
  process.exit(1)
})
