# Client Maintenance Guide — SPS Labs Website

This guide explains how to update text, photos, team members, publications, awards, news, and contact details **without writing any code**.

All site content is stored in simple, human-readable files inside the **`content/`** folder, and uploaded photos live inside **`public/images/`**. You can edit them using either:
- **Option 1 (Easiest):** The visual Content Manager at **`/admin/`** (forms + image uploader).
- **Option 2:** Editing the JSON files inside `content/` directly.

Every time you save/publish changes to GitHub, **Vercel automatically rebuilds and updates the live website** within ~15 seconds. All totals (publication count, topic chart counts, team counts, alumni count, patent count, copyright year, and year filters) update **automatically**.

---

## Option 1: Visual Content Manager (`/admin/`)

1. Open **`https://your-domain/admin/`** in Chrome or Edge.
2. Sign in with GitHub *(one-time setup: your developer sets `repo: OWNER/REPO` in `admin/config.yml` and connects GitHub OAuth)*.
   - **Offline/local use:** You can also run `npm run preview` locally and click **Work with Local Repository** in Chrome/Edge to edit files on your computer with zero setup.
3. Choose a section from the left sidebar:
   - **Site Settings & Navigation** — lab name, email/phone, address, Google Scholar/ORCID links, citation metrics, homepage hero & pathway text, journal marquee.
   - **Profile (PI)** — biography, portraits, Education timeline, Career timeline, Honours & awards, Professional memberships, Patents, Books, Sponsored projects.
   - **People & Alumni** — group photo, PostDocs, PhD scholars, Project Associates, Alumni.
   - **Research Themes** — overview, licensing card, and all 5 theme pages.
   - **News & Press** — news announcements (each automatically creates its own page!) and press coverage links.
   - **Gallery & Covers** — journal covers and photo albums grouped by year.
   - **Join & Collaborators** — openings, collaboration areas, national/international/industry institutions.
   - **Publications (by Year)** — tiny per-year files (`2026`, `2025`, ..., `2005`).
4. Click **Save / Publish**.

---

## Common Tasks

### Add a New Publication
1. Open **Publications (by Year)** → pick the year (e.g. `2026`, or create `2027` if it's a new year).
2. Click **Add Papers**.
3. Fill in **Title**, **Authors**, **Journal / Venue**, **DOI URL** (`https://doi.org/...`), **Citations**, **Open Access**, and **Research Themes**.
4. Save. The homepage recent papers, total count, theme chart, yearly bar chart, search index, and BibTeX export update automatically.

### Add a Team Member or Move Someone to Alumni
1. Open **People & Alumni → Research Group Members**.
2. Upload their photo (square photos look best) and enter **Full Name** and **Role / Fellowship**.
3. To graduate a scholar, copy their details to **PhD Alumni**, update their new role/institution, and delete them from **PhD Scholars**.
4. Save. Every team count on Home and People updates automatically.

### Add Lab Gallery Photos
1. Open **Gallery & Covers → Photos & Journal Covers**.
2. Choose an existing year album (e.g. `2025`) or add a new album (e.g. `2026`).
3. Click **Add Photos**, upload the image from your computer, and add a short caption.
4. Save. Photos automatically appear in the gallery grid and full-screen lightbox.

### Post a News Announcement or Press Article
1. Open **News & Press → Announcements & Stories**.
2. Click **Add News Items**. Enter a URL slug using lowercase letters and hyphens (e.g. `2027-01-new-award`), date, category, title, summary, and paragraphs.
3. Save. Its dedicated page (`/news/2027-01-new-award/`), News listing, Home highlight card, and `sitemap.xml` are generated automatically.

### Update Google Scholar Metrics
1. Open **Site Settings & Navigation → Lab Info, Metrics & Footer**.
2. Under **Citation & Impact Metrics**, update **Total Citations**, **h-index**, **i10-index**, and **Last Updated Month/Year**.
3. Save. Metrics update everywhere (Home, Profile, Publications, and SEO metadata).

### Self-Host All External Images (Optional, One-Time)
Right now, older images continue loading seamlessly from their existing Wix / `launchport.in` URLs, while any **new** photo uploaded in `/admin/` saves directly to `public/images/`.

If you ever want to copy **all** old external images into `public/images/` so the site has zero external image dependency, ask your developer to run:
```bash
npm run download-images
npm run build
```

---

## Safety Check Before Publishing (Optional for Local Editors)

If you edit files manually in `content/` on your computer, run:
```bash
npm run validate
npm run build
```
If a quote is missing, a required field is blank, a slug is duplicated, or a local image path doesn't exist, the command prints a clear plain-English error telling you exactly which file and item to fix.
