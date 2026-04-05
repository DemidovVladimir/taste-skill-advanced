---
name: Asme Editorial Landing
description: Multi-section editorial landing page with liquid glass components, scroll-triggered animations, and seamless video loop system.
style: Minimal Editorial
complexity: High
stack: React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React
fonts: Instrument Serif, Geist
---

# Asme Editorial Landing Page -- Blueprint

Build a single-page landing site using React + TypeScript + Vite + Tailwind CSS + framer-motion + lucide-react. Full `bg-black` background. Font: Instrument Serif (italic and regular) via Google Fonts.

## Font Setup

In `index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');
```

## Liquid Glass CSS

In `index.css`, inside `@layer components`:

```css
.liquid-glass {
  background: rgba(255, 255, 255, 0.01);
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
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.45) 0%,
    rgba(255, 255, 255, 0.15) 20%,
    rgba(255, 255, 255, 0) 40%,
    rgba(255, 255, 255, 0) 60%,
    rgba(255, 255, 255, 0.15) 80%,
    rgba(255, 255, 255, 0.45) 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}
```

---

## SECTION 1 -- HERO

File: `Index.tsx` (main page component). Full-screen (`min-h-screen`) container with `overflow-hidden relative flex flex-col`.

### Background Video

- **Position:** `absolute inset-0 w-full h-full object-cover object-bottom`
- **URL:** `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4`
- **Attributes:** muted, autoPlay, playsInline, preload="auto"
- **Initial state:** opacity: 0

### Video Fade Logic (vanilla JS via refs, NO CSS transitions)

- **On `canplay`:** Play the video, then animate opacity from 0 to 1 over 500ms using `requestAnimationFrame`
- **On `timeupdate`:** When remaining time <= 0.55s, animate opacity from current to 0 over 500ms
- **On `ended`:** Set opacity to 0, wait 100ms, reset `currentTime` to 0, play again, fade back to 1 over 500ms

This creates a seamless loop with smooth crossfade to black between plays.

### Navbar

`relative z-20, px-6 py-6`

A liquid-glass `rounded-full` pill: `max-w-5xl mx-auto, px-6 py-3`, flex between left/right.

**Left side:**
- Globe icon (24px, white) + "Asme" text (white, font-semibold, text-lg)
- Hidden on mobile: nav links "Features", "Pricing", "About" (`text-white/80 hover:text-white text-sm font-medium`, gap-8 ml-8)

**Right side:**
- "Sign Up" text button (white, text-sm, font-medium)
- "Login" button (liquid-glass rounded-full, px-6 py-2, white text-sm font-medium)

### Hero Content

`relative z-10, flex-1 flex flex-col items-center justify-center, px-6 py-12 text-center, -translate-y-[20%]`

**Heading:**
- Size: `text-7xl md:text-8xl lg:text-9xl`
- Color: white
- Style: tracking-tight, whitespace-nowrap
- Font: `'Instrument Serif', serif`
- Text: `Know it then` `all` *(italic)*

**Email input:**
- `max-w-xl w-full`
- Liquid-glass rounded-full pill with `pl-6 pr-2 py-2 flex items-center gap-3`
- Transparent `<input>` with placeholder "Enter your email" (`text-white placeholder:text-white/40`)
- White circular submit button: `bg-white rounded-full p-3 text-black` containing ArrowRight icon (20px)

**Subtitle:**
- `text-white text-sm leading-relaxed px-4`
- Text: "Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates."

**Manifesto button:**
- Liquid-glass rounded-full, `px-8 py-3`, `text-white text-sm font-medium`
- `hover:bg-white/5 transition-colors`

### Social Icons Footer

`relative z-10, flex justify-center gap-4 pb-12`

Three liquid-glass `rounded-full p-4` buttons for: Instagram, Twitter, Globe icons (20px).
Style: `text-white/80 hover:text-white hover:bg-white/5 transition-all`

---

## SECTION 2 -- ABOUT

Separate component: `AboutSection.tsx`

Uses framer-motion `useInView(ref, { once: true, margin: "-100px" })`.

**Container:** `bg-black pt-32 md:pt-44 pb-10 md:pb-14 px-6 overflow-hidden`

Subtle radial gradient overlay: `bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)]`

**Label:**
- Text: "About Us"
- Style: `text-white/40 text-sm tracking-widest uppercase`
- Animation: `opacity: 0, y: 20 → opacity: 1, y: 0`, duration 0.6

**Heading:**
- Style: `text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] tracking-tight`
- Animation: `opacity: 0, y: 40 → opacity: 1, y: 0`, duration 0.8, delay 0.1

**Text structure:**
```
Pioneering ideas for          ← "ideas" in Instrument Serif italic, text-white/60
minds that create, build, and inspire.   ← "create, build, and inspire." in italic, text-white/60
```

Line break between lines is hidden on mobile.

---

## SECTION 3 -- FEATURED VIDEO

