---
name: Data Platform Hero
description: Clean SaaS hero section with looping video background, custom JS fade system, search input, and light theme.
style: Clean SaaS
complexity: Medium
stack: React, TypeScript, Vite, Tailwind CSS
fonts: Schibsted Grotesk, Inter, Noto Sans, Fustat
---

# Data Platform Hero -- Blueprint

Create a modern hero section with a looping video background and the following exact specifications.

## Video Background

- **URL:** `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260329_050842_be71947f-f16e-4a14-810c-06e83d23ddb5.mp4`
- **Size:** 115% width and height
- **Position:** Centered horizontally, anchored to top with `object-top` focal point

### Custom JavaScript Fade System (NO CSS transitions)

- 250ms `requestAnimationFrame`-based fade-in on load/loop start
- 250ms fade-out when 0.55 seconds remain before video end
- `fadingOutRef` boolean prevents re-triggering fade-out from repeated `timeUpdate` events
- On `ended`: set opacity to 0, 100ms delay, reset `currentTime = 0`, play, fade back in
- Each new fade cancels running animation frames to prevent competing animations
- Fades resume from current opacity (no snapping)

## Fonts Required

Load via Google Fonts:

- **Schibsted Grotesk** (weights: 400, 500, 600, 700)
- **Inter** (weights: 400, 500, 600, 700)
- **Noto Sans** (weights: 400, 500, 600, 700)
- **Fustat** (weights: 400, 500, 600, 700)

## Navigation Bar

| Element | Spec |
|---------|------|
| Logo | "Logoipsum" -- Schibsted Grotesk SemiBold, 24px, -1.44px tracking |
| Menu items | Schibsted Grotesk Medium, 16px, -0.2px tracking |
| Horizontal padding | 120px |
| Vertical padding | 16px |

**Menu items (left to right):**
- Platform
- Features (with dropdown chevron icon)
- Projects
- Community
- Contact

**Right side buttons:**
- "Sign Up" -- transparent background, 82px width
- "Log In" -- black background, white text, 101px width

## Hero Content

Entire hero content block is moved up 50px with `-mt-[50px]`.

### Badge Component

- Dark badge pill with star icon + "New" text
- Light background section with text: "Discover what's possible"
- Font: Inter Regular, 14px
- Rounded corners with subtle shadow

### Main Headline

- **Text:** "Transform Data Quickly"
- **Font:** Fustat Bold, 80px
- **Tracking:** -4.8px
- **Line-height:** none
- **Color:** Black (#000000)
- **Alignment:** Center

### Subtitle

- **Text:** "Upload your information and get powerful insights right away. Work smarter and achieve goals effortlessly."
- **Font:** Fustat Medium, 20px
- **Tracking:** -0.4px
- **Color:** #505050
- **Max-width:** 736px
- **Width:** 542px

### Search Input Box

Backdrop blur with dark transparent background `rgba(0,0,0,0.24)`.

| Property | Value |
|----------|-------|
| Max-width | 728px |
| Height | 200px |
| Border-radius | 18px |

**Top row -- Credit info:**
- Left: "60/450 credits" with green "Upgrade" button
- Right: AI icon + "Powered by GPT-4o"
- Font: Schibsted Grotesk Medium, 12px, white text

**Main input area:**
- White background, rounded 12px, shadow
- Placeholder: "Type question..." (16px, `rgba(0,0,0,0.6)`)
- Black circular submit button with up arrow icon (36px size)

**Bottom row:**
- Left: Three action buttons (gray backgrounds, rounded 6px):
  - "Attach" with paperclip icon
  - "Voice" with microphone icon
  - "Prompts" with search icon
- Right: Character counter "0/3,000" (12px, gray)

## Required SVG Icons

Implement as inline SVGs:
- Chevron down arrow (for Features dropdown)
- Up arrow (for submit button)
- Star icon (for badge)
- AI sparkle icon (for "Powered by" label)
- Attach/paperclip icon
- Voice/microphone icon
- Search icon

## Spacing

| Between | Value |
|---------|-------|
| Navigation → Hero | 60px gap |
| Header → Search box | 44px gap |
| Badge → Title | 34px |
| Title → Subtitle | 34px |
| Hero content shift | -50px margin-top |
| Horizontal padding | 120px |

## Color Scheme

| Usage | Value |
|-------|-------|
| Black text | #000000 |
| Gray text | #505050 |
| Light gray backgrounds | #f8f8f8 |
| Green upgrade button | rgba(90,225,76,0.89) |
| Dark badge | #0e1311 |
| White | #ffffff |
| Transparent overlay | rgba(0,0,0,0.24) |

## Component Structure

```
<VideoBackground />          -- Full-screen video with custom fade logic
<NavigationBar />            -- Fixed spacing, horizontal layout
<HeroContent />              -- Centered, max-width constraints
  ├── <Badge />              -- Star icon + "New" + description
  ├── <Headline />           -- "Transform Data Quickly"
  ├── <Subtitle />           -- Supporting copy
  └── <SearchInput />        -- Dark overlay input with credits, actions
```

All elements are positioned over the full-screen video background.
