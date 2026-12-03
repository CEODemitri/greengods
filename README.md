# GreenGods — Outdoor Care Service Template

A crisp, conversion-focused landing page template built for local outdoor-care and service businesses. Designed as a portfolio showcase piece demonstrating strict visual alignment, flat-rate service selection, and instant booking UX.

---

## Tech Stack

- **Framework:** React 19 + TypeScript (`~5.8`)
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation:** GSAP 3 (entrance timeline & micro-interactions, with `prefers-reduced-motion` support)
- **Fonts:** Google Fonts (`Playfair Display` & `Inter`)

---

## Design System

### 1. Color

High-contrast architectural palette built around pure white, obsidian black, neutral greys, and a single signal accent:

| Role | Hex | CSS Variable | Usage |
| :--- | :--- | :--- | :--- |
| Primary Canvas | `#FFFFFF` | `--color-white` | Header, hero upper band, How It Works, Testimonials |
| Alternating Ground | `#FAFAFA` | `--color-offwhite` | Services & Booking section backgrounds |
| Card Surface | `#F5F5F5` | `--color-lightgrey` | Service cards, booking summary, input fields |
| Hairline Border | `#E5E5E5` | `--color-border` | Card edges, section dividers, input borders |
| Primary Dark | `#000000` | `--color-black` | Hero lower ground, footer, primary buttons, headings |
| Signal Accent | `#E63946` | `--color-red` | Primary CTAs, prices, active nav underline, focus rings |
| Body Text | `#333333` | `--color-darkgrey` | Primary readable copy |
| Muted Text | `#666666` | `--color-mediumgrey` | Descriptions, metadata, labels |

### 2. Typography

- **Display & Headings:** `Playfair Display` (`600`, `700`, `800`, `900`) — sculptural high-contrast serif pairing classical stature with crisp modern tracking, including the edge-to-edge hero word (`BEAUTIFULER`).
- **Body & UI:** `Inter` (`400`, `500`, `600`, `700`) — clean `1.6` line-height on body prose; wide uppercase tracking (`0.15em`–`0.22em`) on kickers, labels, and button text.

### 3. Elements

- **Sharp Geometry (`0px` Radius):** Buttons and form controls strictly enforce sharp architectural corners (`border-radius: 0px`).
- **Hero Visual Integration:** Split white/black canvas meeting directly at the hero text baseline, paired with a single-column value proposition and the custom green Greek-deity (`zeus`) portrait blended into the `#000000` ground (stacked centered above the copy on mobile, and aligned to the right on tablet/desktop).
- **Hairline Cards:** Flat surface hierarchy (`#F5F5F5` on `#FAFAFA`) with `1px` `#E5E5E5` borders (and `#E63946` highlight on featured services), zero nested boxes.
- **Interactive Booking Flow:** Service cards pre-populate the booking dropdown and jump smoothly to `#booking`, with real-time price summary updates, inline validation, `localStorage` draft persistence, and a submission confirmation state.
- **Custom Inline Icons:** Lightweight SVG icons (`src/components/Icons.tsx`) featuring a custom emerald laurel-wreath & Zeus lightning bolt `LogoMark` (mirrored in the inline SVG favicon).

### 4. Architecture

Every band shares a `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` container grid so the navbar, hero edges, service cards, booking split (`7/5` columns), and 4-column footer stay locked to the same vertical axes.

```text
src/
├── assets/images/        # Custom hero character artwork
├── components/
│   ├── Header.tsx        # Sticky 72px 3-zone navbar + accessible mobile drawer
│   ├── Hero.tsx          # Dynamic split-ground hero, GSAP timeline, Zeus visual
│   ├── ServicesSection.tsx # 3-col service & flat-rate pricing grid
│   ├── HowItWorks.tsx    # 3-step execution overview
│   ├── BookingSection.tsx # Validated 7/5 booking form + live estimate summary
│   ├── TestimonialsSection.tsx # 3-col client review grid
│   ├── Footer.tsx        # 4-col dark footer with contact & guarantee
│   └── Icons.tsx         # Brand LogoMark & UI SVG icons
├── data/content.ts       # Single source of truth for brand, services, steps, reviews
├── types.ts              # TypeScript interfaces for content & booking state
├── index.css             # Tailwind entry, design tokens, radius & focus rules
└── App.tsx               # Section scroll tracking (IntersectionObserver) & state
```

### 5. Accessibility & Motion

- **Keyboard & Screen Readers:** Skip-to-content link, high-visibility `2px solid #E63946` `:focus-visible` outlines, semantic landmarks, and `aria-*` validation alerts.
- **Motion Discipline:** GSAP transitions animate `transform`, `opacity`, and color within `180–300ms` for interactions, and skip entrance motion automatically when `prefers-reduced-motion: reduce` is enabled.

---

## Working With This Template

### Customize Content & Pricing
Edit `src/data/content.ts` (single source of truth) to rebrand or adapt this template for any service business while keeping all layout and interactions intact:
- **`BRAND_INFO`**: Business name, taglines, phone, email, hours, guarantee block, and copyright.
- **`NAV_LINKS`**: Shared navigation links for both the header and footer.
- **`HERO_CONTENT`**: Kicker labels, edge-to-edge display word, headline, description, CTA labels, and trust stats.
- **`SECTION_HEADERS`**: Eyebrow, title, and subtitle copy for every page section.
- **`SERVICES`**, **`HOW_IT_WORKS_STEPS`**, & **`TESTIMONIALS`**: Service cards, pricing, process steps, and client quotes.

### Customize Visual Tokens
- Update color variables and global rules in `src/index.css`.
- Swap font weights or families in `index.html` and `src/index.css`.
- Replace the hero artwork in `src/assets/images/` and update its import in `src/components/Hero.tsx`.

### Local Development

```bash
# Install dependencies
npm install

# Start dev server on http://localhost:3000
npm run dev

# Type-check with TypeScript
npm run lint

# Build production bundle to dist/
npm run build
```
