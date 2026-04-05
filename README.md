# Taste-Skill 2.0 -- Website Blueprints Add-On

> **Production-grade website prompts for AI coding agents.** Stop getting generic hero sections and placeholder copy. Start shipping pages that look like a studio built them.

An add-on for [taste-skill](https://github.com/Leonxlnx/taste-skill) that provides **detailed, pixel-level website blueprints** your AI agent can execute directly. Each blueprint specifies exact typography, spacing, animations, color values, and -- critically -- real business copy instead of AI filler text.

## Why This Exists

The original taste-skill teaches AI agents *design taste*. This add-on gives them **finished blueprints** to execute. Think of it as the difference between teaching someone color theory and handing them a Pantone swatch book.

Every blueprint in this collection was reverse-engineered from high-end production websites, then distilled into a prompt format that AI coding agents can reproduce faithfully.

## What's Inside

| # | Blueprint | Style | Complexity |
|---|-----------|-------|------------|
| 1 | [Data Platform Hero](skills/blueprint-skill/blueprints/01-data-platform-hero.md) | Clean SaaS, search-forward | Medium |
| 2 | [VEX Glassmorphic Hero](skills/blueprint-skill/blueprints/02-vex-glassmorphic-hero.md) | Dark luxury, liquid glass | Medium |
| 3 | [Yacht Club Landing](skills/blueprint-skill/blueprints/03-yacht-club-landing.md) | Editorial luxury, GSAP-heavy | High |
| 4 | [Asme Editorial Landing](skills/blueprint-skill/blueprints/04-asme-editorial-landing.md) | Minimal editorial, multi-section | High |

## Installation

```bash
npx skills add https://github.com/YOUR_USERNAME/taste-skill-2.0
```

Or manually: copy the `skills/blueprint-skill/` folder into your project's `skills/` directory alongside the original taste-skill.

## Usage

### With any AI coding agent (Cursor, Claude Code, Windsurf, Copilot, etc.)

Once installed, the agent auto-detects the skill file. Then simply reference a blueprint:

```
Build the page described in blueprints/01-data-platform-hero.md
```

### Standalone prompt

Copy the contents of any blueprint file and paste it directly into your AI coding agent as a prompt.

### Paired with taste-skill

For best results, install both the original taste-skill and this add-on. The base skill enforces design quality rules while the blueprints provide specific execution targets.

## Design Principles

Every blueprint in this collection follows these rules:

- **No AI copy.** Headlines, subtext, and CTAs read like a copywriter wrote them -- because the originals were written by humans. No "Revolutionize your workflow" or "Unlock the power of AI."
- **Exact values.** Font sizes in pixels, colors in hex/rgba, spacing in precise units. No "make it look nice."
- **Animation specs.** Easing curves, durations, delays, and stagger timings are specified to the millisecond.
- **Real video assets.** Each blueprint includes hosted video URLs that work out of the box for prototyping.
- **Mobile-first responsive.** Breakpoint behavior is specified, not assumed.

## Tech Stack Targets

Blueprints are written for **React + TypeScript + Vite + Tailwind CSS** with:
- Framer Motion for declarative animations
- GSAP for complex sequenced animations
- Google Fonts (Instrument Serif, Schibsted Grotesk, Inter, Fustat, Geist)
- Lucide React for icons

Agents using other frameworks (Vue, Svelte, etc.) can adapt the specs -- the design values are framework-agnostic.

## Contributing

Have a production-quality website you want to add as a blueprint? Open a PR with:
1. A new `.md` file in `skills/blueprint-skill/blueprints/`
2. Exact specifications (no vague descriptions)
3. Business-quality copy (no placeholder text)
4. Working video/asset URLs

## License

MIT

## Credits

Built on top of [taste-skill](https://github.com/Leonxlnx/taste-skill) by [@Leonxlnx](https://github.com/Leonxlnx).
