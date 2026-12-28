# CLAUDE.md

This file provides authoritative project context and engineering rules for AI assistants working in **Inside Nepal** (`blog.nabin-tiwari.com.np`).

---

## Project Overview

- **Brand:** `Inside Nepal` (monogram `IN`)
- **Domain:** `https://blog.nabin-tiwari.com.np/` (via `CNAME`, deployed on GitHub Pages from `master`)
- **Purpose:** Global, zero-build static knowledge portal serving Nepali engineers, founders, students, and international audiences across Nepal registration guides (`.com.np`, OCR IT company, payments), technical troubleshooting, tech news, culture/Panchang/rituals, cricket/sports, exams/civic services, research playbooks, blogs, and achievements.
- **Stack:** Vanilla HTML5, ES6+ JavaScript (no bundler, no `npm`, must work on both `https://` and `file://`), Tailwind CSS via Play CDN, Font Awesome 6.4, `DM Sans` + `JetBrains Mono`.

---

## Architecture & File Map

### Root Entrypoints
- `index.html` — Portal Home (`data-page="home"`), includes `@graph` JSON-LD (`Organization`, `WebSite`, `FAQPage`).
- `section.html` — Single unified category hub (`?cat=<id>`, `data-page="section"`), injects dynamic `CollectionPage` + `BreadcrumbList` JSON-LD.
- `blog.html` — Single dynamic reader (`?id=<slug>` or `#<slug>`, `data-page="reader"`), injects dynamic `Article` + `BreadcrumbList` JSON-LD.
- `categories.html` — Full keyword/category/tag directory (`data-page="directory"`).
- `terms.html` & `privacy.html` — Legal & GDPR/ePrivacy cookie policy pages (`data-page="legal"`).

### Modular Assets (`assets/`)
- `assets/css/portal.css` — Consolidated stylesheet. **Critical layout invariants:**
  - `--portal-header-h: 96px` (`#portal-header` is `position: fixed; top: 0; left: 0; right: 0; height: 96px; z-index: 40`).
  - `html { overflow-y: scroll; scrollbar-gutter: stable; font-size: 16px !important; scroll-padding-top: calc(var(--portal-header-h) + 16px); }`.
  - `html, body { font-family: 'DM Sans', ... !important; }`, `body { overflow-x: clip; }` (NEVER `overflow-x: hidden`, which breaks `position: sticky` on sidebars).
  - `.portal-shell` is uniformly 3-column at `xl:` (`272px minmax(0, 1fr) 240px`) across every portal page so font scale and container width never shift between pages.
  - `.doc-prose pre` (`max-width: 100%; overflow-x: auto`) and `.doc-prose table` (`display: block; overflow-x: auto`) prevent horizontal zoom-out on narrow viewports.
- `assets/js/config.js` — `SITE_CONFIG` and `CONTENT_TYPES` (`guides`, `docs`, `news`, `culture`, `research`, `blogs`, `achievements`).
- `assets/js/i18n.js` — `PortalI18n` (`en` / `np`, persisted in `localStorage.getItem('siteLang')`).
- `assets/js/registry.js` — `PortalRegistry` (`register`, `getAll`, `getById`, `getByCategory`, `getFeatured`, `search`, `getAllTags`). Normalizes empty/omitted `tags` to `['others']`.
- `assets/js/renderer.js` — XSS-safe `PortalUI` (`escapeHTML`, `resolveUrl`, `createCardHTML`, `renderItems` with `showReset`/`onReset` empty states, `renderSectionCards`).
- `assets/js/consent.js` — `PortalConsent` GDPR/ePrivacy cookie banner & preferences modal (`insideNepalCookieConsent` in `localStorage`). Equal-prominence `Accept Necessary Only` and `Accept All`; optional categories unchecked by default; `Tab` focus trap & `Escape` close; reopened via `[data-open-cookie-settings]` in footer.
- `assets/js/portal.js` — Renders `#portal-header` (including top-right `EN | नेपाली` toggle & `/` search), `#portal-sidebar` (live filter with **dynamic match counts** `#sidebarTotalCount` and per-group counts), right TOC with scroll-position **scrollspy** (`setupTocScrollSpy`), `#portal-prev-next`, `#portal-footer`, centralized page controllers (`mountHome`, `mountSection`, `mountDirectory`), and zero-reload PJAX soft router (`navigateSoft` + `popstate`).
- `assets/js/reader.js` — `PortalReader` for `blog.html`, including empty/not-found fallback and dynamic JSON-LD.

