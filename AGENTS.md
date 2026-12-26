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

## Related Files & Skills
- `CLAUDE.md` — Primary AI project context & invariants
- `README.md` — Human-readable project overview & file tree
- `Agent.md` — Step-by-step guide for adding blogs, docs, news, culture, or achievements
- `docs/portal-architecture.md` — Modular architecture specification
- `.agents/skills/inside-nepal-content/SKILL.md` — Automated AEO/GEO/SEO content publishing workflow & canonical HTML template
- `.agents/skills/inside-nepal-seo-audit/SKILL.md` — Automated AEO/GEO/SEO & layout-invariant audit workflow
- `.claude/agents/nepal-content-publisher.md` — Publisher subagent definition
- `.claude/agents/aeo-seo-auditor.md` — Auditor subagent definition
