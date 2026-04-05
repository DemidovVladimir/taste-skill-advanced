---
name: Yacht Club Landing
description: Full luxury yacht club single-page landing with GSAP menu, mouse ripple trail, fleet overlay, and cinematic video backgrounds.
style: Editorial Luxury
complexity: High
stack: React, TypeScript, Vite, Tailwind CSS v4, Framer Motion, GSAP
fonts: Instrument Serif, Geist
---

# Yacht Club Landing Page -- Blueprint

Build a luxury yacht club landing page as a single-page React + Vite + Tailwind CSS v4 application with the following exact specifications.

## Tech Stack & Dependencies

- React 19, Vite 6, TypeScript
- Tailwind CSS v4 (using `@tailwindcss/vite` plugin)
- `motion` (Framer Motion) for animations
- `gsap` for the menu component animations
- Google Fonts: "Instrument Serif" (regular + italic)
- `@fontsource-variable/geist` for sans-serif fallback
- `tw-animate-css` and shadcn (Tailwind v4 integration)

## Fonts

In `index.css`, import:

```css
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');
```

Set both `--font-sans` and `--font-serif` to `"Instrument Serif", ui-serif, serif`. The `<html>` element uses `font-serif` class. All text is uppercase throughout. The outer wrapper uses `font-sans`.

## Layout Structure

Full-screen (`min-h-screen`, `w-full`) dark background (`bg-slate-900`), white text, `overflow-hidden`.

### Z-Index Layer Stack (bottom to top)

| Layer | Z-Index | Description |
|-------|---------|-------------|
| Background video | z-0 | Autoplaying, looped, muted |
| Main content | z-20 | Full viewport height, pointer-events-none |
| Ripple trail effect | z-30 | pointer-events-none |
| Staggered nav menu | z-40 | GSAP-powered side panel |
| "JOIN THE CLUB" button | z-50 | Bottom-right |
| Fleet overlay | z-[110] | When open |
| Fleet close button | z-[120] | When open |

## Background Video

- Full-screen with `object-cover`, autoPlay, loop, muted, playsInline
- **URL:** `https://pikaso.cdnpk.net/private/production/3822101633/802e6e4b-2153-4936-95ba-399380192202-0.mp4?token=exp=1775520000~hmac=4f96eccd6cbb48c06e27b5136096f4ab7708b3780ce5e55a845a605c79afc4ff`

### Blur Transitions

- **Fleet open:** Video blurs to `blur(100px)` over 1.56s with ease `[0.19, 1, 0.22, 1]`
- **Fleet close:** Unblurs over 1.3s with the same ease

## Mouse Ripple Trail Effect

An SVG-filter-based liquid ripple trail that follows the mouse cursor.

### SVG Filter (hidden)

```html
<svg style="display:none">
  <filter id="liquid-trail">
    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" />
    <feDisplacementMap in="SourceGraphic" scale="30" xChannelSelector="R" yChannelSelector="G" />
  </filter>
</svg>
```

### Ripple Pool

- **Pool size:** 80 reusable `div` elements
- **Initial state:** Absolutely positioned, rounded-full, opacity-0
- **Backdrop filter:** `url(#liquid-trail) blur(1px)`
- **Box shadow:** `inset 0 0 30px rgba(255,255,255,0.1), 0 0 15px rgba(147,197,253,0.15)`

### Behavior

- On `mousemove`: if mouse moved >25px since last spawn, activate next ripple in circular buffer at cursor position
- Each frame via `requestAnimationFrame`: increment age by 0.012
- Size: expands from 20px to 300px (`20 + age * 280`)
- Opacity: fades as `1 - age^1.2`
- When age >= 1: deactivate
- **Performance:** `willChange: 'transform, opacity, width, height, left, top'` on each ripple div

## Hero Text

Visible when fleet overlay is NOT open.

### Position

`absolute top-[96px] left-[20px] md:left-[96px]`, flex column, items-start.

### Heading

- **Size:** `text-[64px] md:text-[140px]`
- **Style:** font-normal, leading-none, drop-shadow-2xl, tracking-normal, uppercase

**Four lines, each wrapped in `overflow-hidden`:**

```
Master The
Elements.        ← italic
Embrace The
Ocean            ← italic
```

### Stagger Animation

Parent container:
- **Enter:** `staggerChildren: 0.12`
- **Exit:** `staggerChildren: 0.06`, `staggerDirection: -1`

Text animation variants (`textVariants`):

```javascript
hidden: {
  opacity: 0,
  y: 40,
  transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
}
visible: {
  opacity: 1,
  y: 0,
  transition: { duration: 0.96, ease: [0.22, 1, 0.36, 1] }
}
```

### Subtext

