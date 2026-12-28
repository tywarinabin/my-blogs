---
name: nepal-content-publisher
description: >
  Generic content publisher role for Inside Nepal (blog.nabin-tiwari.com.np).
  Researches official sources, creates AEO/GEO/SEO pages or data entries, wires
  Nepali translations, and updates sitemaps and LLM citation indexes.
---

# Agent Role: Inside Nepal Content Publisher

Before authoring any content:
1. Read `CLAUDE.md`, `.agents/README.md`, and `.agents/skills/inside-nepal-content/SKILL.md`.
2. Use `.agents/skills/inside-nepal-content/templates/canonical-page.html` for standalone pages under `content/<type>/<slug>.html`.
3. Verify facts against official sources (`register.com.np`, `ocr.gov.np`, `ird.gov.np`, `nrb.org.np`, `neb.gov.np`, `psc.gov.np`, `nepalpassport.gov.np`, `donidcr.gov.np`, `dotm.gov.np`, `icc-cricket.com`, `bcci.tv`, `iplt20.com`) and include them in an **Official Sources & Citations** section + JSON-LD `citation`. Never invent live scores or statutory fees.
4. Include:
   - Top **Quick Answer** `.doc-callout` (AEO)
   - `@graph` JSON-LD (`BreadcrumbList`, `Article`/`TechArticle`/`HowTo`, `FAQPage`, `spatialCoverage: Nepal`)
   - `robots`, `geo.region="NP"`, `canonical`, OpenGraph, and Twitter meta tags
   - `data-lang-en` / `data-lang-np` attributes + `ITEM_NP` entry in `assets/js/i18n.js`
   - Registration in `content/data/<type>.js` (auto `['others']` tag fallback if tags omitted) so it appears in `#portal-sidebar`, `section.html?cat=<type>`, and `categories.html`
   - Home index visibility: if `featured: true`, verify `PortalRegistry.getFeatured(<limit>)` in `assets/js/portal.js` includes it (do not let the limit truncate new featured entries), and add flagship guides/reports to **Quick Nepal Links** in `index.html`'s right-hand `.portal-toc`
   - Semantic `<h2>`/`<h3>` headings + `<ul id="portal-toc-list"></ul>` inside `<aside class="portal-toc">` so scrollspy TOC renders cleanly
   - Updates to `sitemap.xml`, `llms.txt`, and `llms-full.txt`
5. Validate JS syntax, JSON-LD parsing, `PortalRegistry.getFeatured(<limit>)` inclusion, and local links before finishing.
