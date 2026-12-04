# The Hedgehog Café — Project Plan & Technical Architecture

## 1. Executive Summary

This project delivers a complete, responsive, owner-presentation-ready frontend demonstration website for **The Hedgehog Café** (SCF 12, Inner Market, Sector 7-C, Chandigarh, India).

The design adopts a refined **literary café & independent bookshop editorial aesthetic** — warm parchment and oatmeal surfaces, deep espresso typography, terracotta accents, generous editorial margins, and hairline structural dividers — rather than generic restaurant templates.

All business details, menu items, gallery media, review figures, and ordering destinations are decoupled from UI components into strongly typed TypeScript configuration files under `src/data/`, allowing instant updates once the café owner confirms official content, pricing, and photography.

---

## 2. Workspace Inspection Summary

Inspected `d:\hedgecafe` prior to authoring application code:
- Initial workspace was empty; initialized a clean **Next.js 16.5.0** App Router project with **React 19.3.1**, **TypeScript 5**, **Tailwind CSS 4.3.3** (`@tailwindcss/turbopack`), and **ESLint 10**.
- Installed `lucide-react` for crisp, tree-shaken editorial icons.
- Verified Next.js 16.5 documentation under `node_modules/next/dist/docs/` (`image.md`, `font.md`, `cacheComponents.md`, `generate-metadata.md`, `json-ld.md`, `robots.md`, `sitemap.md`, `not-found.md`, `headers.md`):
  - `<Image>` uses `preload` / `loading="eager"` / `fetchPriority="high"` (avoiding the deprecated `priority` prop in Next.js 16).
  - `next/font/google` automatically self-hosts `Cormorant_Garamond` and `DM_Sans` at build time with zero runtime requests to Google.
  - JSON-LD structured data is serialized and sanitized (`<` escaped as `\u003c`).
  - `next.config.ts` includes `cacheComponents: true` and `partialPrefetching: true`, plus security headers for production serving.

---

## 3. Architecture & Directory Structure

### Server-First Component Strategy
- **Server Components (default):** `RootLayout`, `HomePage`, `Hero`, `Story`, `Experience`, `Reviews`, `Contact`, `Footer`, `MenuItem`, `NotFound`.
- **Client Components (strictly isolated for interactivity):**
  - `Navbar.tsx` — sticky scroll state, active section tracking via `IntersectionObserver`, mobile menu drawer, and honest "Order Now" availability modal (until an official ordering URL is configured).
  - `Menu.tsx` — client-side category filtering across all 7 menu categories with instant tab switching and graceful empty-state handling.
  - `Gallery.tsx` & `Lightbox.tsx` — category filtering (`All`, `Interiors`, `Coffee`, `Food`, `Desserts`, `Café Atmosphere`) and accessible lightbox modal (Previous/Next, `Escape`, backdrop click, keyboard arrows, focus restoration, body scroll lock).

### Planned File Structure

```text
d:\hedgecafe\
├── public/
│   └── images/                  # Self-hosted, optimized editorial illustrative café imagery
├── src/
│   ├── app/
│   │   ├── globals.css          # Design tokens, Tailwind v4 @theme bindings, typography & smooth scroll
│   │   ├── layout.tsx           # Root layout, Google fonts, SEO metadata, Open Graph, Twitter cards
│   │   ├── page.tsx             # Single-page editorial assembly + sanitized JSON-LD schema
│   │   ├── not-found.tsx        # Warm literary 404 page
│   │   ├── icon.tsx             # Generated favicon matching brand palette
│   │   ├── opengraph-image.tsx  # Generated OG sharing banner (1200x630)
│   │   ├── robots.ts            # Robots Exclusion configuration
│   │   └── sitemap.ts           # XML sitemap generation
│   ├── components/
│   │   ├── Navbar.tsx           # Sticky navigation + mobile drawer + Order Now modal
│   │   ├── Hero.tsx             # Above-the-fold literary café showcase
│   │   ├── Story.tsx            # Two-column editorial narrative ("A Place to Pause. A Place to Belong.")
│   │   ├── Experience.tsx       # Four non-repetitive editorial feature compositions
│   │   ├── Menu.tsx             # Interactive category filter & responsive menu layout
│   │   ├── MenuItem.tsx         # Modular unpriced/priced menu item card
│   │   ├── Gallery.tsx          # Category-filterable editorial photo grid
│   │   ├── Lightbox.tsx         # Accessible keyboard & pointer modal viewer
│   │   ├── Reviews.tsx          # Preliminary Google review count & Maps link (no fake quotes/ratings)
│   │   ├── Contact.tsx          # Sector 7-C address, click-to-call, directions, Instagram, hours
│   │   ├── Footer.tsx           # Brand summary, anchor links, preliminary contact details
│   │   └── InstagramIcon.tsx    # Shared accessible inline Instagram SVG icon
│   ├── data/
│   │   ├── business.ts          # Preliminary business facts, hours, links, ordering config
│   │   ├── navigation.ts        # Navigation items & CTA metadata
│   │   ├── experience.ts        # Story & 4 Café Experience feature blocks
│   │   ├── menu.ts              # 7 menu categories & 6 verified sample highlight entries
│   │   ├── gallery.ts           # Gallery categories & illustrative media entries
│   │   └── reviews.ts           # Preliminary count (1,942) & unverified rating guard
│   └── lib/
│       └── utils.ts             # Safe external URL validation, site URL resolution, formatting helpers
├── next.config.ts               # Next 16 config + HTTP security headers
├── PROJECT_PLAN.md
├── README.md
├── DEPLOYMENT.md
└── TESTING_REPORT.md
```