- **Position:** `mt-8`, `ml-0 md:ml-[35%]`, `translate-x-0 md:translate-x-[100px]`
- **Font:** `text-[10px] md:text-xs`, font-normal
- **Width:** 260px
- **Alignment:** `text-left md:text-justify`
- **Style:** leading-relaxed, drop-shadow-md, tracking-widest
- **Text:** "JOIN AN EXCLUSIVE COMMUNITY OF SAILORS. WHETHER YOU CRAVE THE THRILL OF THE OPEN SEA OR THE SERENITY OF A SUNSET CRUISE, YOUR NEXT GREAT ADVENTURE STARTS HERE."

## "JOIN THE CLUB" Button

- **Position:** absolute bottom-8 right-8, z-50
- **Wrapper:** pointer-events-none
- **Animation:** Uses same `textVariants` for enter/exit

### Styling

```
px-6 py-3 text-[13px] md:px-12 md:py-5 md:text-[18px]
font-normal, tracking-[0.15em], backdrop-blur-md, pointer-events-auto
```

### States

| State | Background | Text | Hover |
|-------|-----------|------|-------|
| Default | `bg-white` | black | `hover:bg-[#93c5fd]` |
| Menu open | `bg-[#93c5fd]` | black | `hover:bg-white` |

- **Menu open position:** slides left by `translateX(calc(-1 * clamp(260px, 38vw, 420px)))` with `transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)`
- **Mobile + menu open:** `hidden md:block` class toggle
- **Text:** "JOIN THE" + space + "CLUB"

## Staggered Menu Component

A full custom component: `StaggeredMenu.jsx` + `StaggeredMenu.css`. GSAP-powered slide-in side panel navigation.

### Menu Items

Main: Home, Our Fleet, Membership, Regattas & Events, Academy, Contact
Social: Instagram, Facebook, Twitter

### Toggle Button

- Top-right position
- Shows "MENU" / "CLOSE" with vertical text-cycling animation (GSAP)
- "+" icon rotates 225deg to become an "x"
- Container has `backdrop-blur-[120px]`, `bg-white/5`
- Slides left when panel opens

### Panel Animation

- Pre-layers (colored slides) animate in from off-screen before the main white panel
- Main panel: white background

### Menu Item Styling

- Font size: 3.5rem
- Text: uppercase, black on white panel
- Counter numbering via CSS counters (`decimal-leading-zero`)
- Accent color: `#93c5fd`

### Menu Item GSAP Animation

```javascript
// Enter
yPercent: 140, rotate: 10 → yPercent: 0, rotate: 0
duration: 1s, ease: "power4.out"
```

### Panel Width

- **Desktop:** `clamp(260px, 38vw, 420px)`
- **Mobile (<=1024px):** 100%

### Socials Section

- Bottom of panel
- Title "Socials" in accent color (`#93c5fd`)
- Links in horizontal row with hover-dim effect
- Close on click outside: enabled

## Fleet Overlay

Triggered by clicking "Our Fleet" menu item. When `isFleetOpen` is true, a fixed full-screen overlay appears at z-[110].

### Layout

- **Mobile:** Vertical stack, `h-[85vh]` each
- **Desktop:** Horizontal flex row, equal width (`flex-1`), `border-white`

### Fleet Video Animation

- 3 videos slide in from `x: '100vw'` with staggered delays
- Duration: 1.56s
- Ease: `[0.19, 1, 0.22, 1]`
- Exit: reverse animation

### Fleet Entries

**Video 1 -- OCEAN ECLIPSE**
| Spec | Value |
|------|-------|
| LENGTH | 28 M |
| CRUISING SPEED | 22 KNOTS |
| GUESTS | UP TO 12 |
| CABINS | 4 EN-SUITE |

**Video 2 -- BLACK SOVEREIGN**
| Spec | Value |
|------|-------|
| LENGTH | 24 M |
| TOP SPEED | 45 KNOTS |
| HULL | CARBON FIBER & KEVLAR |
| ENGINES | TWIN V12 2000 HP |

**Video 3 -- AZURE HORIZON**
| Spec | Value |
|------|-------|
| LENGTH | 32 M |
| RANGE | 1,500 NAUTICAL MILES |
| GUESTS | 14 + 5 CREW |
| DECK | SPACIOUS SUN DECK WITH JACUZZI |

### FleetVideo Component

- Hover-activated play/pause
- Staggered text animation on hover
- Dark overlay

### Close Button

- Fixed `top-8 right-8`, z-[120]
- `mix-blend-difference`
- `tracking-widest`

## Color Palette

| Usage | Value |
|-------|-------|
| Primary accent | #93c5fd |
| Background | bg-slate-900 |
| Menu panel | white |
| **Forbidden** | No purple, indigo, or violet anywhere |

## Key Animation Easings

| Context | Easing |
|---------|--------|
| Hero text | [0.22, 1, 0.36, 1] |
| Fleet panel | [0.19, 1, 0.22, 1] |
| Menu button | cubic-bezier(0.16, 1, 0.3, 1) |
| GSAP menu items | power4.out |
| GSAP menu close | power3.in |
| GSAP general | power3.inOut |
| GSAP secondary | power2.out |
