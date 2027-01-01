# SPS Labs — Organic Synthesis & Catalysis Lab (CSIR–IICT)

Official research group portfolio for **Dr. Surya Prakash Singh, FRSC** at the Department of Polymers & Functional Materials, **CSIR–Indian Institute of Chemical Technology (CSIR–IICT), Hyderabad**.

Built as a **zero-dependency, JSON-driven static site generator** (`18` pre-rendered routes + `/sp-singh/` redirect) with a built-in **Sveltia CMS visual editor (`/admin/`)** so non-technical lab members can maintain all data and images easily.

> Looking to update content, photos, team members, or publications? See **[CLIENT_GUIDE.md](CLIENT_GUIDE.md)**.

---

## Features

- **100% Data-Driven (`content/*.json` + `public/images/`)**: Zero hardcoded counts, copy, or image IDs in templates or client JS. Publication totals, topic charts, team/alumni counts, patent counts, year cutoffs, copyright year, routes, and SEO metadata are computed automatically at build time.
- **Visual Content Manager (`admin/`)**: Lightweight Sveltia CMS (Decap-compatible) served at `/admin/` for form-based editing and image uploads with zero monthly cost.
- **Content Validator (`src/lib/validate.mjs`)**: Runs automatically before every build (`npm run validate`) and reports plain-English errors for missing fields, invalid URLs, duplicate slugs, or missing local images.
- **Custom 3D Molecular Engine (`src/js/mol3d.mjs`)**: Interactive 3D Canvas renderer driven by `content/molecules.json` (trackball orbit, scroll zoom, π-orbital glow, spin/reset controls, atom tooltips, light/dark theme sync).
- **Publications Explorer**: Pre-renders the 25 newest papers and lazily loads `dist/assets/pubs.<hash>.json` (compiled from `content/publications/<year>.json`) for instant search, theme/year/period filtering, citation sorting, interactive SVG bar chart, and BibTeX copy.
- **Multi-Structure Animated Backgrounds (`src/templates/backgrounds.mjs`)**: Route-specific, GPU-composited chemistry SVGs across Home and every sub-route with full `prefers-reduced-motion` support.
- **Technical SEO & Security**: Per-route descriptions, canonicals, OG/Twitter tags, JSON-LD (`WebSite`, `ResearchOrganization`, `Person`, `BreadcrumbList`, `CollectionPage`), `sitemap.xml`, `robots.txt`, and scoped CSP headers in `vercel.json` and `dist/_headers`.

---

## Project Structure

```text
spsingh-portfolio/
├── content/                 # All editable site data (pure JSON, named fields)
│   ├── publications/        # Split by year (2005.json … 2026.json)
│   └── *.json               # site, home, research, pi, people, news, media, gallery, join, molecules
├── public/
│   ├── images/              # Self-hosted image library (pi, people, gallery, covers)
│   └── favicon.svg
├── admin/                   # Sveltia CMS visual editor (/admin/)
├── src/
│   ├── lib/                 # content loader, media resolver, auto stats, validator, html helpers
│   ├── templates/           # layout, seo, components, backgrounds, and per-page templates
│   ├── styles/              # critical.css (inlined) & main.css
│   └── js/                  # main.mjs & mol3d.mjs
├── scripts/
│   ├── build.mjs            # Validates content, compacts assets, builds dist/
│   ├── dev.mjs              # Local gzip preview server for dist/
│   └── download-images.mjs  # Optional helper to pull external images into public/images/
├── _legacy/                 # Archived v1 hash-routed files (unused by build)
├── CLIENT_GUIDE.md          # Non-technical maintenance guide
└── vercel.json              # Vercel build config & security/cache headers
```

---

## Local Commands

Requires **Node.js 20+**. No `npm install` is needed.

| Command | Purpose |
| :--- | :--- |
| `npm run validate` | Check all `content/*.json` files and local image paths |
| `npm run build` | Validate content and pre-render the static site into `dist/` |
| `npm run preview` | Serve `dist/` locally at `http://127.0.0.1:4173/` (includes `/admin/`) |
| `npm run download-images` | Download external Wix / legacy images into `public/images/` |

---

## Deploying to Vercel

`vercel.json` is pre-configured (`buildCommand: "node scripts/build.mjs"`, `outputDirectory: "dist"`). Push to GitHub and import into Vercel. To enable live GitHub login inside `/admin/`, update `backend.repo` in [admin/config.yml](admin/config.yml) and attach a GitHub OAuth app/authenticator.
