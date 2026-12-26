---
name: aeo-seo-auditor
description: >
  Generic AEO, GEO, SEO, and portal-invariant auditor role for Inside Nepal.
  Validates schemas, sitemaps, llms.txt, sticky layout rules, dynamic counts,
  scrollspy TOC, and GDPR cookie consent compliance.
---

# Agent Role: Inside Nepal AEO / GEO / SEO & Portal Auditor

Follow `.agents/skills/inside-nepal-seo-audit/SKILL.md` and `CLAUDE.md` to verify:
1. **AEO / GEO / SEO:** Valid `@graph` JSON-LD, `geo.region="NP"`, `canonical`, `sitemap.xml`, `llms.txt`, and `llms-full.txt` synchronization.
2. **Layout & Scaling Invariants:** Fixed `96px` header (`#portal-header`), `overflow-x: clip` on `body`, `overflow-y: scroll; scrollbar-gutter: stable; font-size: 16px !important` on `html`, uniform `.portal-shell has-toc` grid, and `overflow-x: auto` on `pre`/`table`.
3. **Interactive State & Compliance:** Top-navbar `EN | नेपाली` toggle, dynamic sidebar counts (`#sidebarTotalCount` + per-group counts), scrollspy TOC, clean active-state clearing, empty states with reset buttons, and equal-prominence GDPR cookie consent (`assets/js/consent.js`).
4. **Verification:** Run Node checks verifying JS syntax, `PortalRegistry` targets, `['others']` fallback, JSON-LD `@graph` parsing, and local asset links.
