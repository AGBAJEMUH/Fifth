# FutureMap OS — Technical Specification

## 1. Component Inventory

### shadcn/ui Components (Built-in)
- `button` — CTAs throughout
- `card` — Pricing cards, comparison cards
- `badge` — AI generated badge, category labels
- `separator` — Visual dividers

### Custom Components (To Build)
- `HeroOrb` — Animated SVG sphere with rings, dots, node network
- `TimelineSpine` — Vertical line with branching nodes and curved paths
- `ProbabilityBand` — SVG cone shape with percentile curves
- `RadarChart` — 6-axis radar with two polygons
- `ComparisonCard` — Career card with image, metrics, category
- `SuggestionBubble` — AI scenario bubble with tail
- `GapCallout` — Skill gap detection panel
- `DataStack` — Stacked data source cards
- `PricingCard` — Plan card with features
- `NoiseOverlay` — Static grain texture overlay

### Component Architecture
All visualizations will be SVG-based for crisp rendering and precise animation control:
- SVG elements use `stroke-dasharray`/`stroke-dashoffset` for draw animations
- GSAP controls transforms (scale, rotate, translate) and opacity
- CSS handles ambient loops (pulse, float, slow rotate)

---

## 2. Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Hero orb entrance (load) | GSAP | `fromTo()` scale/opacity/rotate, ease power3.out | Medium |
| Hero headline split reveal | GSAP + SplitText | Word stagger, y/opacity, ease power2.out | Medium |
| Hero scroll exit | GSAP ScrollTrigger | `fromTo()` y/opacity, scrub 0.6 | Low |
| Timeline spine draw | GSAP | `scaleY` from origin top, scrub | Low |
| Timeline nodes pop | GSAP | `scale` + `rotate` stagger, scrub | Medium |
| Timeline branches draw | GSAP | `stroke-dashoffset` animation, scrub | Medium |
| Node ambient pulse | CSS | `@keyframes` scale loop 3s infinite | Low |
| Probability band reveal | GSAP | `scaleX` from left origin, scrub | Low |
| Probability band float | CSS | `@keyframes` translateY loop 4s | Low |
| Mean line draw | GSAP | `stroke-dashoffset`, scrub | Low |
| Comparison cards slide | GSAP | `fromTo()` x/y/rotate/scale stagger, scrub | High |
| Suggestion bubble scale | GSAP | `scale` + `y` + `rotate`, scrub | Medium |
| Bubble float loop | CSS | `@keyframes` translateY 3.5s | Low |
| Radar chart scale/rotate | GSAP | `scale` + `rotate`, scrub | Medium |
| Radar axes draw | GSAP | `stroke-dashoffset`, scrub | Low |
| Radar slow rotate | CSS | `@keyframes` rotate 6s infinite | Low |
| Gap callout slide | GSAP | `x` translate, scrub | Low |
| Flowing section reveals | GSAP ScrollTrigger | `fromTo()` y/opacity, scrub true | Low |
| Button hover states | CSS | `translateY(-2px)` + shadow | Low |
| Card hover states | CSS | `translateY(-4px)` + border | Low |

---

## 3. Animation Library Choices

### Primary: GSAP + ScrollTrigger
- **Rationale**: Industry-standard for scroll-driven animations, precise scrub control, excellent performance
- **Usage**: All scroll-triggered animations, pinned sections, timeline controls
- **Installation**: `npm install gsap @gsap/react`

### Secondary: CSS Animations
- **Rationale**: Better performance for continuous ambient loops (no JS overhead)
- **Usage**: Node pulse, probability band float, radar rotation, bubble float
- **Implementation**: `@keyframes` with `infinite` loops

### Optional: Lenis (Smooth Scroll)
- **Rationale**: Premium scroll feel, but requires careful ScrollTrigger integration
- **Usage**: Only if time permits; must configure scrollerProxy
- **Installation**: `npm install lenis`

---

## 4. Project File Structure