---

## 4. Design System

### Color Palette (CSS Custom Properties)
| Token | Hex | Role |
|---|---|---|
| `--color-bg-primary` | `#F5F0E7` | Primary warm parchment canvas |
| `--color-bg-secondary` | `#E8DDCB` | Secondary oatmeal surface & editorial bands |
| `--color-dark-brown` | `#38291F` | Deep espresso dark surface & primary action fill |
| `--color-accent` | `#A66B43` | Terracotta hairline accents, labels & decorative numerals |
| `--color-accent-ink` | `#844C27` | High-contrast accessible terracotta for small text on `#F5F0E7` |
| `--color-text-primary` | `#29231F` | Primary charcoal-espresso ink |
| `--color-white` | `#FFFDF8` | Warm ivory card surface & inverted ink |
| `--color-text-muted` | `#777067` | Muted stone token (paired with `#5A544C` where WCAG AA 4.5:1 for small text requires deeper contrast on cream/oatmeal) |

### Typography
- **Headings (`--font-serif`):** `Cormorant Garamond` (weights 400, 500, 600, 700, normal & italic) — classic literary magazine elegance.
- **Body (`--font-sans`):** `DM Sans` (weights 400, 500, 600, 700) — warm humanist legibility.

### Visual Restraint & Editorial Rhythm
- Subtle `1px` hairline borders (`rgba(56, 41, 31, 0.14)`), restrained corner radii (`2px`–`6px`), zero neon gradients, zero glassmorphism blobs, and motion strictly subtle and disabled under `prefers-reduced-motion: reduce`.

---

## 5. Page Structure & Integrity Guardrails

1. **Navigation (`#home` top bar):** Wordmark, 6 section links (`Home`, `Our Story`, `Menu`, `Experience`, `Gallery`, `Contact`), and `Order Now` button (opens honest notice modal with phone/directions until an official ordering URL is provided).
2. **Hero (`#home`):** `"Where Every Cup Has a Story."`, supporting subhead, `"Explore Our Menu"` & `"Find Us"` CTAs, prioritized hero photograph.
3. **Our Story (`#story`):** `"A Place to Pause. A Place to Belong."` — warm experiential hospitality copy with zero invented founding dates or owner history.
4. **Café Experience (`#experience`):** Asymmetric editorial layouts for `Books & Reading`, `Coffee & Conversations`, `A Comfortable Corner`, and `Food & Comfort`.
5. **Menu (`#menu`):** 7 category filters (`Breakfast`, `Starters`, `Main Course`, `Pizza & Pasta`, `Burgers & Sandwiches`, `Desserts`, `Coffee & Beverages`) + `All`. Contains the 6 supplied sample highlights (`Cappuccino Tart`, `Tomato Basil Soup`, `English Breakfast`, `Ravioli`, `Meat Balls`, `Pancakes`) with zero invented prices and honest empty-state handling for pending categories.
6. **Gallery (`#gallery`):** Category filter (`Interiors`, `Coffee`, `Food`, `Desserts`, `Café Atmosphere`), responsive editorial grid, and full keyboard-accessible lightbox. All generated demo images are explicitly labeled as illustrative editorial previews until official photographs are supplied.
7. **Reviews (`#reviews`):** Displays `1,942` preliminary Google reviews count; hides star rating (`ratingValue: null`) until verified; directs guests directly to the Google Maps listing without fabricating quotes or reviewer names.
8. **Location & Contact (`#contact`):** Address (`SCF 12, Inner Market, Sector 7-C, Chandigarh, India.`), click-to-call (`+91 172 473 0478`), hours (`9:30 AM – 11:30 PM`, labeled subject to confirmation), Google Maps directions, Instagram link, and zero paid map API keys.
9. **Footer:** Wordmark, concise description, section links, contact details, Instagram link, and preliminary demo notice.

---

## 6. Development Phases

- **Phase 1:** Workspace inspection, Next.js 16.5 initialization, architecture & `PROJECT_PLAN.md`.
- **Phase 2:** Design tokens, typography (`next/font/google`), security/URL helpers, centralized data layer (`src/data/*`), illustrative editorial assets, and `Navbar`.
- **Phase 3:** `Hero`, `Story`, `Experience`, `Reviews`, `Contact`, `Footer`, and `not-found.tsx`.
- **Phase 4:** `Menu`, `MenuItem`, `Gallery`, and `Lightbox` with full state & keyboard handling.
- **Phase 5:** Responsive polish, WCAG AA contrast & focus audit, reduced-motion checks, SEO metadata (`sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.tsx`, sanitized JSON-LD), and security headers.
- **Phase 6:** TypeScript check, ESLint, production build, and live browser testing across desktop/tablet/mobile viewports (`320px` to `1920px`), logging all verified checks in `TESTING_REPORT.md`.
- **Phase 7:** Finalizing `README.md`, `DEPLOYMENT.md`, and final owner handoff summary.

---

## 7. Testing Strategy & Deployment Plan

- **Static Checks:** `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- **Runtime & Browser QA:** Serve production build locally (`npm run start` / `next dev`) and test interactive DOM flows (mobile menu drawer, Order Now modal, section anchor offsets, all 7 menu filters + empty states, gallery category filtering + lightbox open/next/prev/Escape/backdrop close, external link attributes, zero console errors, zero horizontal overflow across `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`).
- **Deployment Target:** Free-tier Vercel deployment via GitHub import with zero server/DB dependencies and automatic `VERCEL_PROJECT_PRODUCTION_URL` / `NEXT_PUBLIC_SITE_URL` canonical support.
