# Inside Nepal — Portal Expansion Roadmap

## Completed Baseline (`blog.nabin-tiwari.com.np`)
- JavaTpoint-inspired 3-column static documentation architecture (`272px | minmax(0, 1fr) | 240px`) with zero build tools.
- Modular JS/CSS under `assets/` and per-type content registries under `content/data/` with automatic `['others']` tag fallback.
- Bilingual `EN | नेपाली` top-navbar toggle, dynamic sidebar match counts, right-hand TOC scrollspy, and zero-reload PJAX navigation.
- GDPR/ePrivacy cookie consent banner & preferences modal (`terms.html`, `privacy.html`).
- AEO/GEO/SEO coverage across Nepal domains, OCR company setup, payments, tech troubleshooting, Nepali cricket/IPL, Panchang/festivals, exams (SEE/NEB/Lok Sewa), and civic services (NID/e-Passport/DoTM).

## Planned Next Expansions
1. **Tech News (`content/news/`, `content/data/news.js`):** Add regular non-political Nepal telecom, cloud availability, fintech API, and developer ecosystem updates.
2. **Achievements (`content/achievements/`, `content/data/achievements.js`):** Document project launches, certifications, open-source tools, and community milestones.
3. **Full Nepali Body Content:** Expand `data-lang-np` coverage beyond headings/summaries to full bilingual guide sections where helpful for local readers.
4. **Sports & Seasonal Guides:** Add seasonal Nepal football (ANFA/NSL/SAFF) and major festival date guides ahead of Dashain, Tihar, Chhath, and ICC tournaments.
5. **Automated CI Check (Optional):** Add a lightweight GitHub Action running the Node link/schema/registry check on pushes to `master`.
