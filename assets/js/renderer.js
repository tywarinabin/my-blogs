// assets/js/renderer.js
// XSS-safe UI rendering utilities decoupled from data storage.

(function () {
  function escapeHTML(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isExternalUrl(url) {
    return /^https?:\/\//i.test(String(url || ''));
  }

  function resolveUrl(url, basePath = '.') {
    const raw = String(url || '').trim();
    if (!raw || /^(javascript|data|vbscript):/i.test(raw)) return '#';
    if (isExternalUrl(raw) || raw.startsWith('#') || raw.startsWith('/')) return raw;
    const cleanBase = String(basePath || '.').replace(/\/+$/, '');
    return cleanBase === '.' ? raw : `${cleanBase}/${raw}`;
  }

  function sectionUrl(categoryId, basePath = '.') {
    return resolveUrl(`section.html?cat=${encodeURIComponent(categoryId)}`, basePath);
  }

  function tr(key, fallback) {
    return window.PortalI18n ? PortalI18n.t(key, fallback) : (fallback || key);
  }

  function catField(cat, field) {
    return window.PortalI18n ? PortalI18n.catText(cat, field) : cat[field];
  }

  function itemField(item, field) {
    return window.PortalI18n ? PortalI18n.itemText(item, field) : item[field];
  }

  function createCardHTML(item, options = {}) {
    const cat = PortalRegistry.getCategoryMeta(item.category);
    const basePath = options.basePath || '.';
    const href = resolveUrl(item.url, basePath);
    const external = isExternalUrl(item.url);
    const linkAttrs = (external || item.openInNewTab) ? ' target="_blank" rel="noopener noreferrer"' : '';
    const layout = options.layout || 'grid';
    const safeTitle = escapeHTML(itemField(item, 'title'));
    const safeExcerpt = escapeHTML(itemField(item, 'excerpt'));
    const safeCatShort = escapeHTML(catField(cat, 'shortName'));
    const safeType = escapeHTML(item.docType);
    const safeVerified = escapeHTML(item.lastVerified || item.date);

    const tagsHTML = item.tags.slice(0, 4).map(t =>
      `<span class="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-100 text-slate-600 border border-slate-200">#${escapeHTML(t)}</span>`
    ).join('');

    if (layout === 'list') {
      return `
        <article class="portal-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
          <div class="flex-1 min-w-0">
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold ${cat.bgClass} ${cat.textClass} border ${cat.borderClass}">
                <i class="fas ${cat.icon}"></i> ${safeCatShort}
              </span>
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">${safeType}</span>
              ${safeVerified ? `<span class="text-xs text-slate-400">• ${escapeHTML(tr('updated', 'Updated'))} ${safeVerified}</span>` : ''}
            </div>
            <h3 class="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-1.5">
              <a href="${escapeHTML(href)}" class="hover:underline"${linkAttrs}>${safeTitle}${external ? ' <i class="fas fa-arrow-up-right-from-square text-xs text-slate-400"></i>' : ''}</a>
            </h3>
            <p class="text-sm text-slate-600 mb-3 leading-relaxed">${safeExcerpt}</p>
            <div class="flex flex-wrap items-center gap-1.5">${tagsHTML}</div>
          </div>
          <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
            <span class="text-xs text-slate-500 font-medium">${escapeHTML(item.readTime)}</span>
            <a href="${escapeHTML(href)}" class="portal-btn-outline text-xs px-3.5 py-2 whitespace-nowrap"${linkAttrs}>
              ${escapeHTML(tr('read', 'Read'))} <i class="fas fa-arrow-right ml-1"></i>
            </a>
          </div>
        </article>
      `;
    }

    return `
      <article class="portal-card p-5 flex flex-col justify-between group" data-category="${escapeHTML(item.category)}">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold ${cat.bgClass} ${cat.textClass} border ${cat.borderClass}">
              <i class="fas ${cat.icon}"></i> ${safeCatShort}
            </span>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">${safeType}</span>
          </div>
          <h3 class="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-2 leading-snug">
            <a href="${escapeHTML(href)}" class="hover:underline"${linkAttrs}>${safeTitle}${external ? ' <i class="fas fa-arrow-up-right-from-square text-[11px] text-slate-400"></i>' : ''}</a>
          </h3>
          <p class="text-slate-600 text-sm mb-4 line-clamp-3 leading-relaxed">${safeExcerpt}</p>
        </div>
        <div>
          <div class="flex flex-wrap gap-1.5 mb-3">${tagsHTML}</div>
          <div class="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span>${safeVerified ? `${escapeHTML(tr('updated', 'Updated'))} ${safeVerified}` : escapeHTML(item.readTime)}</span>
            <a href="${escapeHTML(href)}" class="font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"${linkAttrs}>
              ${escapeHTML(tr('open', 'Open'))} <i class="fas fa-chevron-right text-[10px]"></i>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderItems(containerId, items, options = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const list = Array.isArray(items) ? items : [];
    if (!list.length) {
      const title = escapeHTML(options.emptyTitle || tr('emptyTitle', 'No matching entries found.'));
      const hint = escapeHTML(options.emptyHint || tr('emptyHint', 'Try clearing your search keyword or switching filters.'));
      const resetBtn = options.showReset
        ? `<button type="button" data-empty-reset="true" class="mt-3 portal-btn-outline text-xs px-3.5 py-1.5"><i class="fas fa-rotate-left"></i> ${escapeHTML(tr('resetFilters', 'Clear Filters'))}</button>`
        : '';

      container.innerHTML = `
        <div class="col-span-full portal-card p-8 text-center text-slate-500">
          <i class="fas fa-folder-open text-2xl mb-2 text-slate-400"></i>
          <p class="font-semibold text-slate-700">${title}</p>
          <p class="text-xs mt-1">${hint}</p>
          ${resetBtn}
        </div>
      `;
      if (options.showReset && typeof options.onReset === 'function') {
        const btn = container.querySelector('[data-empty-reset]');
        if (btn) btn.addEventListener('click', options.onReset);
      }
      return;
    }
    container.innerHTML = list.map(item => createCardHTML(item, options)).join('');
  }

  function renderSectionCards(containerId, basePath = '.') {
    const container = document.getElementById(containerId);
    if (!container) return;
    const types = window.CONTENT_TYPES ? Object.values(window.CONTENT_TYPES) : [];
    if (!types.length) {
      container.innerHTML = `
        <div class="col-span-full portal-card p-6 text-center text-slate-500 text-sm">
          ${escapeHTML(tr('emptySectionHint', 'No sections configured yet.'))}
        </div>
      `;
      return;
    }

    container.innerHTML = types.map(cat => {
      const count = PortalRegistry.getByCategory(cat.id).length;
      const href = sectionUrl(cat.id, basePath);
      const overviewPts = catField(cat, 'overviewPoints') || [];
      const points = overviewPts.slice(0, 2).map(pt =>
        `<li class="flex items-start gap-2 text-xs text-slate-600"><i class="fas fa-check text-emerald-600 mt-0.5 shrink-0"></i><span>${escapeHTML(pt)}</span></li>`
      ).join('');

      return `
        <a href="${escapeHTML(href)}" class="portal-card p-5 flex flex-col justify-between group hover:border-emerald-400">
          <div>
            <div class="flex items-center justify-between mb-3">
              <div class="w-10 h-10 rounded-lg ${cat.bgClass} ${cat.textClass} border ${cat.borderClass} flex items-center justify-center text-lg">
                <i class="fas ${cat.icon}"></i>
              </div>
              <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">${count} ${count === 1 ? 'item' : 'items'}</span>
            </div>
            <h3 class="text-base font-bold text-slate-900 group-hover:text-emerald-700 mb-1.5">${escapeHTML(catField(cat, 'name'))}</h3>
            <p class="text-xs text-slate-600 leading-relaxed mb-3">${escapeHTML(catField(cat, 'description'))}</p>
            ${points ? `<ul class="space-y-1.5 mb-3">${points}</ul>` : ''}
          </div>
          <span class="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1 pt-2 border-t border-slate-100">
            ${escapeHTML(tr('openSection', 'Open section'))} <i class="fas fa-arrow-right text-[10px] group-hover:translate-x-0.5 transition-transform"></i>
          </span>
        </a>
      `;
    }).join('');
  }

  window.PortalUI = {
    escapeHTML,
    isExternalUrl,
    resolveUrl,
    sectionUrl,
    createCardHTML,
    renderItems,
    renderSectionCards
  };
})();
