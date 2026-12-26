# Modular Portal Architecture — Inside Nepal

## Overview
**Inside Nepal** (`https://blog.nabin-tiwari.com.np/`) is a zero-build, JavaTpoint-inspired static knowledge portal organized into decoupled data registries (`content/data/`), modular UI scripts (`assets/js/`), bilingual i18n (`assets/js/i18n.js`), GDPR/ePrivacy consent management (`assets/js/consent.js`), and canonical SEO/AEO/GEO pages (`content/docs/`, `content/blogs/`, `content/culture/`).

## Directory Layout
- `index.html` — Portal Home (`data-page="home"`), `@graph` JSON-LD (`Organization`, `WebSite`, `FAQPage`)
- `section.html` — Unified section hub (`?cat=guides|docs|news|culture|research|blogs|achievements`)
- `blog.html` — Dynamic article reader (`?id=<slug>` or `#<slug>`)
- `categories.html` — Complete filterable directory (`data-page="directory"`)
- `terms.html` & `privacy.html` — Legal terms and privacy/cookie policy pages
- `assets/css/portal.css` — Consolidated stylesheet (fixed `96px` header, `overflow-y: scroll; scrollbar-gutter: stable`, 3-column grid, scrollspy TOC, cookie banner/modal)
- `assets/js/config.js` — `SITE_CONFIG` and `CONTENT_TYPES` definitions
- `assets/js/i18n.js` — `PortalI18n` (`EN | नेपाली` dictionary & DOM translation)
- `assets/js/registry.js` — `PortalRegistry` with automatic `others` fallback tag
- `assets/js/renderer.js` — XSS-safe `PortalUI` card, section, and resettable empty-state builders
- `assets/js/consent.js` — `PortalConsent` banner & accessible modal (`insideNepalCookieConsent`)
- `assets/js/portal.js` — Header (`EN | नेपाली` toggle + search `/`), live-count sidebar, scrollspy TOC, prev/next, global legal footer, and PJAX zero-reload router
- `assets/js/reader.js` — `PortalReader` dynamic content loader + `Article`/`BreadcrumbList` JSON-LD
- `content/data/*.js` — Per-type registries (`guides.js`, `docs.js`, `news.js`, `culture.js`, `research.js`, `blogs.js`, `achievements.js`)
- `content/docs/*.html`, `content/blogs/*.html`, `content/culture/*.html` — Canonical static pages
- `content/news/`, `content/achievements/` — Folder placeholders for future expansion
- `.agents/` — Generic AI skills (`skills/`), agent definitions (`agents/`), and roadmaps/checklists (`plans/`)
- `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` — Search engine and AI citation endpoints

## Key Design Decisions
- **Plain Global Namespaces over ES Modules:** Loaded synchronously via ordered `<script>` tags so the portal runs identically on `file://` (local inspection) and `https://` (GitHub Pages) without bundler or CORS failures.
- **Fixed Header + `overflow-x: clip`:** Avoids `overflow-x: hidden` on `body` so `.portal-sidebar` and `.portal-toc` remain reliably sticky right below `#portal-header` (`96px`).
- **Uniform Scaling:** `html { overflow-y: scroll; scrollbar-gutter: stable; font-size: 16px !important; }` and shared `portal-shell has-toc` grid prevent width/font jumps between short and long pages.
- **Equal-Prominence Consent:** First-layer cookie banner gives identical visual weight to `Accept Necessary Only` and `Accept All`, keeping optional storage off until explicit consent.
