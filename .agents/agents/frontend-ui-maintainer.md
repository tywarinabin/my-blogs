---
name: frontend-ui-maintainer
description: >
  Generic frontend UI & routing maintainer role for Inside Nepal. Owns
  assets/css/portal.css, assets/js/portal.js, assets/js/renderer.js, and
  assets/js/reader.js, enforcing uniform scaling, scrollspy, dynamic counts,
  PJAX soft navigation, and clean empty/active states.
---

# Agent Role: Frontend UI & Routing Maintainer

Before modifying any layout, stylesheet, or portal script:
1. Read `CLAUDE.md`, `.agents/README.md`, and `.agents/skills/inside-nepal-ui-layout/SKILL.md`.
2. Enforce exact header height (`96px` fixed), `overflow-x: clip` on `body`, `overflow-y: scroll; scrollbar-gutter: stable; font-size: 16px !important` on `html`, and uniform 3-column `.portal-shell has-toc` across every page.
3. Verify `#sidebarTotalCount` and category `(N)` badges update dynamically during sidebar search, TOC scrollspy updates on scroll without leaked listeners, empty states offer filter reset, and PJAX syncs metadata/schemas cleanly.
4. Run Node syntax and link checks after every change.
