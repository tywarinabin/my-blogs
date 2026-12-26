# Adding Content to Inside Nepal

This guide explains how to add a new **Help Guide**, **Technical Doc**, **Tech News**, **Cultural Reference**, **Research Playbook**, **Blog**, or **Achievement** to **Inside Nepal** (`blog.nabin-tiwari.com.np`).

Because the architecture is loosely coupled, adding a new item only requires editing the matching registry under `content/data/` (and optionally adding a static HTML page under `content/<type>/` for maximum AEO/GEO/SEO indexing).

---

## 1. Register the Entry in `content/data/<type>.js`

Choose the matching data module:
- `content/data/guides.js` (`category: 'guides'`)
- `content/data/docs.js` (`category: 'docs'`)
- `content/data/news.js` (`category: 'news'`)
- `content/data/culture.js` (`category: 'culture'`)
- `content/data/research.js` (`category: 'research'`)
- `content/data/blogs.js` (`category: 'blogs'`)
- `content/data/achievements.js` (`category: 'achievements'`)

**Example (Dynamic Reader Mode via `blog.html?id=...`):**
```javascript
PortalRegistry.register([
  {
    id: 'my-new-update',
    title: 'Clear Title Here',
    excerpt: 'Concise 1-2 sentence summary for cards, search, and meta description.',
    category: 'news',
    docType: 'Tech News',
    region: 'Nepal / Global',
    lastVerified: 'Dec 2026',
    date: 'Dec 26, 2026',
    readTime: '4 min read',
    // Optional: if omitted or empty [], PortalRegistry automatically assigns ['others']
    tags: ['dns', 'cloud'],
    url: 'blog.html?id=my-new-update',
    content: `
      <p>Introduction paragraph.</p>
      <h2>First Section</h2>
      <p>Details appear in the center column and populate the right-hand TOC automatically.</p>
    `
  }
]);
```

> **Automatic `others` Tag Rule:** If you omit `tags` or pass `tags: []` (common for general news), `PortalRegistry` automatically sets `tags: ['others']`.

---

## 2. (Recommended for SEO & AI Citations) Create a Standalone Page

For evergreen guides, sports blogs, cultural references, or technical documentation:
1. Copy an existing canonical page (e.g., `content/docs/com-np-domain.html` or `content/blogs/nepal-cricket-icc-guide.html`).
2. Keep `<body data-base="../.." data-section="<category>" data-item-id="<your-id>" data-page="doc">`.
3. Update `<title>`, `<meta name="description">`, `<link rel="canonical">`, OpenGraph/Twitter tags, and the `@graph` JSON-LD (`BreadcrumbList`, `Article`/`TechArticle`/`HowTo`, and `FAQPage`).
4. Set `url: 'content/<folder>/<your-slug>.html'` in `content/data/<type>.js`.
5. If adding a new subfolder under `content/`, make sure `isSoftNavigable()` in `assets/js/portal.js` includes it if PJAX soft routing is desired.
6. Add the canonical URL to `sitemap.xml`, `llms.txt`, and `llms-full.txt`.

---

## 3. Optional Nepali Translation (`assets/js/i18n.js`)

Add an entry in `ITEM_NP` inside `assets/js/i18n.js` keyed by your item `id`, plus `data-lang-en` / `data-lang-np` attributes on your HTML `<h1>` and subtitle so the top-navbar **`EN | नेपाली`** toggle translates your entry cleanly.
