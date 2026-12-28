---
name: inside-nepal-content
description: >
  Automated content creation workflow for Inside Nepal (blog.nabin-tiwari.com.np).
  Use whenever adding a new blog, technical doc, Nepal registration/help guide,
  tech news update, cultural/religious reference, sports/cricket post, research
  playbook, or achievement. Enforces AEO, GEO, SEO, bilingual EN/नेपाली metadata,
  modular content/data/*.js registration, and the 3-column JavaTpoint-style layout.
---

# Inside Nepal Content Publisher Skill

Follow this workflow whenever adding content to **Inside Nepal** (`https://blog.nabin-tiwari.com.np/`) so every page matches the portal's UI, AEO/GEO/SEO, and citation standards automatically.

## 1. Choose Placement & Content Type
Select one category in `assets/js/config.js` (`CONTENT_TYPES`) and its registry in `content/data/`:
- `guides` -> `content/data/guides.js` (Nepal domains, OCR company setup, exams, civic services, payments)
- `docs` -> `content/data/docs.js` (technical docs, ISP/DNS/gateway troubleshooting, architecture)
- `news` -> `content/data/news.js` (non-political tech updates; omitted `tags` automatically fall back to `['others']`)
- `culture` -> `content/data/culture.js` (Nepali calendar, Panchang, festivals, rituals, heritage)
- `research` -> `content/data/research.js` (remote playbooks, cloud networking, case studies)
- `blogs` -> `content/data/blogs.js` (sports/cricket, UI engineering, travel, food, lifestyle)
- `achievements` -> `content/data/achievements.js` (milestones, releases, certifications)

Use a standalone HTML page under `content/<type>/<slug>.html` for evergreen guides/blogs/culture (recommended for Google & AI citations), or inline `content` inside `content/data/*.js` for quick entries rendered by `blog.html?id=<slug>`.

## 2. Authoring Rules (AEO, GEO & SEO)
For every canonical page under `content/<folder>/<slug>.html` (start from `templates/canonical-page.html` in this skill folder):
1. **Verify Facts & Citations:** Search/verify official agencies (`register.com.np`, `ocr.gov.np`, `ird.gov.np`, `nrb.org.np`, `neb.gov.np`, `psc.gov.np`, `nepalpassport.gov.np`, `donidcr.gov.np`, `dotm.gov.np`, `icc-cricket.com`, `bcci.tv`, `iplt20.com`) and link them in an **Official Sources & Citations** `<h2>` section. Never fabricate live stats or legal fees.
2. **AEO Quick-Answer Callout:** Place a concise 40–60 word `<div class="doc-callout"><strong>Quick Answer:</strong> ...</div>` right at the top of `<article class="doc-prose">` so answer engines can extract direct answers.
3. **Structured Formatting:** Use semantic `<h2>` and `<h3>` headings (auto-indexed by right-hand TOC scrollspy), scannable `<table>` matrices, and `<pre><code>` blocks.
4. **GEO & SEO Meta Tags:**
   - `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">`
   - `<meta name="geo.region" content="NP">` and `<meta name="geo.placename" content="Kathmandu, Nepal">`
   - `<link rel="canonical" href="https://blog.nabin-tiwari.com.np/content/<folder>/<slug>.html">`
   - `og:site_name` (`Inside Nepal`), `og:title`, `og:description`, `og:type` (`article`), `og:url`, and `twitter:card` (`summary_large_image`).
5. **JSON-LD `@graph`:** Include `BreadcrumbList` + `TechArticle` / `HowTo` / `Article` (with `inLanguage: "en"`, `spatialCoverage: { "@type": "Country", "name": "Nepal" }`, `publisher: { "@id": "https://blog.nabin-tiwari.com.np/#organization" }`, `citation: [...]`) + `FAQPage` (2–3 common questions).
6. **Layout & Bilingual Support:**
   - Keep `<body class="bg-white text-slate-900 min-h-screen" data-base="../.." data-section="<category>" data-item-id="<id>" data-page="doc">`.
   - Keep `<div class="portal-shell has-toc">`, `py-6` `<main>`, and `text-2xl sm:text-3xl` `<h1>`.
   - Add `data-lang-en="..."` and `data-lang-np="..."` on `<h1>` and subtitle.
   - Include `<footer id="portal-footer"></footer>` (populated automatically by `portal.js` with Terms, Privacy, and Cookie Settings).

## 3. Wire Registry, Index/TOC Visibility, i18n, PJAX & Sitemaps
1. Register the item in `content/data/<type>.js` via `PortalRegistry.register([...])` so it appears automatically in the left sidebar (`#portal-sidebar`), category hub (`section.html?cat=<type>`), and directory (`categories.html`).
2. **Home Index & Featured Visibility:** If the new page is marked `featured: true`, verify `PortalRegistry.getFeatured(<limit>)` in `assets/js/portal.js` is high enough so it is **not** truncated off `#featured-items` on `index.html`. For flagship guides or special reports, also add a link under **Quick Nepal Links** in the right-hand TOC `<aside class="portal-toc">` on `index.html`.
3. **Page TOC Scrollspy:** Confirm every standalone page includes `<ul id="portal-toc-list"></ul>` inside `<aside class="portal-toc">` and uses semantic `<h2>`/`<h3>` headings inside `<article class="doc-prose">` so the right-hand TOC auto-populates with scrollspy.
4. Add Nepali `title` and `excerpt` translations in `ITEM_NP` inside `assets/js/i18n.js`.
5. Confirm the subfolder (`docs|blogs|culture|news|achievements`) is matched in `isSoftNavigable()` in `assets/js/portal.js`.
6. Add the canonical URL with `<lastmod>` to `sitemap.xml`, and add a summary entry to `llms.txt` and `llms-full.txt`.

## 4. Verify Before Finishing
Run a Node check verifying:
- `assets/js/*.js` and `content/data/*.js` parse and register cleanly (`PortalRegistry.getById('<id>')` exists).
- If `featured: true`, `PortalRegistry.getFeatured(<limit>)` on `index.html` includes the new item (no silent cap truncation).
- Untagged items normalize to `tags: ['others']`.
- All JSON-LD `@graph` blocks parse via `JSON.parse`.
- Every local `src` and `href` resolves on disk.
