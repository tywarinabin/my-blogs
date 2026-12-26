# Inside Nepal — AEO, GEO & SEO Release Checklist

Run before shipping any new page or portal update:

## Answer Engine Optimization (AEO)
- [ ] Top `<div class="doc-callout"><strong>Quick Answer:</strong> ...</div>` (40–60 words) present.
- [ ] `FAQPage` JSON-LD with concise, factual Q&As included inside `<script type="application/ld+json">`.
- [ ] Structured `<h2>` / `<h3>` headings and comparison `<table>` blocks for direct extraction.
- [ ] Key summary added to `llms.txt` and `llms-full.txt`.

## Geographical & Generative Engine Optimization (GEO)
- [ ] `<meta name="geo.region" content="NP">` and `<meta name="geo.placename" content="Kathmandu, Nepal">` present.
- [ ] `spatialCoverage: { "@type": "Country", "name": "Nepal" }` and `inLanguage: "en"` in schema.
- [ ] Official agency/primary source URLs cited in both body (`Official Sources & Citations`) and JSON-LD `citation`.
- [ ] Nepali (`नेपाली`) title/excerpt added in `assets/js/i18n.js` (`ITEM_NP`) + `data-lang-en`/`data-lang-np` on page header.

## Technical SEO & Portal Integrity
- [ ] Unique `<title>`, `<meta name="description">`, `robots`, `<link rel="canonical">`, `og:*`, and `twitter:*` tags.
- [ ] `BreadcrumbList` + `TechArticle`/`HowTo`/`Article` inside `@graph` JSON-LD.
- [ ] Canonical URL with `<lastmod>` added to `sitemap.xml`.
- [ ] Registered in `content/data/<type>.js` and verified via Node check (`JSON.parse`, local links, JS syntax).
