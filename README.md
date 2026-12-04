# The Hedgehog Café — Website Demonstration

A responsive, literary editorial frontend demonstration website for **The Hedgehog Café** (SCF 12, Inner Market, Sector 7-C, Chandigarh, India), prepared for business owner review and free-tier Vercel deployment.

---

## Key Features

- **Literary Café Editorial Identity:** Warm parchment (`#F5F0E7`), oatmeal (`#E8DDCB`), espresso (`#38291F`), and terracotta (`#A66B43`) palette paired with self-hosted **Cormorant Garamond** and **DM Sans** typography via `next/font/google`.
- **Sticky Navigation & Mobile Drawer:** Smooth section scrolling with sticky header offset (`scroll-padding-top`), active-section scroll spy, keyboard-accessible mobile drawer that closes on navigation, and an honest **Order Now** availability modal linking to phone and directions until an official ordering URL is configured.
- **Complete Café Sections:**
  1. Sticky Navigation
  2. Hero (`"Where Every Cup Has a Story."`)
  3. Our Story (`"A Place to Pause. A Place to Belong."` — experience-focused without invented history)
  4. Café Experience (4 distinct non-uniform editorial blocks: *Books & Reading*, *Coffee & Conversations*, *A Comfortable Corner*, *Food & Comfort*)
  5. Interactive Sample Menu (7 categories, instant client-side filtering, graceful empty-state handling, zero fabricated prices)
  6. Illustrative Photo Gallery & Lightbox (5 categories, Previous/Next buttons, `ArrowLeft`/`ArrowRight`, `Escape`, click-outside backdrop close, focus restoration)
  7. Reviews (displays preliminary `1,942` Google Reviews count, hides unverified star score, links directly to Google Maps with zero fabricated quotes)
  8. Location & Contact (Sector 7-C address, `tel:` click-to-call, Google Maps directions, Instagram, hours marked subject to confirmation)
  9. Editorial Footer & custom `404` page
- **SEO & Security Ready:** Dynamic `robots.txt`, `sitemap.xml`, generated `icon` and `opengraph-image`, sanitized `CafeOrCoffeeShop` JSON-LD, HTTPS external URL validation, and HTTP security headers in `next.config.ts`.

---

## Tech Stack & Dependencies

- **Framework:** Next.js `16.5.0` (App Router, Turbopack, Cache Components)
- **Language:** TypeScript `^5` (`strict: true`)
- **UI & Styling:** React `19.3.1`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), `lucide-react` `^1.87.0`
- **No backend, database, or paid external APIs required.**

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css           # CSS design tokens & Tailwind v4 @theme definitions
│   ├── layout.tsx            # Root metadata, Open Graph, Twitter cards, Google Fonts
│   ├── page.tsx              # Single-page editorial assembly + sanitized JSON-LD
│   ├── not-found.tsx         # Custom literary 404 page
│   ├── icon.tsx              # Generated favicon route
│   ├── opengraph-image.tsx   # Generated Open Graph preview banner (1200x630)
│   ├── robots.ts             # robots.txt route
│   └── sitemap.ts            # sitemap.xml route
├── components/
│   ├── Navbar.tsx            # Sticky nav, active scroll spy, mobile menu, Order Now modal
│   ├── Hero.tsx              # Hero headline, CTAs, preliminary location/hours summary
│   ├── Story.tsx             # Two-column narrative section
│   ├── Experience.tsx        # Four distinct editorial experience features
│   ├── Menu.tsx              # Interactive category filter & empty-state handling
│   ├── MenuItem.tsx          # Editorial horizontal menu entry card
│   ├── Gallery.tsx           # Category filter & image grid
│   ├── Lightbox.tsx          # Accessible keyboard/pointer lightbox dialog
│   ├── Reviews.tsx           # Preliminary Google review count & Maps CTA
│   ├── Contact.tsx           # Address, phone, hours, directions & Instagram
│   ├── Footer.tsx            # Wordmark, anchor links & contact details
│   └── InstagramIcon.tsx     # Shared accessible inline Instagram SVG icon
├── data/
│   ├── business.ts           # Business name, address, phone, hours, ordering config, SEO copy
│   ├── navigation.ts         # Navigation anchor items
│   ├── experience.ts         # Hero, Story, and 4 Café Experience entries
│   ├── menu.ts               # 7 menu categories & 6 sample highlight entries
│   ├── gallery.ts            # 5 gallery categories & 11 illustrative editorial images
│   └── reviews.ts            # Preliminary review count (1,942) & rating verification toggle
└── lib/
    └── utils.ts              # External URL sanitization, phone URI helper, site URL resolver
```

---

## Updating Content for Owner Handoff

All business information can be updated cleanly inside `src/data/` without touching UI components:
- **`src/data/business.ts`:** Update official address, hours, phone, social links, or enable `ordering: { enabled: true, url: "https://..." }`.
- **`src/data/menu.ts`:** Add full category dishes, confirm `price` strings (e.g., `"₹320"`), set `dietaryVerified: "veg" | "non-veg"` once verified, and flip `isSampleEntry: false`.
- **`src/data/gallery.ts` & `public/images/`:** Replace illustrative `.jpg` placeholders with official photographs and set `isIllustrative: false`.
- **`src/data/reviews.ts`:** Update `ratingValue` and set `isVerifiedRating: true` once verified.

---

## Local Development Commands

```bash
# Install dependencies
npm install

# Run local development server (http://localhost:3000)
npm run dev

# Typecheck
npx tsc --noEmit

# Run ESLint
npm run lint

# Build production bundle
npm run build

# Serve production build locally
npm run start
```

---

## Known Limitations (Preliminary Demo Scope)

- **Illustrative Imagery:** Verified photographs of The Hedgehog Café premises have not yet been supplied; images in `public/images/` are clearly labeled as illustrative editorial placeholders.
- **Sample Menu & Pricing:** Only the 6 supplied sample dishes (`English Breakfast`, `Pancakes`, `Tomato Basil Soup`, `Meat Balls`, `Ravioli`, `Cappuccino Tart`) are populated without invented prices. Three categories (`Main Course`, `Burgers & Sandwiches`, `Coffee & Beverages`) display intentional pending-confirmation empty states.
- **Unverified Rating & Ordering Link:** The star rating in `src/data/reviews.ts` (`ratingValue: null`) and external ordering destination in `src/data/business.ts` (`ordering.url: null`) remain unconfigured until confirmed by the café owner.
- **Preliminary Hours:** `9:30 AM – 11:30 PM` is marked as subject to owner confirmation.

---

## Related Documentation

- [PROJECT_PLAN.md](./PROJECT_PLAN.md) — Architecture, design system, and phased plan
- [TESTING_REPORT.md](./TESTING_REPORT.md) — Build, lint, browser, and responsive test results
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Step-by-step free-tier Vercel deployment guide
