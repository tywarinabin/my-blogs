// assets/js/consent.js
// GDPR / ePrivacy-compliant cookie consent banner & accessible granular preferences modal.
// Equal visual prominence on "Accept Necessary Only" and "Accept All"; unchecked optional defaults.

(function () {
  const STORAGE_KEY = 'insideNepalCookieConsent';
  const CONSENT_VERSION = '2026-12';

  function getSavedConsent() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== CONSENT_VERSION) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function saveConsent(choices) {
    const record = {
      version: CONSENT_VERSION,
      necessary: true,
      functional: Boolean(choices.functional),
      analytics: Boolean(choices.analytics),
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch (_) {
      // Ignore storage quota errors cleanly
    }
    window.dispatchEvent(new CustomEvent('portal:consentChanged', { detail: record }));
    return record;
  }

  function getCopy() {
    const isNp = window.PortalI18n && PortalI18n.getLang() === 'np';
    if (isNp) {
      return {
        bannerTitle: 'कुकी तथा गोपनीयता प्राथमिकताहरू',
        bannerText: 'यस पोर्टलले भाषा (EN/नेपाली) र सहमति सुरक्षित राख्न आवश्यक भण्डारण प्रयोग गर्छ। वैकल्पिक कुकीहरू तपाईंको अनुमति बिना सक्रिय हुँदैनन्।',
        necessaryOnly: 'आवश्यक मात्र स्वीकार्नुहोस्',
        acceptAll: 'सबै स्वीकार्नुहोस्',
        customize: 'विकल्प मिलाउनुहोस्',
        modalTitle: 'कुकी प्राथमिकता व्यवस्थापन',
        modalDesc: 'आफ्नो गोपनीयता विकल्प छान्नुहोस्। आवश्यक कुकीहरू साइट सञ्चालनका लागि सधैं सक्रिय रहन्छन्।',
        necessaryTitle: 'अत्यावश्यक (Always Active)',
        necessaryDesc: 'भाषा सेटिङ र कुकी सहमति प्राथमिकता सुरक्षित राख्न आवश्यक।',
        functionalTitle: 'कार्यात्मक प्राथमिकता',
        functionalDesc: 'पढाइ तथा फिल्टर अनुभव सहज बनाउने वैकल्पिक सेटिङहरू।',
        analyticsTitle: 'विश्लेषण (Analytics)',
        analyticsDesc: 'सामग्री सुधारका लागि अनाम ट्राफिक मापन (पूर्वनिर्धारित रूपमा बन्द)।',
        saveChoices: 'प्राथमिकता सुरक्षित गर्नुहोस्',
        termsLabel: 'नियम तथा सर्तहरू',
        privacyLabel: 'गोपनीयता र कुकी नीति',
        closeLabel: 'बन्द गर्नुहोस्'
      };
    }
    return {
      bannerTitle: 'Cookie & Privacy Preferences',
      bannerText: 'Inside Nepal uses strictly necessary storage for core preferences (such as your language choice). Optional functional and analytics storage remains disabled unless you consent.',
      necessaryOnly: 'Accept Necessary Only',
      acceptAll: 'Accept All',
      customize: 'Customize',
      modalTitle: 'Manage Cookie Preferences',
      modalDesc: 'Choose which storage categories you allow. Strictly necessary storage is always active to remember your consent and language setting.',
      necessaryTitle: 'Strictly Necessary (Always Active)',
      necessaryDesc: 'Required to save your cookie consent choice and selected portal language.',
      functionalTitle: 'Functional Preferences',
      functionalDesc: 'Remembers optional reading and navigation conveniences across visits.',
      analyticsTitle: 'Analytics',
      analyticsDesc: 'Helps understand aggregate page readership. Off by default until consented.',
      saveChoices: 'Save Preferences',
      termsLabel: 'Terms & Conditions',
      privacyLabel: 'Privacy & Cookie Policy',
      closeLabel: 'Close cookie preferences'
    };
  }

  function resolveLegalUrl(page) {
    const base = (document.body && document.body.getAttribute('data-base')) || '.';
    return window.PortalUI ? PortalUI.resolveUrl(page, base) : page;
  }

  function removeExistingUI() {
    const banner = document.getElementById('portalCookieBanner');
    const modal = document.getElementById('portalCookieModal');
    if (banner) banner.remove();
    if (modal) modal.remove();
  }

  function showBanner() {
    if (document.getElementById('portalCookieBanner')) return;
    const c = getCopy();
    const { escapeHTML } = PortalUI;

    const banner = document.createElement('section');
    banner.id = 'portalCookieBanner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', c.bannerTitle);
    banner.className = 'cookie-banner';

    banner.innerHTML = `
      <div class="cookie-banner-inner">
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <i class="fas fa-cookie-bite text-emerald-700 text-sm"></i>
            <h2 class="text-sm font-bold text-slate-900">${escapeHTML(c.bannerTitle)}</h2>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed">
            ${escapeHTML(c.bannerText)}
            <a href="${escapeHTML(resolveLegalUrl('terms.html'))}" class="text-emerald-700 font-semibold hover:underline ml-1">${escapeHTML(c.termsLabel)}</a>
            &bull;
            <a href="${escapeHTML(resolveLegalUrl('privacy.html'))}" class="text-emerald-700 font-semibold hover:underline">${escapeHTML(c.privacyLabel)}</a>
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button type="button" id="cookieBtnCustomize" class="cookie-btn-link">${escapeHTML(c.customize)}</button>
          <button type="button" id="cookieBtnNecessary" class="cookie-btn-equal cookie-btn-neutral">${escapeHTML(c.necessaryOnly)}</button>
          <button type="button" id="cookieBtnAcceptAll" class="cookie-btn-equal cookie-btn-accept">${escapeHTML(c.acceptAll)}</button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);

    document.getElementById('cookieBtnNecessary').addEventListener('click', () => {
      saveConsent({ functional: false, analytics: false });
      banner.remove();
    });
    document.getElementById('cookieBtnAcceptAll').addEventListener('click', () => {
      saveConsent({ functional: true, analytics: true });
      banner.remove();
    });
    document.getElementById('cookieBtnCustomize').addEventListener('click', () => {
      openPreferencesModal(document.getElementById('cookieBtnCustomize'));
    });
  }

  function openPreferencesModal(returnFocusEl) {
    const existing = document.getElementById('portalCookieModal');
    if (existing) existing.remove();

    const c = getCopy();
    const { escapeHTML } = PortalUI;
    const saved = getSavedConsent() || { functional: false, analytics: false };

    const overlay = document.createElement('div');
    overlay.id = 'portalCookieModal';
    overlay.className = 'cookie-modal-backdrop';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'cookieModalTitle');

    overlay.innerHTML = `
      <div class="cookie-modal-card">
        <div class="flex items-start justify-between gap-3 border-b border-slate-200 pb-3 mb-4">
          <div>
            <h2 id="cookieModalTitle" class="text-base font-bold text-slate-900">${escapeHTML(c.modalTitle)}</h2>
            <p class="text-xs text-slate-600 mt-1">${escapeHTML(c.modalDesc)}</p>
          </div>
          <button type="button" id="cookieModalClose" aria-label="${escapeHTML(c.closeLabel)}"
            class="w-8 h-8 rounded-md border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center shrink-0">
            <i class="fas fa-times text-xs"></i>
          </button>
        </div>

        <div class="space-y-3 mb-5">
          <div class="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-start justify-between gap-3">
            <div>
              <p class="text-xs font-bold text-slate-900">${escapeHTML(c.necessaryTitle)}</p>
              <p class="text-xs text-slate-600 mt-0.5">${escapeHTML(c.necessaryDesc)}</p>
            </div>
            <input type="checkbox" checked disabled aria-label="${escapeHTML(c.necessaryTitle)}" class="mt-1 h-4 w-4 accent-emerald-700">
          </div>

          <label class="p-3 rounded-lg border border-slate-200 bg-white flex items-start justify-between gap-3 cursor-pointer hover:border-slate-300">
            <div>
              <p class="text-xs font-bold text-slate-900">${escapeHTML(c.functionalTitle)}</p>
              <p class="text-xs text-slate-600 mt-0.5">${escapeHTML(c.functionalDesc)}</p>
            </div>
            <input id="cookiePrefFunctional" type="checkbox" ${saved.functional ? 'checked' : ''} class="mt-1 h-4 w-4 accent-emerald-700">
          </label>

          <label class="p-3 rounded-lg border border-slate-200 bg-white flex items-start justify-between gap-3 cursor-pointer hover:border-slate-300">
            <div>
              <p class="text-xs font-bold text-slate-900">${escapeHTML(c.analyticsTitle)}</p>
              <p class="text-xs text-slate-600 mt-0.5">${escapeHTML(c.analyticsDesc)}</p>
            </div>
            <input id="cookiePrefAnalytics" type="checkbox" ${saved.analytics ? 'checked' : ''} class="mt-1 h-4 w-4 accent-emerald-700">
          </label>
        </div>

        <div class="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-slate-200">
          <button type="button" id="cookieModalNecessary" class="cookie-btn-equal cookie-btn-neutral">${escapeHTML(c.necessaryOnly)}</button>
          <button type="button" id="cookieModalSave" class="cookie-btn-equal cookie-btn-neutral">${escapeHTML(c.saveChoices)}</button>
          <button type="button" id="cookieModalAcceptAll" class="cookie-btn-equal cookie-btn-accept">${escapeHTML(c.acceptAll)}</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    const closeBtn = document.getElementById('cookieModalClose');
    closeBtn.focus();

    const closeModal = () => {
      overlay.remove();
      document.removeEventListener('keydown', onKeyDown);
      if (returnFocusEl && typeof returnFocusEl.focus === 'function') returnFocusEl.focus();
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = overlay.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href]');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    document.getElementById('cookieModalNecessary').addEventListener('click', () => {
      saveConsent({ functional: false, analytics: false });
      removeExistingUI();
      closeModal();
    });

    document.getElementById('cookieModalSave').addEventListener('click', () => {
      saveConsent({
        functional: document.getElementById('cookiePrefFunctional').checked,
        analytics: document.getElementById('cookiePrefAnalytics').checked
      });
      removeExistingUI();
      closeModal();
    });

    document.getElementById('cookieModalAcceptAll').addEventListener('click', () => {
      saveConsent({ functional: true, analytics: true });
      removeExistingUI();
      closeModal();
    });
  }

  function initConsent() {
    if (!getSavedConsent()) showBanner();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-cookie-settings]');
    if (trigger) {
      e.preventDefault();
      openPreferencesModal(trigger);
    }
  });

  window.PortalConsent = {
    getSavedConsent,
    openPreferencesModal,
    refreshUI() {
      if (!getSavedConsent()) {
        removeExistingUI();
        showBanner();
      }
    }
  };

  document.addEventListener('DOMContentLoaded', initConsent);
})();
