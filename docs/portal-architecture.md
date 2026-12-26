# Modular Portal Architecture

## Overview
Inside Nepal (`blog.nabin-tiwari.com.np`) is a zero-build, JavaTpoint-inspired static knowledge portal organized into decoupled data registries (`content/data/`), modular UI scripts (`assets/js/`), and canonical documentation pages (`content/docs/`).

## Directory Layout
- `index.html` — Portal Home (`data-page="home"`)
- `section.html` — Unified category hub (`?cat=guides|docs|news|culture|research|blogs|achievements`)
- `blog.html` — Dynamic article reader (`?id=<slug>` or `#<slug>`)
- `categories.html` — Complete filterable directory (`data-page="directory"`)
- `assets/css/portal.css` — Single consolidated stylesheet
- `assets/js/config.js` — `SITE_CONFIG` and `CONTENT_TYPES` definitions
- `assets/js/registry.js` — `PortalRegistry` with automatic `others` fallback tag
- `assets/js/renderer.js` — XSS-safe card and section rendering (`PortalUI`)
- `assets/js/portal.js` — 3-column shell, sidebar tree, search (`/`), TOC, prev/next, and PJAX zero-reload router
- `assets/js/reader.js` — Dynamic article loader (`PortalReader`)
- `content/data/*.js` — Per-type content registries (`guides.js`, `docs.js`, `news.js`, `culture.js`, `research.js`, `blogs.js`, `achievements.js`)
- `content/docs/*.html` — Standalone SEO/AI-citable documentation pages
- `content/blogs/`, `content/news/`, `content/achievements/`, `content/culture/` — Dedicated content folders for future expansion
- `robots.txt`, `sitemap.xml`, `llms.txt` — Search engine and AI citation discovery files

## How to Add New Content
1. Open the target registry file in `content/data/` (for example, `content/data/news.js` or `content/data/achievements.js`).
2. Add an entry via `PortalRegistry.register([...])` with `id`, `title`, `excerpt`, `category`, and optional `tags`.
3. If `tags` is omitted or empty, `PortalRegistry` automatically assigns `tags: ['others']`.
4. Provide inline `content` (renders inside `blog.html?id=<id>`) or create a standalone page under `content/<type>/<slug>.html` and add its URL to `sitemap.xml` and `llms.txt`.
