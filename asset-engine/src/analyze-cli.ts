#!/usr/bin/env node
import { readFileSync } from 'fs'
import { analyzeBlueprint } from './analyzer.js'

const file = process.argv[2]

if (!file) {
  console.log(`
Blueprint Analyzer — Detect asset slots in a blueprint file

Usage:
  npx tsx src/analyze-cli.ts path/to/blueprint.md

Outputs each detected asset slot with:
  - Section type
  - Inferred description for search
  - Whether an existing URL was found
  - Generated asset request parameters
`)
  process.exit(0)
}

const content = readFileSync(file, 'utf-8')
const slots = analyzeBlueprint(content)

if (slots.length === 0) {
  console.log('No asset slots detected in this blueprint.')
  process.exit(0)
}

console.log(`\nFound ${slots.length} asset slot(s) in blueprint:\n`)

for (const slot of slots) {
  console.log(`━━━ ${slot.section.toUpperCase()} ━━━`)
  console.log(`  Description:  ${slot.description.slice(0, 120)}...`)
  console.log(`  Has URL:      ${slot.hasExistingUrl ? `yes → ${slot.existingUrl?.slice(0, 80)}...` : 'no (needs asset)'}`)
  console.log(`  Mood:         ${slot.request.mood}`)
  console.log(`  Type:         ${slot.request.type}`)
  console.log(`  Aspect:       ${slot.request.aspectRatio}`)
  console.log(`  Min width:    ${slot.request.minWidth}px`)
  console.log(`  Palette:      ${slot.request.palette?.background ?? 'auto'}\n`)
}

// Output as JSON request array for piping into the engine
const requests = slots
  .filter((s) => !s.hasExistingUrl)
  .map((s) => s.request)

if (requests.length > 0) {
  console.log(`\n${requests.length} slot(s) need assets. Run the engine with:`)
  console.log(`  npx tsx src/cli.ts --description "..." --mood ${requests[0].mood} --type ${requests[0].type}\n`)
} else {
  console.log('All slots already have existing asset URLs.')
}
