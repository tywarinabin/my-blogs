# Inside Nepal — Tech, Culture & Knowledge Portal

A zero-build, JavaTpoint-inspired static knowledge portal hosted on GitHub Pages at **`https://blog.nabin-tiwari.com.np/`**, built for Nepali developers, founders, students, and international readers.

---

## Key Features & Architecture

- **Zero-Build Stack:** Vanilla HTML5, JavaScript, Tailwind CSS (Play CDN), Font Awesome 6.4, and `DM Sans` / `JetBrains Mono` typography. Runs directly in browsers or via GitHub Pages with zero `npm` or build tools.
- **Unified 3-Column Documentation Shell:**
  - **Fixed `96px` Top Navbar (`#portal-header`):** Brand mark (`IN` — Inside Nepal), global search (`/`), top-right **`EN | नेपाली`** language toggle (`PortalI18n`), `Help Hub` CTA, and light-surface topic strip.
  - **Sticky Left Sidebar (`Portal Index`):** Expandable section tree with live search filtering and **dynamic match counts** (`#sidebarTotalCount` + per-category counters).
  - **Center Content Area:** Uniform `272px | minmax(0, 1fr) | 240px` layout across all portal pages (`overflow-y: scroll; scrollbar-gutter: stable; font-size: 16px !important`) with consistent 2-column cards, empty states, and active-state cleanup.
  - **Sticky Right TOC Rail (`On This Page`):** Auto-generated from `h2`/`h3` headings with scroll-position **scrollspy** and quick Nepal links.
- **Zero-Reload PJAX Navigation:** Soft router in `assets/js/portal.js` swaps `<main>`, TOC, OpenGraph/canonical meta, and JSON-LD without full-page reloads over HTTP/HTTPS (with automatic fallback on `file://`).
- **Modular Content & Auto-Tagging:** Data modules under `content/data/*.js` register entries via `PortalRegistry.register(...)`. Any item with missing or empty `tags` automatically defaults to `['others']`.
- **AEO, GEO & SEO Ready:** `@graph` JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `HowTo`, `TechArticle`, `Article`, `FAQPage`), `geo.region="NP"`, `hreflang`, `robots.txt`, `sitemap.xml`, `llms.txt`, and `llms-full.txt`.
- **Privacy & Legal Compliance:** GDPR/ePrivacy-compliant cookie consent banner & preferences modal (`assets/js/consent.js`) with equal-prominence **Accept Necessary Only** and **Accept All** buttons, plus `terms.html`, `privacy.html`, and footer `Cookie Settings`.

---

## Project Structure

```text
my-blogs/
├── index.html                  # Portal Home (Overview, Featured, Sections, FAQ, Support Form)
├── section.html                # Unified Section Hub (?cat=guides|docs|news|culture|research|blogs|achievements)
├── blog.html                   # Dynamic Article Reader (?id=<slug> or #<slug>)
├── categories.html             # Complete Searchable & Tag-Filterable Directory
├── terms.html                  # Terms & Conditions
├── privacy.html                # Privacy & Cookie Policy
│
├── assets/
│   ├── css/portal.css          # Single consolidated stylesheet (3-col grid, scrollspy, consent UI)
│   └── js/
│       ├── config.js           # SITE_CONFIG & CONTENT_TYPES section definitions
│       ├── i18n.js             # English / नेपाली (EN / NP) dictionary & DOM translator
│       ├── registry.js         # PortalRegistry + tag normalization (default 'others') + search
│       ├── renderer.js         # XSS-safe PortalUI card, section, and empty-state rendering
│       ├── consent.js          # Cookie consent banner & accessible preferences modal
│       ├── portal.js           # Shell, live sidebar counts, scrollspy, PJAX router, controllers
│       └── reader.js           # Dynamic reader + Article/BreadcrumbList JSON-LD
│
├── content/
│   ├── data/                   # Modular per-type JS registries
│   │   ├── guides.js
│   │   ├── docs.js
│   │   ├── news.js
│   │   ├── culture.js
│   │   ├── research.js
│   │   ├── blogs.js
│   │   └── achievements.js
│   ├── docs/                   # Canonical Nepal guides & tech/exam/civic docs
│   ├── blogs/                  # Canonical sports/cricket & blog pages
│   ├── culture/                # Canonical calendar/Panchang & cultural pages
│   ├── news/                   # Reserved folder for standalone news pages
│   └── achievements/           # Reserved folder for standalone achievement pages
│
├── research/                   # Standalone engineering decks (vpc, agi, marketnepal, ddc-outlet)
├── travel/                     # Standalone travel/temples guide (uses scripts/i18n.js)
├── scripts/i18n.js             # Standalone translator retained for travel/temples.html
├── docs/portal-architecture.md # Detailed modular architecture notes
├── .agents/                    # Generic AI skills (5), agent roles (5), and plans/checklists
├── CNAME                       # Custom domain: blog.nabin-tiwari.com.np
├── robots.txt                  # Search & AI crawler directives
├── sitemap.xml                 # Canonical sitemap with lastmod dates
├── llms.txt                    # AI/LLM portal index
└── llms-full.txt               # Condensed factual digest for LLM citations
```

---

## Adding New Content

1. Open the matching module in `content/data/` (for example, `content/data/news.js`, `content/data/blogs.js`, or `content/data/achievements.js`).
2. Add an entry inside `PortalRegistry.register([...])` with `id`, `title`, `excerpt`, `category`, and optional `tags` (omitted tags default to `['others']`).
3. Provide inline `content` (renders on `blog.html?id=<id>`) or create a static page under `content/<type>/<slug>.html` using an existing guide as template, and add its URL to `sitemap.xml`, `llms.txt`, and `llms-full.txt`.
4. Add optional Nepali (`ne`) title/excerpt translations in `assets/js/i18n.js`.

---

## Deployment

Hosted via GitHub Pages on the `master` branch using `CNAME` (`blog.nabin-tiwari.com.np`). Push to `master` to publish static updates.
