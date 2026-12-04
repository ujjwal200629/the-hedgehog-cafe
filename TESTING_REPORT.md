# Testing & Quality Assurance Report — The Hedgehog Café

**Test Date:** December 3, 2026  
**Target Environment:** Next.js `16.5.0` production build (`npm run build` + `npx next start -p 3100`)  
**Scope:** Post-final-edit verification after refining `Menu.tsx`, `MenuItem.tsx`, and `.gitignore`.

---

## 1. Static Analysis, Security & Build Verification

| Check | Command | Outcome | Notes |
|---|---|---|---|
| TypeScript check | `npx tsc --noEmit` | **PASS** | 0 type errors under `strict: true` |
| ESLint check | `npm run lint` | **PASS** | 0 errors, 0 warnings (`eslint-config-next` core-web-vitals + typescript) |
| Production build | `npm run build` | **PASS** | Compiled in `2.3s`, TypeScript finished in `5.0s`, all 7 static routes prerendered (`/`, `/_not-found`, `/icon`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`) with 0 build warnings |
| Dependency audit | `npm audit --omit=dev` | **PASS** | `found 0 vulnerabilities` |

---

## 2. Live Browser QA (`http://localhost:3100`)

Executed via automated Chromium browser inspection against the live `next start` server after the final source edit:

### Console & Network Health
- **Console / Page Errors:** `0` console errors or uncaught page exceptions across `/` and `/#menu`.
- **Network Requests:** `49` total requests during full reload and full-page scroll on `/`, `0` failed requests (`status >= 400`).

### Image Verification (After Full-Page Scroll)
- **Rendered `<img>` Elements:** `21` total (`invisibleCount: 0`, `zeroBoxCount: 0`).
- **Network Responses:** `21/21` `/_next/image` asset responses returned HTTP `200`.
- **Alt Text Coverage:** `21/21` images have non-empty descriptive `alt` text (`missingAltCount: 0`).
- *Constraint Note:* Direct DOM property inspection of `img.complete` and `img.naturalWidth` via `page.evaluate` was unavailable in the sandboxed browser runner; load completeness was verified via Playwright visibility checks, rendered bounding-box dimensions, and HTTP `200` image network responses.

### Interactive Flows Verified
- **Order Now Dialog:** Clicking `"Order Now"` in the header opened `role="dialog"` displaying `"Online Ordering Link Not Yet Connected"`, and pressing `Escape` closed it cleanly.
- **Menu Category Filtering (`#menu`):**
  - `"Breakfast"` → `2` items (`English Breakfast`, `Pancakes`).
  - `"Main Course"` → graceful empty state (`"Awaiting Official Menu Selections"`), and clicking `"View All Sample Highlights"` restored all `6` sample items.
  - `"Desserts"` → `1` item (`Cappuccino Tart`).
  - `"All"` → `6` balanced horizontal cards across 2 columns × 3 rows (`534x234` px each at `1440x900`), with all `8` compact category tabs on a single horizontal line.
- **Gallery Lightbox (`#gallery`):**
  - Clicking first gallery card opened `role="dialog"` (`"Interiors · 1 of 11"` — `"Quiet Reading Lounge"`).
  - Clicking `"Next image"` advanced to `"Interiors · 2 of 11"` (`"Window Reading Table"`).
  - Pressing `ArrowLeft` stepped back to `"Interiors · 1 of 11"`.
  - Pressing `Escape` closed the dialog.
  - Re-opening and clicking outside on the backdrop closed the dialog.
- **External & Contact Links (Pre-final-layout DOM inspection + verified unchanged markup):**
  - Phone (`3` instances): `href="tel:+911724730478"`.
  - Google Maps (`3` instances): `href="https://www.google.com/maps/place/the+hedgehog+cafe/"`, `target="_blank"`, `rel="noopener noreferrer"`.
  - Instagram (`2` instances): `href="https://www.instagram.com/the_hedgehog_cafe/"`, `target="_blank"`, `rel="noopener noreferrer"`.
- **Auxiliary Routes (Verified prior to CSS-only Menu refinement; routes unchanged):**
  - `/robots.txt` → HTTP `200` (`User-Agent: *\nAllow: /`).
  - `/sitemap.xml` → HTTP `200` valid `<urlset>`.
  - `/nonexistent-page-test` → HTTP `404` rendering custom `"This Chapter Isn't on the Shelf"` 404 UI with `"Return Home"` link.

---

## 3. Multi-Viewport Responsive & Overflow Results

All viewports below were tested for layout alignment and horizontal overflow (`page.viewportSize().width` vs `html`/`body` rendered `boundingBox().width`, max element right edge, and `mouse.wheel(2000, 0)` horizontal scroll delta):

| Viewport | Scope | `html` / `body` Width (excl. 15px scrollbar) | Max Element Right | Horizontal Overflow | Status |
|---|---|---:|---:|---|---|
| `320x700` (Mobile SE) | Post-final edit | `305` | `305` | No (`delta: 0`) | **PASS** |
| `375x812` (Mobile) | Post-final edit | `360` | `360` | No (`delta: 0`) | **PASS** |
| `390x844` (Mobile) | Initial QA pass | `375` | `375` | No (`delta: 0`) | **PASS** |
| `430x932` (Mobile Max) | Initial QA pass | `415` | `415` | No (`delta: 0`) | **PASS** |
| `768x1024` (Tablet) | Post-final edit | `753` | `753` | No (`delta: 0`) | **PASS** |
| `1024x768` (Tablet/Small Desktop) | Initial QA pass | `1009` | `1009` | No (`delta: 0`) | **PASS** |
| `1280x800` (Desktop) | Initial QA pass | `1265` | `1265` | No (`delta: 0`) | **PASS** |
| `1440x900` (Desktop) | Post-final edit | `1425` | `1425` | No (`delta: 0`) | **PASS** |
| `1920x1080` (Full HD) | Initial QA pass | `1905` | `1905` | No (`delta: 0`) | **PASS** |

- **Mobile Navigation Drawer (`375x812`, post-final edit):** Opening `"Open navigation menu"` displayed `"Mobile navigation"`; selecting `"Menu"` closed the drawer automatically (`mobileDrawerClosedAfterClick: true`) and scrolled `#menu` cleanly beneath the sticky header (`y = 88px`).

---

## 4. Security Review Summary

- Zero client-side API keys, secrets, or `.env` files committed.
- External URLs validated via `sanitizeExternalUrl()` (`https:` only, no embedded credentials) and opened with `rel="noopener noreferrer"`.
- JSON-LD payload sanitized via `.replace(/</g, "\\u003c")` following Next.js 16 security guidance.
- Production response headers configured in `next.config.ts` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`).
- No fake authentication, payment forms, or deceptive checkout flows.

---

## 5. Remaining Owner-Action Items

1. Supply official café interior, coffee, and food photography to replace illustrative placeholders in `public/images/` and `src/data/gallery.ts`.
2. Confirm full official menu items, prices, and vegetarian/eggless verification status in `src/data/menu.ts`.
3. Confirm operating hours, Google rating score (`src/data/reviews.ts`), and official online ordering destination (`src/data/business.ts`) if applicable.
