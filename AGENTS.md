# AGENTS.md

Custom subagent definitions and engineering conventions for the **Inside Nepal** (`blog.nabin-tiwari.com.np`) portal project.

## Overview

Zero-build static knowledge portal using vanilla JS + Tailwind CSS (CDN) + `assets/css/portal.css`.
All agents follow these constraints:
- No npm dependencies or bundlers (must work directly in browser and GitHub Pages)
- Direct file editing (`read_file` / `edit_file` / `write_file`)
- Preserve uniform 3-column layout, fixed `96px` header, top-navbar `EN | नेपाली` toggle, dynamic sidebar counts, scrollspy TOC, PJAX routing, and GDPR cookie consent compliance

---

## code-documenter

**Purpose:** Generate feature docs for new components/modules.

**When triggered:**
- After implementing new feature (guide, blog, doc, module, or schema)
- User explicitly requests documentation
- Adding new content type or routing logic

**Deliverable:** Create/update `docs/<feature-name>.md` covering:
- Overview, file map, design decisions, usage examples, and external dependencies.

---

## code-reviewer

**Purpose:** Review code quality, security, and UI invariants after implementation.

**Focus areas:**
1. **Security:** Use `PortalUI.escapeHTML()` and safe URL resolution; never inject unescaped user/data strings into `innerHTML`; preserve `PortalConsent` gating.
2. **Architecture:** Keep config in `assets/js/config.js`, data in `content/data/*.js`, i18n in `assets/js/i18n.js`, rendering in `assets/js/renderer.js`, and shell/routing in `assets/js/portal.js`.
3. **Layout & UX Consistency:**
   - Verify `html { overflow-y: scroll; scrollbar-gutter: stable; font-size: 16px !important; }` and `body { overflow-x: clip; }`.
   - Verify `#portal-header` remains `position: fixed` (`96px`) and sidebars stay sticky at `top: 96px`.
   - Verify active states clear cleanly and empty states render with reset controls.
4. **AEO / GEO / SEO:** Confirm valid JSON-LD (`@graph`), canonical URLs, `geo.region="NP"`, and updates to `sitemap.xml`, `llms.txt`, and `llms-full.txt`.
5. **Accessibility & Mobile:** Keyboard `/` search, `Tab` modal focus trap, `Escape` close, ARIA attributes, and horizontal overflow protection on tables/code blocks.

---

## Related Files, Skills & Agents
All AI skills, generic agent roles, and expansion plans live under the tool-agnostic `.agents/` directory:

- **Skills (`.agents/skills/`):**
  - `inside-nepal-content/SKILL.md` (+ `templates/canonical-page.html`) — Automated AEO/GEO/SEO content creation & registry wiring
  - `inside-nepal-seo-audit/SKILL.md` — Automated AEO/GEO/SEO & schema audit
  - `inside-nepal-i18n/SKILL.md` — Bilingual `EN | नेपाली` localization workflow
  - `inside-nepal-ui-layout/SKILL.md` — 3-column layout, fixed header, scrollspy, dynamic counts, and PJAX invariants
  - `inside-nepal-privacy-legal/SKILL.md` — GDPR cookie consent, `terms.html`, `privacy.html`, and XSS safety
- **Agents (`.agents/agents/`):**
  - `nepal-content-publisher.md` — Content research, authoring, registration, and indexing
  - `aeo-seo-auditor.md` — JSON-LD `@graph`, `sitemap.xml`, `llms.txt`, and citation auditor
  - `frontend-ui-maintainer.md` — CSS, JS shell, scaling, and PJAX maintainer
  - `bilingual-i18n-specialist.md` — English / नेपाली translation specialist
  - `privacy-compliance-reviewer.md` — Cookie consent, legal pages, and XSS reviewer
- **Plans (`.agents/plans/`):**
  - `portal-expansion-roadmap.md` & `aeo-geo-seo-checklist.md`
- **Core Project Docs:**
  - `CLAUDE.md`, `README.md`, `Agent.md`, `docs/portal-architecture.md`, `.agents/README.md`