### Generic AI Configuration (`.agents/`)
- `.agents/README.md` — Hub overview and invariants for any AI assistant
- `.agents/skills/` — 5 reusable skills: `inside-nepal-content`, `inside-nepal-seo-audit`, `inside-nepal-i18n`, `inside-nepal-ui-layout`, `inside-nepal-privacy-legal`
- `.agents/agents/` — 5 generic agent roles: `nepal-content-publisher`, `aeo-seo-auditor`, `frontend-ui-maintainer`, `bilingual-i18n-specialist`, `privacy-compliance-reviewer`
- `.agents/plans/` — `portal-expansion-roadmap.md` and `aeo-geo-seo-checklist.md`

### Content & Discovery (`content/`, root SEO)
- `content/data/*.js` — Modular content registries (`guides.js`, `docs.js`, `news.js`, `culture.js`, `research.js`, `blogs.js`, `achievements.js`).
- `content/docs/*.html`, `content/blogs/*.html`, `content/culture/*.html` — Canonical static HTML pages using `data-base="../.."` and `@graph` JSON-LD (`BreadcrumbList`, `TechArticle`/`HowTo`/`Article`, `FAQPage`).
- `content/news/` & `content/achievements/` — Folder placeholders ready for standalone pages.
- `research/*.html` & `travel/temples.html` — Legacy standalone decks/pages preserved intact (`travel/temples.html` uses `scripts/i18n.js`).
- `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` — Search & AI citation endpoints.

---

## Development & Invariants for Future AI Sessions

1. **No Build Tools / `file://` Safe:** Never introduce ES module `import/export` across scripts or npm build steps; keep `<script>` tags ordered (`config.js` -> `i18n.js` -> `registry.js` -> `content/data/*.js` -> `renderer.js` -> `consent.js`/`portal.js`).
2. **Maintain Uniform UI Scaling:** All portal pages must use `<div class="portal-shell has-toc">`, `py-6`, `text-2xl sm:text-3xl` `<h1>`, and `grid sm:grid-cols-2 gap-4` for card grids.
3. **Preserve Top-Navbar `EN | नेपाली` Toggle:** Keep language toggle in top-most navbar (`buildHeaderHTML` in `portal.js`), NOT inside the sidebar.
4. **Preserve Dynamic Counts & State Cleanup:** Sidebar counts must reflect filtered matches dynamically; clear `.active` / `aria-current` and detach `tocScrollHandler` cleanly on transitions.
5. **Preserve Cookie Consent & Legal Links:** Never add non-essential tracking prior to `PortalConsent` approval; keep `terms.html`, `privacy.html`, and `Cookie Settings` in `renderFooter()`.
6. **Index, Category & TOC Visibility for New Pages:** Every new page must be registered in `content/data/*.js` (auto-populating `#portal-sidebar`, `section.html?cat=<id>`, and `categories.html`), include semantic `<h2>`/`<h3>` headings + `#portal-toc-list` for right-hand scrollspy TOC, and—when marked `featured: true`—be verified against the `PortalRegistry.getFeatured(<limit>)` cap in `assets/js/portal.js` (plus added to **Quick Nepal Links** in `index.html` if it is a flagship guide or special report).
7. **Verify Before Finishing:** Validate all JS syntax, JSON-LD `@graph` parsing, `PortalRegistry` item resolution (and `getFeatured` inclusion when featured), `['others']` tag fallback, and relative HTML links.
