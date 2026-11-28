# Condoclar Landing

The Condoclar marketing site — React 18 + Ant Design 5 (the same stack as the app), **prerendered to static HTML** so GitHub Pages serves real, crawlable pages for SEO and AI scrapers, which then hydrate into a normal React SPA.

## Pages

| Route | Purpose |
|---|---|
| `/` | The Why: one story for self-managed buildings and management companies, the two ways to run a building, FAQ (with FAQPage JSON-LD) |
| `/features/` | What changes: outcomes told twice, for whoever runs the building and whoever lives in it |
| `/neighbours/` | Tradespeople passed on between buildings: neighbours helping neighbours |
| `/manifesto/` | Seven beliefs behind the product |

## Voice

- One site for both audiences. There is no separate page or menu link for management companies: every page speaks to the neighbours who run their own building and to the companies that manage many.
- Say what changes, not how. The site does not list features and shows no product screenshots; the product is shown in a demo. Every call to action opens the "Book a demo" form.
- Photographs only (see Media). UK English spelling, and no em dashes.

## How prerendering works

`npm run build` runs three steps:

1. `vite build` — normal client bundle into `dist/`
2. `vite build --ssr src/entry-server.tsx` — a server render function into `dist-ssr/`
3. `node scripts/prerender.mjs` — renders every route in `src/siteMeta.ts` to
   `dist/<route>/index.html` with per-page meta, OpenGraph, JSON-LD and the
   antd styles extracted via `@ant-design/cssinjs` (`extractStyle`), plus
   `sitemap.xml` and a GitHub-Pages `404.html`.

Per-page metadata lives in **`src/siteMeta.ts`** — the single source of truth used by both the prerenderer and the client-side `HeadSync` component.

## Languages

The site ships in the app's six languages: English (`/`), Português (`/pt/`), Español (`/es/`), Français (`/fr/`), Italiano (`/it/`) and Deutsch (`/de/`) — every page prerendered with per-locale `<html lang>`, titles, descriptions and `hreflang` alternates (x-default → English).

- **All copy** lives in `src/i18n/<locale>.ts` — pages hold structure only. Add or change prose there, never in components.
- **Autoload**: an inline script in `index.html` redirects first-time visitors on unprefixed pages to their `navigator.language` if we publish it. An explicit choice from the header's language switcher is stored in `localStorage['condoclar-lang']` and always wins. Crawlers (no JS) get English + hreflang.
- **Switcher**: each language is listed in its own name (English always reads "English", Deutsch always "Deutsch").

## Develop

```bash
npm install
npm run dev        # Vite dev server (CSR only — prerendering happens at build)
npm run build      # full static build into dist/
npm run preview    # serve the built site locally
```

## Deploy

Push to `main` — `.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages. In the repo settings, set **Pages → Source → GitHub Actions**.

For a custom domain, add a `public/CNAME` file and update `SITE_URL` in `src/siteMeta.ts` (also referenced in `public/robots.txt`). If instead the site is served from `https://<user>.github.io/<repo>/`, set `base: '/<repo>/'` in `vite.config.ts`.

## Media

Images in `public/media/` were generated with fal.ai (Nano Banana Pro), then resized to 1920px progressive JPEG via `sharp-cli`. Keep the visual language consistent when adding more: warm golden-hour documentary style, Mediterranean condominium life, muted palette with deep navy and amber accents, no text in image.
