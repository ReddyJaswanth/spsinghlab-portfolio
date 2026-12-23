# SPS Labs — Organic Synthesis & Catalysis Lab (CSIR–IICT)

Official research group portfolio for **Dr. Surya Prakash Singh, FRSC** at the Department of Polymers & Functional Materials, **CSIR–Indian Institute of Chemical Technology (CSIR–IICT), Hyderabad**.

Built as a zero-dependency static multi-page site (`18` pre-rendered routes) engineered for **100/100 Lighthouse** performance, SEO, accessibility, and best practices, paired with a **Photonics & OLED Lab** dark-first visual system and an interactive **3D molecular & π-orbital engine**.

---

## Features

- **Zero-Dependency Static Site Generator (`scripts/build.mjs`)**: Pre-renders all routes (`/`, `/research/`, 5 research theme pages, `/pi/`, `/publications/`, `/people/`, `/news/`, 5 news story pages, `/gallery/`, `/join/`, and `/sp-singh/` redirect) into `dist/` with inline critical CSS, minified assets, and source maps.
- **Custom 3D Molecular Engine (`src/js/mol3d.mjs`)**: Lightweight (`~6.3 KB` gzipped) interactive 3D Canvas renderer featuring trackball drag rotation, scroll zoom, π-orbital glow toggle, spin/reset controls, and atom role tooltips across 5 signature lab molecules:
  - **BODIPY Fluorophore** (`C₁₅H₁₁BF₂N₂`)
  - **D–π–A Arylamine Sensitizer** (`C₂₆H₁₈N₂O₂S`)
  - **DBC–Pyrene Hole-Transport Core** (`C₄₂H₂₄`)
  - **[8]Cycloparaphenylene Nanohoop** (`C₄₈H₃₂`)
  - **CsPbBr₃ Perovskite Unit Cell** (`CsPbBr₃`)
- **Complete Publications Explorer (255 Papers)**: Pre-renders the 25 most recent papers for fast initial load and lazily fetches `dist/assets/pubs.<hash>.json` on demand for instant search (title, journal, co-author), theme/year/time-period filtering, `Most cited` sorting, an interactive 2005–2026 SVG bar chart, and one-click **BibTeX** export.
- **Technical SEO & Security**: Per-route `<meta name="description">`, canonical URLs, Open Graph/Twitter Cards, Schema.org JSON-LD (`WebSite`, `ResearchOrganization`, `Person`, `BreadcrumbList`, `CollectionPage`), `sitemap.xml`, `robots.txt`, and production headers in `vercel.json` and `dist/_headers`.
- **Dual Theme & Accessibility**: Zero-FOUC Dark ("Photonics & OLED Lab") and Light ("Editorial Lab Notebook") themes, keyboard-accessible gallery lightbox (`←` / `→` / `Esc`), and full `prefers-reduced-motion` support.

---

## Project Structure

```text
spsingh-portfolio/
├── package.json              # Build & preview scripts (Node >= 20, zero runtime deps)
├── vercel.json               # Vercel build config, clean URLs & security/cache headers
├── scripts/
│   ├── build.mjs             # Static site generator, CSS/JS compactor, sitemap & headers
│   └── dev.mjs               # Local gzip-enabled static preview server for dist/
└── src/
    ├── assets/
    │   └── favicon.svg       # Custom SPS Labs aromatic/orbital SVG logo mark
    ├── data/
    │   ├── lab.mjs           # Group bio, research themes, people, honours, patents, news, collaborators
    │   ├── molecules.mjs     # 3D atomic coordinates & π-rings for the 5 showcase structures
    │   └── publications.mjs  # Complete 255 peer-reviewed publication dataset
    ├── js/
    │   ├── main.mjs          # Theme toggle, nav drawer, lazy 3D mount, pubs filter, lightbox
    │   └── mol3d.mjs         # Interactive 3D molecular renderer
    ├── styles/
    │   ├── critical.css      # Inlined above-the-fold CSS & theme tokens
    │   └── main.css          # Full layout, square research cards, animations & responsive rules
    └── templates/
        ├── layout.mjs        # Shared HTML5 shell, SVG brand logo, header & 4-column footer
        ├── pages.mjs         # All page templates
        └── seo.mjs           # Per-route metadata & JSON-LD structured data
```

---

## Local Development

Requires **Node.js 20+**. No `npm install` is needed.

1. **Build the static site** into `dist/`:
   ```bash
   npm run build
   ```
2. **Start the local preview server**:
   ```bash
   npm run preview
   ```
   Open **`http://127.0.0.1:4173/`** in your browser. (Set `PORT=xxxx` to use a different port.)

---

## Updating Content

- **Lab details, PI profile, honours, patents, projects, people, news, gallery, collaborators**: Edit [src/data/lab.mjs](src/data/lab.mjs).
- **Publications**: Edit [src/data/publications.mjs](src/data/publications.mjs).
- **3D molecular structures**: Edit [src/data/molecules.mjs](src/data/molecules.mjs).
- **Canonical domain**: Update `SITE.url` in [src/data/lab.mjs](src/data/lab.mjs) before deploying to a new domain, then run `npm run build`.

---

## Deploying to Vercel (Free)

`vercel.json` is pre-configured (`buildCommand: "node scripts/build.mjs"`, `outputDirectory: "dist"`):

1. Push this repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import the repository — Vercel automatically detects `vercel.json`.
4. Click **Deploy**.

Alternatively, deploy directly from the CLI:
```bash
npm i -g vercel
vercel --prod
```
