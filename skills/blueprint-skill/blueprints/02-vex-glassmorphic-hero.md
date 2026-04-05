---
name: VEX Glassmorphic Hero
description: Dark luxury hero with liquid glass effects, character-by-character text animation, and glassmorphic navbar.
style: Dark Luxury
complexity: Medium
stack: React, TypeScript, Vite, Tailwind CSS
fonts: Helvetica Neue, Helvetica, Arial
---

# VEX Glassmorphic Hero -- Blueprint

Create a modern hero section with the following exact specifications.

## Video Background

- Full-screen background video: autoplay, loop, muted
- **URL:** `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4`
- Cover entire viewport with `object-fit: cover`

## Liquid Glass CSS

Apply this class to all glassmorphic elements:

```css
.liquid-glass {
  background: rgba(0, 0, 0, 0.4);
  background-blend-mode: luminosity;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  border: none;
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.liquid-glass::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.4px;
  background: linear-gradient(180deg,
    rgba(255,255,255,0.3) 0%,
    rgba(255,255,255,0.1) 20%,
    rgba(255,255,255,0) 40%,
    rgba(255,255,255,0) 60%,
    rgba(255,255,255,0.1) 80%,
    rgba(255,255,255,0.3) 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}
```

## Navbar

Glassmorphic navbar with liquid glass effect.

| Element | Spec |
|---------|------|
| Logo | "VEX" -- left side, 2xl font, semibold, tight tracking |
| Nav links (centered) | Story, Investing, Building, Advisory |
| CTA button (right) | "Start a Chat" -- white bg, black text, rounded-lg, medium weight |
| Corners | rounded-xl |
| Position | Within padding |

## Hero Content Layout

- **Desktop:** Two-column grid
- **Mobile:** Single column stack
- **Left column:** Main heading, subheading, action buttons
- **Right column:** Tag element aligned to bottom-right

### Main Heading

- **Text:** "Shaping tomorrow\nwith vision and action." (two lines)
- **Font size:** Responsive -- `4xl` on mobile, scaling to `7xl` on xl screens
- **Letter spacing:** `-0.04em`

**Character-by-character animation:**
- Each character slides in from left (`-18px` translateX)
- Staggered timing with 30ms delay between characters
- Animation starts after 200ms delay
- 500ms transition duration per character

### Subheading

- **Text:** "We back visionaries and craft ventures that define what comes next."
- **Color:** `gray-300`
- **Font size:** Responsive -- `base` to `lg`
- **Animation:** Fade-in starting at 800ms, 1000ms duration

### Action Buttons

Flex container with gap:

| Button | Style |
|--------|-------|
| "Start a Chat" | White bg, black text, rounded-lg |
| "Explore Now" | Liquid glass effect, white/20 border, rounded-lg |

- Both buttons fade in at 1200ms with 1000ms duration

### Tag Element (Bottom-Right)

- **Text:** "Investing. Building. Advisory."
- **Background:** Liquid glass with white/20 border
- **Corners:** rounded-xl
- **Font size:** Responsive -- `lg` to `2xl`, light weight
- **Animation:** Fade-in at 1400ms with 1000ms duration

## Typography

- **Font family:** `'Helvetica Neue', Helvetica, Arial, sans-serif`
- **Font smoothing:** antialiased

## Color Scheme

| Usage | Value |
|-------|-------|
| Background | Black |
| Primary text | White |
| Secondary text | gray-300 |
| Borders | White at 20% opacity |

## Component Structure

```
<VideoBackground />           -- Full-screen, autoplay, looped, muted
<Navbar />                    -- Liquid glass, centered links, CTA right
<HeroGrid />                  -- Two-column on desktop
  ├── <LeftColumn />
  │   ├── <AnimatedHeading />  -- Character-by-character slide-in
  │   ├── <Subheading />       -- Fade-in at 800ms
  │   └── <ActionButtons />    -- Fade-in at 1200ms
  └── <RightColumn />
      └── <Tag />              -- "Investing. Building. Advisory."
```

## Framework

React with TypeScript, Tailwind CSS, Vite.
