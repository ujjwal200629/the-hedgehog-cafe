# Vercel Deployment Guide — The Hedgehog Café

This project is a frontend-only Next.js App Router site with zero backend servers, zero databases, and zero required paid API keys. It deploys directly on Vercel's **Hobby (free) tier**.

---

## Pre-Deployment Checklist

- [x] `npm run build` completes cleanly with zero TypeScript or ESLint errors.
- [x] No local filesystem persistence or server runtime secrets required.
- [x] No hardcoded `localhost` URLs in production routes or metadata (`resolveSiteUrl()` automatically reads `NEXT_PUBLIC_SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, or `VERCEL_URL`).
- [x] `.gitignore` ignores `.env*` secrets while preserving `.env.example`.

---

## 1. GitHub Repository Setup

Create a new empty repository on GitHub (e.g. `the-hedgehog-cafe`), without initializing a second README or `.gitignore` on GitHub so you can push this repository cleanly.

---

## 2. Git Commit Instructions

Verify working directory status and commit all project files locally in `d:\hedgecafe`:

```bash
git status
git add .
git commit -m "Build complete demo website for The Hedgehog Cafe"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

---

## 3. Vercel Account Setup

1. Visit [https://vercel.com/signup](https://vercel.com/signup).
2. Choose **Continue with GitHub** (recommended on the free **Hobby** plan) and authorize repository read access.

---

## 4. Import GitHub Project

1. From your Vercel Dashboard, click **Add New... → Project**.
2. Locate your pushed GitHub repository (`<your-repo-name>`) and click **Import**.

---

## 5. Framework Selection

Vercel automatically detects **Next.js** from `package.json`. Confirm the Framework Preset is set to **Next.js**.

---

## 6. Build Settings

Leave the default Next.js build settings unchanged:

| Setting | Value |
|---|---|
| **Root Directory** | `./` |
| **Build Command** | `npm run build` (or default `next build`) |
| **Output Directory** | `.next` (default) |
| **Install Command** | `npm install` (default) |
| **Node.js Version** | `20.x` or `22.x` / `24.x` |

### Environment Variables (Optional)
No environment variables are required for the build to succeed.
- On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` and `VERCEL_URL` are provided automatically so canonical tags, Open Graph URLs, `robots.txt`, and `sitemap.xml` resolve to your live `.vercel.app` or custom domain automatically.
- If you connect a custom domain (e.g., `https://thehedgehogcafe.in`), you may optionally add:
  - `NEXT_PUBLIC_SITE_URL=https://thehedgehogcafe.in`

---

## 7. Deployment

Click **Deploy**. Vercel installs dependencies, runs `next build`, optimizes static routes and `<Image>` assets, and assigns a public HTTPS URL.

---

## 8. Public Preview URL Verification

After deployment finishes, open the generated `https://<project>.vercel.app` URL and verify:

1. Hero image and Google Fonts (`Cormorant Garamond`, `DM Sans`) load crisply.
2. All 7 Menu category filters (`All`, `Breakfast`, `Starters`, `Main Course`, `Pizza & Pasta`, `Burgers & Sandwiches`, `Desserts`, `Coffee & Beverages`) switch without reload and empty-state buttons work.
3. Gallery filters and Lightbox (Next/Prev buttons, `Escape`, backdrop click) function cleanly.
4. Click-to-call (`+91 172 473 0478`), Google Maps directions, Instagram link, and `Order Now` dialog work cleanly.
5. Auxiliary routes respond accurately:
   - `/robots.txt`
   - `/sitemap.xml`
   - `/opengraph-image`
   - `/nonexistent-route` (custom literary 404 page)
6. Mobile layout (`375px`) and hamburger drawer behave cleanly with zero horizontal overflow.

---

## 9. Updating the Deployment After Future Commits

Whenever business details, menu items, prices, or official photographs are updated in `src/data/` or `public/images/`:

```bash
git add .
git commit -m "Update official menu and café photography"
git push origin main
```

Vercel automatically detects pushes to `main` and builds/publishes an updated production deployment (and creates preview URLs automatically for pull requests or feature branches).