```
/mnt/okcomputer/output/app/
├── public/
│   ├── images/
│   │   ├── tech-engineer.jpg
│   │   ├── medicine-physician.jpg
│   │   └── business-pm.jpg
│   └── noise.png
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   └── separator.tsx
│   │   ├── visuals/               # Custom SVG visualizations
│   │   │   ├── HeroOrb.tsx
│   │   │   ├── TimelineSpine.tsx
│   │   │   ├── ProbabilityBand.tsx
│   │   │   ├── RadarChart.tsx
│   │   │   └── NoiseOverlay.tsx
│   │   ├── cards/                 # Card components
│   │   │   ├── ComparisonCard.tsx
│   │   │   ├── PricingCard.tsx
│   │   │   └── DataStackCard.tsx
│   │   └── layout/                # Layout components
│   │       ├── Navigation.tsx
│   │       ├── SuggestionBubble.tsx
│   │       └── GapCallout.tsx
│   ├── sections/                  # Page sections
│   │   ├── Section01Hero.tsx
│   │   ├── Section02Timeline.tsx
│   │   ├── Section03Probability.tsx
│   │   ├── Section04Compare.tsx
│   │   ├── Section05AIScenarios.tsx
│   │   ├── Section06BlindSpot.tsx
│   │   ├── Section07DataSources.tsx
│   │   ├── Section08Pricing.tsx
│   │   └── Section09CTA.tsx
│   ├── hooks/                     # Custom hooks
│   │   ├── useScrollAnimation.ts
│   │   └── useReducedMotion.ts
│   ├── lib/                       # Utilities
│   │   └── utils.ts
│   ├── styles/                    # Global styles
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## 5. Dependencies to Install

### Core (Auto-installed by init)
- React 18+
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui base

### Animation
```bash
npm install gsap @gsap/react
```

### Fonts
```bash
# Google Fonts via CDN in index.html
# - Space Grotesk (headings)
# - Inter (body)
# - JetBrains Mono (data labels)
```

### Optional
```bash
npm install lenis  # Smooth scroll (optional)
```

---

## 6. SVG Visualization Specifications

### HeroOrb
- Concentric dashed rings (5 rings)
- 8 orbiting dots on outer ring
- Inner node network (12 nodes, connecting lines)
- All strokes: cyan with varying opacity (0.3 - 1.0)
- Slow rotation: 60s per revolution (CSS)

### TimelineSpine
- Vertical line: 3px cyan stroke
- 5 nodes: 18-22px circles with glow
- Side branches: cubic-bezier curves
- Branch endpoints: small role label ticks

### ProbabilityBand
- Filled path: 10th to 90th percentile curves
- Fill: cyan gradient at 15% opacity
- Mean line: 2px cyan stroke
- Year markers: x-axis labels

### RadarChart
- 6 axes: Communication, Leadership, Data, Coding, Strategy, Domain
- User polygon: filled cyan at 30% opacity
- Role polygon: magenta outline, 2px stroke
- Grid circles: 3 concentric circles

---

## 7. Color Tokens (Tailwind Config)

```javascript
colors: {
  background: {
    primary: '#0B0C10',
    secondary: '#111318',
  },
  accent: {
    cyan: '#00F0FF',
    magenta: '#D60B79',
    gold: '#FFD166',
  },
  text: {
    primary: '#F4F6FA',
    secondary: '#A9B3C2',
  },
  glow: {
    cyan: 'rgba(0, 240, 255, 0.22)',
  },
  grid: 'rgba(244, 246, 250, 0.08)',
}
```

---

## 8. Performance Considerations

- Use `will-change: transform, opacity` on animated elements
- Prefer `transform` over `top/left` for animations
- Use CSS for ambient loops (lower CPU than JS)
- Implement `prefers-reduced-motion` support
- Lazy load images below the fold
- Use SVG for all data visualizations (vector, scalable)

---

## 9. Accessibility

- All interactive elements keyboard accessible
- Focus states: 2px cyan outline
- ARIA labels on all buttons and navigation
- Color contrast: minimum 4.5:1 for text
- Reduced motion support via media query
- Screen reader friendly content order
