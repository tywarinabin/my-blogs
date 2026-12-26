---
name: inside-nepal-ui-layout
description: >
  UI, CSS, and interactive behavior rules for Inside Nepal's JavaTpoint-inspired
  3-column documentation shell. Use before modifying assets/css/portal.css,
  assets/js/portal.js, assets/js/renderer.js, or HTML page templates.
---

# Inside Nepal UI & Layout Invariant Skill

Preserve exact visual consistency, zero detachment, and zero layout shifts across all pages:

## 1. Viewport, Scaling & Scroll Invariants (`assets/css/portal.css`)
- `html { overflow-y: scroll; scrollbar-gutter: stable; font-size: 16px !important; scroll-padding-top: calc(var(--portal-header-h) + 16px); }`
- `html, body { font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important; }`
- `body { overflow-x: clip; }` — **never** use `overflow-x: hidden`, which breaks `position: sticky` on sidebars.
- `#portal-header` is `position: fixed; top: 0; left: 0; right: 0; height: 96px; z-index: 40;`.
- `.portal-shell` is uniformly `<div class="portal-shell has-toc">` (`272px minmax(0, 1fr) 240px` at `xl:`), `margin: 96px auto 0`.
- `.doc-prose pre` (`max-width: 100%; overflow-x: auto`) and `.doc-prose table` (`display: block; overflow-x: auto`) prevent horizontal zoom-out.

## 2. Page & Card Uniformity
- Every portal page (`index.html`, `section.html`, `categories.html`, `blog.html`, `terms.html`, `privacy.html`, `content/**`) uses `py-6` `<main>` padding, `text-2xl sm:text-3xl` `<h1>`, and `grid sm:grid-cols-2 gap-4` card grids.
- Load both `DM Sans` and `JetBrains Mono` Google Fonts on every template.

## 3. Interactive State & Routing Rules (`assets/js/portal.js`, `renderer.js`)
- **Dynamic Sidebar Counts:** `#sidebarTotalCount` and per-category `(N)` counts must reflect live filtered matches from `#sidebarFilterInput`, never static totals.
- **Right TOC Scrollspy:** `setupTocScrollSpy()` highlights `.toc-link.active` on scroll; always remove stale `tocScrollHandler` in `renderTOC()`.
- **Clean State Reset:** Call `clearActiveStates()` on sidebar links, topic tabs, and TOC links during transitions; render resettable empty states (`showReset: true`, `onReset`) when filters return 0 items.
- **Zero-Reload PJAX:** `isSoftNavigable()` handles internal pages over HTTP/HTTPS and falls back cleanly on `file://`.
