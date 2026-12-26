---
name: inside-nepal-seo-audit
description: >
  Automated AEO, GEO, SEO, layout-invariant, and compliance auditor for Inside Nepal
  (blog.nabin-tiwari.com.np). Use after editing HTML/JS/CSS or adding new content
  to verify schema graphs, sitemaps, llms.txt sync, sticky layout rules, and GDPR consent.
---

# Inside Nepal AEO / GEO / SEO & Portal Auditor

Run these checks whenever auditing or shipping changes on **Inside Nepal**:

## 1. AEO, GEO & Technical SEO Checks
- Every canonical page has unique `<title>`, `<meta name="description">`, `robots`, `geo.region="NP"`, `<link rel="canonical">`, OpenGraph, and Twitter tags.
- Every guide/blog/culture page includes `@graph` JSON-LD with `BreadcrumbList`, `Article`/`TechArticle`/`HowTo`, `FAQPage`, `spatialCoverage: Nepal`, and official `citation` links.
- Every canonical HTML page is listed in `sitemap.xml` (with `<lastmod>`), `llms.txt`, and `llms-full.txt`.
- Every page in `content/data/*.js` resolves cleanly and untagged entries default to `tags: ['others']`.

## 2. UI, Accessibility & Consent Invariants
- `assets/css/portal.css` maintains `html { overflow-y: scroll; scrollbar-gutter: stable; font-size: 16px !important; }`, `body { overflow-x: clip; }`, and `--portal-header-h: 96px`.
- Every portal page uses `<div class="portal-shell has-toc">`, `py-6` `<main>`, and `text-2xl sm:text-3xl` `<h1>`.
- Top navbar holds the `EN | नेपाली` language toggle (`assets/js/i18n.js`).
- Sidebar displays live filtered counts (`#sidebarTotalCount` and per-category counts) and clears active states cleanly on transitions.
- Right-hand TOC scrollspy highlights active `<h2>`/`<h3>` on scroll.
- `assets/js/consent.js` loads on every portal page with equal-prominence `Accept Necessary Only` and `Accept All` buttons, plus footer `Terms & Conditions`, `Privacy & Cookies`, and `Cookie Settings`.

## 3. Automated Validation Command
Run a Node verification script across all `content/data/*.js`, `assets/js/*.js`, and HTML files to verify:
1. JS syntax validity.
2. All `PortalRegistry` item URLs exist on disk.
3. All JSON-LD blocks parse cleanly without syntax errors.
4. Zero broken relative `src`/`href` paths.
