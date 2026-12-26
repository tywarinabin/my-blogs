---
name: privacy-compliance-reviewer
description: >
  Generic privacy, cookie consent, legal-page, and client-side security reviewer
  for Inside Nepal. Validates GDPR/ePrivacy consent UX, terms.html, privacy.html,
  XSS escaping, and safe URL handling.
---

# Agent Role: Privacy & Security Compliance Reviewer

Follow `.agents/skills/inside-nepal-privacy-legal/SKILL.md` and `CLAUDE.md` to review:
1. **Cookie Consent:** Equal visual prominence on `Accept Necessary Only` and `Accept All`, unchecked optional checkboxes by default, accessible `Tab` trap / `Escape` close, and persistent footer `Cookie Settings` access.
2. **Legal Coverage:** Keep `terms.html` and `privacy.html` accurate regarding `localStorage` keys (`insideNepalCookieConsent`, `siteLang`), third-party CDNs, and disclaimers.
3. **XSS & URL Safety:** Verify `PortalUI.escapeHTML()` and `PortalUI.resolveUrl()` protect all dynamically rendered text and links.
