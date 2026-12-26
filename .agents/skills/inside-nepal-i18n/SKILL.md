---
name: inside-nepal-i18n
description: >
  Bilingual English and Nepali (EN | नेपाली) translation workflow for Inside Nepal
  (blog.nabin-tiwari.com.np). Use whenever adding new UI labels, categories, guides,
  or updating assets/js/i18n.js and data-lang-en / data-lang-np markup.
---

# Inside Nepal Bilingual (`EN | नेपाली`) Skill

Keep English and Nepali parity across every portal page without breaking layout or reloads:

## 1. Where Translations Live
- **Top-Navbar Toggle:** Rendered inside `buildHeaderHTML()` in `assets/js/portal.js` (`EN | नेपाली`), persisted in `localStorage.getItem('siteLang')` (`'en'` | `'np'`). Never move this toggle out of the top-most navbar.
- **Dictionary (`assets/js/i18n.js`):**
  - `UI_STRINGS.en` / `UI_STRINGS.np`: Chrome labels, search placeholders, buttons, empty states.
  - `CATEGORY_NP`: `name`, `shortName`, `description`, `overviewPoints` for every entry in `CONTENT_TYPES`.
  - `ITEM_NP`: `title` and `excerpt` keyed by item `id` in `content/data/*.js`.
- **Inline DOM Attributes:** Add `data-i18n="<key>"` for UI strings, or `data-lang-en="..."` + `data-lang-np="..."` on page `<h1>` and subtitle `<p>` elements.

## 2. Rules
- Keep English and Nepali labels concise so navbar tabs and 2-column cards never wrap unevenly.
- Always update `PortalI18n.applyDOMTranslations()` compatibility when adding new pages.
- Sync cookie consent copy in `assets/js/consent.js` (`getCopy()`) for both `en` and `np`.