Separate component: `FeaturedVideoSection.tsx`

**Container:** `bg-black pt-6 md:pt-10 pb-20 md:pb-32 px-6 overflow-hidden`, max-w-6xl

**Video container:**
- `rounded-3xl overflow-hidden aspect-video`
- Animation: `opacity: 0, y: 60 → opacity: 1, y: 0`, duration 0.9

**Video:**
- `w-full h-full object-cover`, muted, autoPlay, loop, playsInline, preload="auto"
- **URL:** `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4`

**Gradient overlay:** `bg-gradient-to-t from-black/60 via-transparent to-transparent`

**Bottom overlay content:** `absolute bottom-0 left-0 right-0 p-6 md:p-10`

Flex row on desktop, column on mobile:

**Left card:**
- Liquid-glass `rounded-2xl p-6 md:p-8 max-w-md`
- Label: "Our Approach" (`text-white/50 text-xs tracking-widest uppercase mb-3`)
- Body: "We believe in the power of curiosity-driven exploration. Every project starts with a question, and every answer opens a new door to innovation." (`text-white text-sm md:text-base leading-relaxed`)

**Right button:**
- "Explore more" -- liquid-glass rounded-full, `px-8 py-3`, white text-sm font-medium
- `whileHover={{ scale: 1.05 }}`, `whileTap={{ scale: 0.95 }}`

---

## SECTION 4 -- PHILOSOPHY / INNOVATION x VISION

Separate component: `PhilosophySection.tsx`

**Container:** `bg-black py-28 md:py-40 px-6 overflow-hidden`, max-w-6xl

**Heading:**
- Style: `text-5xl md:text-7xl lg:text-8xl text-white tracking-tight mb-16 md:mb-24`
- Animation: `opacity: 0, y: 40 → opacity: 1, y: 0`, duration 0.8
- Text: `Innovation` then `x` in Instrument Serif italic `text-white/40`, then `Vision`

**Two-column grid:** `grid-cols-1 md:grid-cols-2 gap-8 md:gap-12`

### Left Column -- Video

- `rounded-3xl overflow-hidden aspect-[4/3]`
- Animation: from `opacity: 0, x: -40`
- **URL:** `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4`
- muted, autoPlay, loop, playsInline, preload="auto"

### Right Column -- Text

Animation: from `opacity: 0, x: 40`

Two text blocks separated by `w-full h-px bg-white/10` divider:

**Block 1:**
- Label: "Choose your space" (`text-white/40 text-xs tracking-widest uppercase mb-4`)
- Body: "Every meaningful breakthrough begins at the intersection of disciplined strategy and remarkable creative vision. We operate at that crossroads, turning bold thinking into tangible outcomes that move people and reshape industries." (`text-white/70 text-base md:text-lg leading-relaxed`)

**Block 2:**
- Label: "Shape the future"
- Body: "We believe that the best work emerges when curiosity meets conviction. Our process is designed to uncover hidden opportunities and translate them into experiences that resonate long after the first impression."

---

## SECTION 5 -- SERVICES / WHAT WE DO

Separate component: `ServicesSection.tsx`

**Container:** `bg-black py-28 md:py-40 px-6 overflow-hidden`, max-w-6xl

Subtle gradient: `bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_60%)]`

**Header row:**
- Flex between
- Left: "What we do" (`text-3xl md:text-5xl text-white tracking-tight`)
- Right: "Our services" (`text-white/40 text-sm`, hidden on mobile)
- Animation: `opacity: 0, y: 30 → visible`, duration 0.7

**Two-card grid:** `grid-cols-1 md:grid-cols-2 gap-6 md:gap-8`

Each card:
- Liquid-glass `rounded-3xl overflow-hidden` with `group` class
- Animation: `opacity: 0, y: 50 → visible`, duration 0.8, staggered by 0.15s

**Card anatomy:**
- Video area: `aspect-video, object-cover`, `transition-transform duration-700 group-hover:scale-105`
- Gradient overlay: `bg-gradient-to-t from-black/40 to-transparent`
- Body (`p-6 md:p-8`):
  - Tag label (uppercase, tracking-widest, text-white/40, text-xs)
  - ArrowUpRight icon in liquid-glass `rounded-full p-2` circle
  - Title (`text-white text-xl md:text-2xl mb-3 tracking-tight`)
  - Description (`text-white/50 text-sm leading-relaxed`)

### Card 1 -- Research & Insight

- **Video URL:** `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4`
- **Tag:** "Strategy"
- **Title:** "Research & Insight"
- **Description:** "We dig deep into data, culture, and human behavior to surface the insights that drive meaningful, lasting change."

### Card 2 -- Design & Execution

- **Video URL:** `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4`
- **Tag:** "Craft"
- **Title:** "Design & Execution"
- **Description:** "From concept to launch, we obsess over every detail to deliver experiences that feel effortless and look extraordinary."
