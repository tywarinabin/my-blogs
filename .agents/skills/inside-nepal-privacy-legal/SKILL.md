---
name: inside-nepal-privacy-legal
description: >
  GDPR, ePrivacy, accessibility, and XSS-safety guidelines for Inside Nepal.
  Use when modifying assets/js/consent.js, terms.html, privacy.html, footer links,
  or any DOM rendering code that handles user or registry data.
---

# Inside Nepal Privacy, Consent & Security Skill

## 1. Cookie Consent & Legal Compliance (`assets/js/consent.js`)
- **Equal Prominence:** First-layer banner must show **Accept Necessary Only** and **Accept All** with equal visual weight, padding, font size, and contrast—no dark patterns.
- **Opt-In Defaults:** `Functional` and `Analytics` checkboxes must default to unchecked (`false`) until explicit user consent (`insideNepalCookieConsent` in `localStorage`). Never fire non-essential trackers before consent.
- **Revocability:** Keep `Terms & Conditions` (`terms.html`), `Privacy & Cookies` (`privacy.html`), and `Cookie Settings` (`[data-open-cookie-settings]`) in `renderFooter()` across all pages.
- **Accessibility:** Preferences modal uses `role="dialog"`, `aria-modal="true"`, `Tab` focus trapping, and `Escape` to close.

## 2. Client-Side Security
- Always sanitize dynamic values via `PortalUI.escapeHTML()` before HTML interpolation.
- Validate external and relative URLs via `PortalUI.resolveUrl()` (blocks `javascript:`, `data:`, `vbscript:`).
- Keep external links opening with `target="_blank" rel="noopener noreferrer"`.
