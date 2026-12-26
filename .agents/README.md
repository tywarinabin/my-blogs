# Inside Nepal — Generic `.agents` Configuration Hub

Tool-agnostic AI configuration directory for **Inside Nepal** (`https://blog.nabin-tiwari.com.np/`). Any AI assistant or automated workflow should read this directory and `CLAUDE.md` before planning or editing.

## 1. Skills (`.agents/skills/`) — 5 Core Skills
1. `inside-nepal-content/SKILL.md` (+ `templates/canonical-page.html`) — End-to-end AEO/GEO/SEO content creation, `content/data/*.js` registration, and `sitemap.xml`/`llms.txt` updates.
2. `inside-nepal-seo-audit/SKILL.md` — AEO/GEO/SEO schema graph, sitemaps, `llms.txt`, and layout-invariant auditing.
3. `inside-nepal-i18n/SKILL.md` — English / नेपाली (`EN | नेपाली`) translations, `assets/js/i18n.js`, and top-navbar toggle integration.
4. `inside-nepal-ui-layout/SKILL.md` — JavaTpoint 3-column layout, fixed `96px` header, uniform scaling, scrollspy TOC, dynamic sidebar counts, and PJAX routing.
5. `inside-nepal-privacy-legal/SKILL.md` — Equal-prominence GDPR cookie consent (`assets/js/consent.js`), `terms.html`, `privacy.html`, and XSS/URL safety.

## 2. Agents (`.agents/agents/`) — 5 Generic Agent Roles
1. `nepal-content-publisher.md` — Researches official sources and publishes AEO/GEO/SEO guides, blogs, culture, news, or achievements.
2. `aeo-seo-auditor.md` — Audits JSON-LD `@graph`, `geo.region="NP"`, `llms.txt`, `sitemap.xml`, and citations.
3. `frontend-ui-maintainer.md` — Maintains `portal.css`, `portal.js`, `renderer.js`, and `reader.js` layout and routing invariants.
4. `bilingual-i18n-specialist.md` — Maintains `EN | नेपाली` parity across `i18n.js`, `consent.js`, and templates.
5. `privacy-compliance-reviewer.md` — Audits GDPR cookie consent, `terms.html`, `privacy.html`, and XSS safety.

## 3. Plans & Checklists (`.agents/plans/`)
- `portal-expansion-roadmap.md` — Architecture baseline and content expansion backlog.
- `aeo-geo-seo-checklist.md` — Release checklist for Answer Engine, Geographical, and Technical SEO.
