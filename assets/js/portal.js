// assets/js/portal.js
// JavaTpoint-inspired portal shell + zero-reload PJAX router + centralized page controllers.

(function () {
  function tr(key, fallback) {
    return window.PortalI18n ? PortalI18n.t(key, fallback) : (fallback || key);
  }

  function catField(cat, field) {
    return window.PortalI18n ? PortalI18n.catText(cat, field) : cat[field];
  }

  function itemField(item, field) {
    return window.PortalI18n ? PortalI18n.itemText(item, field) : item[field];
  }

  function getContext() {
    const body = document.body;
    const params = new URLSearchParams(window.location.search);
    const pageType = body.getAttribute('data-page') || '';
    const paramCat = params.get('cat');
    const paramId = params.get('id') || window.location.hash.substring(1);

    return {
      pageType,
      basePath: body.getAttribute('data-base') || '.',
      activeSection: paramCat || body.getAttribute('data-section') || 'home',
      activeItemId: (pageType === 'reader' ? paramId : '') || body.getAttribute('data-item-id') || ''
    };
  }

  function buildHeaderHTML(ctx) {
    const { escapeHTML, resolveUrl, sectionUrl } = PortalUI;
    const cfg = window.SITE_CONFIG || {};
    const homeHref = resolveUrl('index.html', ctx.basePath);
    const dirHref = resolveUrl('categories.html', ctx.basePath);
    const guidesHref = sectionUrl('guides', ctx.basePath);

    const stripLinks = [
      { id: 'home', label: tr('portalHome', 'Portal Home'), href: homeHref, icon: 'fa-home' },
      ...Object.values(window.CONTENT_TYPES || {}).map(cat => ({
        id: cat.id,
        label: catField(cat, 'shortName') || catField(cat, 'name'),
        href: sectionUrl(cat.id, ctx.basePath),
        icon: cat.icon
      })),
      { id: 'all', label: tr('allDirectory', 'All Directory'), href: dirHref, icon: 'fa-th-list' }
    ];

    return `
      <header class="h-full bg-white">
        <div class="max-w-[1440px] mx-auto px-4 h-[55px] flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <button id="portalMobileToggle" type="button" aria-label="Toggle navigation sidebar" aria-expanded="false"
              class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100">
              <i class="fas fa-bars"></i>
            </button>
            <a href="${escapeHTML(homeHref)}" class="flex items-center gap-2.5 shrink-0">
              <span class="w-8 h-8 rounded-lg bg-emerald-700 text-white font-bold text-sm flex items-center justify-center">IN</span>
              <div class="leading-tight">
                <span class="font-bold text-sm sm:text-base text-slate-900 block">${escapeHTML(cfg.name || 'Inside Nepal')}</span>
                <span class="text-[11px] text-slate-500 hidden sm:block">${escapeHTML(cfg.tagline || '')}</span>
              </div>
            </a>
          </div>

          <div class="flex-1 max-w-md relative hidden sm:block">
            <div class="relative">
              <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
              <input id="portalGlobalSearch" type="search" autocomplete="off"
                placeholder="${escapeHTML(tr('searchPlaceholder', 'Search docs, .com.np, news, culture... (/)'))}"
                aria-label="Search portal content"
                class="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:border-emerald-600">
            </div>
            <div id="portalSearchResults"
              class="hidden absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-lg shadow-lg max-h-80 overflow-y-auto z-50 divide-y divide-slate-100"></div>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <div role="group" aria-label="${escapeHTML(tr('languageLabel', 'Language'))}" class="lang-switch">
              <button type="button" data-lang="en" class="lang-switch-btn ${(window.PortalI18n ? PortalI18n.getLang() : 'en') === 'en' ? 'active' : ''}" aria-pressed="${(window.PortalI18n ? PortalI18n.getLang() : 'en') === 'en'}">EN</button>
              <button type="button" data-lang="np" class="lang-switch-btn ${(window.PortalI18n ? PortalI18n.getLang() : 'en') === 'np' ? 'active' : ''}" aria-pressed="${(window.PortalI18n ? PortalI18n.getLang() : 'en') === 'np'}">नेपाली</button>
            </div>
            <a href="${escapeHTML(guidesHref)}" class="portal-btn-primary px-3 py-1.5 text-xs sm:text-sm">
              <i class="fas fa-compass"></i> <span class="hidden md:inline">${escapeHTML(tr('helpHub', 'Help Hub'))}</span>
            </a>
          </div>
        </div>

        <nav aria-label="Primary topic strip" class="bg-slate-50 border-t border-slate-200 h-[40px]">
          <div class="max-w-[1440px] mx-auto px-4 flex items-center overflow-x-auto no-scrollbar h-full">
            ${stripLinks.map(link => {
              const active = ctx.activeSection === link.id;
              return `
                <a href="${escapeHTML(link.href)}" class="topic-tab ${active ? 'active' : ''}">
                  <i class="fas ${link.icon} mr-1.5 text-[11px] ${active ? 'text-emerald-700' : 'text-slate-400'}"></i>${escapeHTML(link.label)}
                </a>
              `;
            }).join('')}
          </div>
        </nav>
      </header>
    `;
  }

  function filterCategoryItems(cat, items, filterTerm = '') {
    const q = filterTerm.trim().toLowerCase();
    if (!q) return items;
    return items.filter(item => {
      const haystack = [
        item.title,
        itemField(item, 'title'),
        item.excerpt,
        itemField(item, 'excerpt'),
        item.docType,
        cat.name,
        catField(cat, 'name'),
        ...item.tags
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }

  function buildSidebarGroupHTML(cat, items, ctx, filterTerm = '') {
    const { escapeHTML, isExternalUrl, resolveUrl, sectionUrl } = PortalUI;
    const q = filterTerm.trim().toLowerCase();
    const visible = filterCategoryItems(cat, items, q);

    if (q && !visible.length) return { html: '', matchCount: 0 };

    const hasActiveItem = visible.some(item => item.id === ctx.activeItemId);
    const expanded = ctx.activeSection === cat.id || ctx.activeSection === 'home' || hasActiveItem || Boolean(q);
    const catHref = sectionUrl(cat.id, ctx.basePath);

    const html = `
      <div class="border-b border-slate-100 pb-2.5 mb-2.5 last:border-b-0">
        <div class="flex items-center justify-between px-2 py-1.5">
          <a href="${escapeHTML(catHref)}"
            class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800 hover:text-emerald-700">
            <i class="fas ${cat.icon} ${cat.textClass}"></i>
            <span>${escapeHTML(catField(cat, 'shortName'))}</span>
            <span class="text-[10px] font-medium text-slate-400">(${visible.length})</span>
          </a>
          <button type="button" class="sidebar-group-toggle text-slate-400 hover:text-slate-700 px-1"
            aria-expanded="${expanded ? 'true' : 'false'}" aria-label="Toggle ${escapeHTML(catField(cat, 'name'))}">
            <i class="fas ${expanded ? 'fa-chevron-down' : 'fa-chevron-right'} text-[10px]"></i>
          </button>
        </div>
        <ul class="sidebar-group-list space-y-0.5 mt-1 ${expanded ? '' : 'hidden'}">
          ${visible.length ? visible.map(item => {
            const href = resolveUrl(item.url, ctx.basePath);
            const active = ctx.activeItemId && item.id === ctx.activeItemId;
            const external = isExternalUrl(item.url);
            const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
            return `
              <li>
                <a href="${escapeHTML(href)}" class="sidebar-link ${active ? 'active' : ''}"${active ? ' aria-current="page"' : ''}${attrs}>
                  <span>${escapeHTML(itemField(item, 'title'))}</span>
                  ${external ? '<i class="fas fa-arrow-up-right-from-square text-[10px] text-slate-400 mt-1 shrink-0"></i>' : ''}
                </a>
              </li>
            `;
          }).join('') : `<li class="px-3 py-1 text-xs text-slate-400 italic">Ready in ${escapeHTML(cat.folder || 'content/')}</li>`}
        </ul>
      </div>
    `;

    return { html, matchCount: visible.length };
  }

  function clearActiveStates(scopeEl, selector) {
    if (!scopeEl) return;
    scopeEl.querySelectorAll(selector).forEach(el => {
      el.classList.remove('active');
      el.removeAttribute('aria-current');
    });
  }

  function renderSidebar(ctx) {
    const sidebarEl = document.getElementById('portal-sidebar');
    if (!sidebarEl) return;

    clearActiveStates(sidebarEl, '.sidebar-link.active');
    const { escapeHTML, resolveUrl } = PortalUI;
    const allItems = PortalRegistry.getAll();
    const homeHref = resolveUrl('index.html', ctx.basePath);
    const dirHref = resolveUrl('categories.html', ctx.basePath);

    sidebarEl.innerHTML = `
      <div class="p-4 border-b border-slate-200 bg-slate-50/70 space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold uppercase tracking-wider text-slate-500">${escapeHTML(tr('portalIndex', 'Portal Index'))}</span>
          <span id="sidebarTotalCount" class="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">${allItems.length} ${escapeHTML(tr('pagesSuffix', 'Pages'))}</span>
        </div>

        <div class="relative">
          <i class="fas fa-filter absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
          <input id="sidebarFilterInput" type="search" placeholder="${escapeHTML(tr('filterPages', 'Filter pages or tags...'))}" aria-label="Filter sidebar pages"
            class="w-full pl-8 pr-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:border-emerald-600">
        </div>
      </div>

      <div class="p-3">
        <div class="mb-3 space-y-1 pb-2.5 border-b border-slate-100">
          <a href="${escapeHTML(homeHref)}" class="sidebar-link ${ctx.activeSection === 'home' && !ctx.activeItemId ? 'active' : ''}">
            <span><i class="fas fa-home mr-1.5 text-emerald-700"></i> ${escapeHTML(tr('portalOverview', 'Portal Overview'))}</span>
          </a>
          <a href="${escapeHTML(dirHref)}" class="sidebar-link ${ctx.activeSection === 'all' ? 'active' : ''}">
            <span><i class="fas fa-list-ul mr-1.5 text-slate-500"></i> ${escapeHTML(tr('completeDirectory', 'Complete Directory'))}</span>
          </a>
        </div>
        <div id="sidebar-groups"></div>
      </div>
    `;

    const groupsContainer = document.getElementById('sidebar-groups');
    const totalCountEl = document.getElementById('sidebarTotalCount');
    const drawGroups = (term = '') => {
      let totalMatches = 0;
      const html = Object.values(window.CONTENT_TYPES || {})
        .map(cat => {
          const result = buildSidebarGroupHTML(cat, PortalRegistry.getByCategory(cat.id), ctx, term);
          totalMatches += result.matchCount;
          return result.html;
        })
        .join('');

      if (totalCountEl) {
        totalCountEl.textContent = `${totalMatches} ${tr('pagesSuffix', 'Pages')}`;
      }

      groupsContainer.innerHTML = html || `<p class="text-xs text-slate-500 px-2 py-3">${escapeHTML(tr('noMatches', 'No matching guides or pages found.'))}</p>`;

      groupsContainer.querySelectorAll('.sidebar-group-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
          const list = btn.closest('div').nextElementSibling;
          const icon = btn.querySelector('i');
          const isExpanded = btn.getAttribute('aria-expanded') === 'true';
          btn.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
          list.classList.toggle('hidden', isExpanded);
          icon.classList.toggle('fa-chevron-down', !isExpanded);
          icon.classList.toggle('fa-chevron-right', isExpanded);
        });
      });
    };

    drawGroups();
    const filterInput = document.getElementById('sidebarFilterInput');
    if (filterInput) filterInput.addEventListener('input', (e) => drawGroups(e.target.value));
  }

  function setupGlobalSearch(ctx) {
    const input = document.getElementById('portalGlobalSearch');
    const resultsBox = document.getElementById('portalSearchResults');
    if (!input || !resultsBox) return;

    const { escapeHTML, isExternalUrl, resolveUrl } = PortalUI;

    const updateResults = (query) => {
      const q = query.trim();
      if (!q) {
        resultsBox.classList.add('hidden');
        resultsBox.innerHTML = '';
        return;
      }
      const allMatches = PortalRegistry.search(q);
      const matches = allMatches.slice(0, 8);
      if (!matches.length) {
        resultsBox.innerHTML = `<div class="p-3 text-xs text-slate-500">${escapeHTML(tr('noMatches', 'No matching guides or pages found.'))}</div>`;
      } else {
        const summaryHeader = `<div class="px-3.5 py-1.5 bg-slate-50 text-[11px] font-semibold text-slate-500">${allMatches.length} ${escapeHTML(tr('pagesSuffix', 'Pages'))}</div>`;
        resultsBox.innerHTML = summaryHeader + matches.map(item => {
          const cat = PortalRegistry.getCategoryMeta(item.category);
          const currentCtx = getContext();
          const href = resolveUrl(item.url, currentCtx.basePath);
          const attrs = isExternalUrl(item.url) ? ' target="_blank" rel="noopener noreferrer"' : '';
          return `
            <a href="${escapeHTML(href)}" class="block px-3.5 py-2.5 hover:bg-slate-50 transition-colors"${attrs}>
              <div class="flex items-center justify-between gap-2">
                <span class="text-sm font-semibold text-slate-900">${escapeHTML(itemField(item, 'title'))}</span>
                <span class="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${cat.bgClass} ${cat.textClass}">${escapeHTML(catField(cat, 'shortName'))}</span>
              </div>
              <p class="text-xs text-slate-500 line-clamp-1 mt-0.5">${escapeHTML(itemField(item, 'excerpt'))}</p>
            </a>
          `;
        }).join('');
      }
      resultsBox.classList.remove('hidden');
    };

    input.oninput = (e) => updateResults(e.target.value);
    if (!window.__portalSearchListenersBound) {
      window.__portalSearchListenersBound = true;
      document.addEventListener('click', (e) => {
        const inp = document.getElementById('portalGlobalSearch');
        const box = document.getElementById('portalSearchResults');
        if (inp && box && !inp.contains(e.target) && !box.contains(e.target)) {
          box.classList.add('hidden');
        }
      });
      document.addEventListener('keydown', (e) => {
        const inp = document.getElementById('portalGlobalSearch');
        const box = document.getElementById('portalSearchResults');
        if (!inp) return;
        if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
          e.preventDefault();
          inp.focus();
        } else if (e.key === 'Escape' && box) {
          box.classList.add('hidden');
          inp.blur();
        }
      });
    }
  }

  let mobileDrawerCtrl = null;
  function setupMobileDrawer() {
    const toggleBtn = document.getElementById('portalMobileToggle');
    const sidebar = document.getElementById('portal-sidebar');
    if (!toggleBtn || !sidebar) return;

    let backdrop = document.getElementById('portalSidebarBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'portalSidebarBackdrop';
      backdrop.className = 'fixed inset-0 bg-slate-900/40 z-30 hidden lg:hidden';
      document.body.appendChild(backdrop);
    }

    const setOpen = (open) => {
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      sidebar.classList.toggle('hidden', !open);
      ['fixed', 'top-[96px]', 'bottom-0', 'left-0', 'w-72', 'z-40', 'overflow-y-auto', 'shadow-xl'].forEach(cls => {
        sidebar.classList.toggle(cls, open);
      });
      backdrop.classList.toggle('hidden', !open);
    };

    toggleBtn.onclick = () => setOpen(toggleBtn.getAttribute('aria-expanded') !== 'true');
    backdrop.onclick = () => setOpen(false);
    mobileDrawerCtrl = setOpen;
  }

  let tocScrollHandler = null;

  function setupTocScrollSpy(headings, tocList) {
    if (tocScrollHandler) {
      window.removeEventListener('scroll', tocScrollHandler);
      tocScrollHandler = null;
    }
    const links = Array.from(tocList.querySelectorAll('.toc-link'));
    if (!headings.length || !links.length) return;

    const headerH = 96;
    const setActiveId = (activeId) => {
      clearActiveStates(tocList, '.toc-link.active');
      if (!activeId) return;
      links.forEach(link => {
        const isActive = link.getAttribute('data-toc-id') === activeId;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'true');
          const tocRail = tocList.closest('.portal-toc');
          if (tocRail) {
            const linkRect = link.getBoundingClientRect();
            const railRect = tocRail.getBoundingClientRect();
            if (linkRect.top < railRect.top + 20 || linkRect.bottom > railRect.bottom - 20) {
              link.scrollIntoView({ block: 'nearest' });
            }
          }
        }
      });
    };

    const updateActiveFromScroll = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 24) {
        setActiveId(headings[headings.length - 1].id);
        return;
      }

      const threshold = window.scrollY + headerH + 40;
      let current = headings[0];
      for (const h of headings) {
        const top = h.getBoundingClientRect().top + window.scrollY;
        if (top <= threshold) current = h;
        else break;
      }
      if (current) setActiveId(current.id);
    };

    let ticking = false;
    tocScrollHandler = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActiveFromScroll();
        ticking = false;
      });
    };

    window.addEventListener('scroll', tocScrollHandler, { passive: true });
    links.forEach(link => {
      link.addEventListener('click', () => setActiveId(link.getAttribute('data-toc-id')));
    });
    updateActiveFromScroll();
  }

  function renderTOC() {
    if (tocScrollHandler) {
      window.removeEventListener('scroll', tocScrollHandler);
      tocScrollHandler = null;
    }

    const tocList = document.getElementById('portal-toc-list');
    const bodyRoot = document.getElementById('portal-article-body');
    if (!tocList || !bodyRoot) return;

    clearActiveStates(tocList, '.toc-link.active');
    const { escapeHTML } = PortalUI;
    const headings = Array.from(bodyRoot.querySelectorAll('h2, h3'));
    if (!headings.length) {
      tocList.innerHTML = `<li class="text-xs text-slate-400">${escapeHTML(tr('sectionOverview', 'Section overview'))}</li>`;
      return;
    }

    tocList.innerHTML = headings.map((h, i) => {
      if (!h.id) {
        h.id = `sec-${i}-${h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
      }
      const isSub = h.tagName === 'H3';
      return `
        <li>
          <a href="#${escapeHTML(h.id)}" data-toc-id="${escapeHTML(h.id)}"
            class="toc-link ${isSub ? 'is-sub' : 'font-medium'}">
            ${escapeHTML(h.textContent)}
          </a>
        </li>
      `;
    }).join('');

    setupTocScrollSpy(headings, tocList);
  }

  function renderPrevNext(ctx) {
    const container = document.getElementById('portal-prev-next');
    if (!container) return;
    if (!ctx.activeItemId) {
      container.innerHTML = '';
      container.classList.add('hidden');
      return;
    }

    const { escapeHTML, isExternalUrl, resolveUrl } = PortalUI;
    const all = PortalRegistry.getAll();
    const idx = all.findIndex(item => item.id === ctx.activeItemId);
    if (idx === -1) {
      container.innerHTML = '';
      container.classList.add('hidden');
      return;
    }
    container.classList.remove('hidden');

    const prev = idx > 0 ? all[idx - 1] : null;
    const next = idx < all.length - 1 ? all[idx + 1] : null;

    const card = (item, dir) => {
      if (!item) return '<div></div>';
      const href = resolveUrl(item.url, ctx.basePath);
      const attrs = isExternalUrl(item.url) ? ' target="_blank" rel="noopener noreferrer"' : '';
      const isPrev = dir === 'prev';
      return `
        <a href="${escapeHTML(href)}" class="portal-card p-4 flex flex-col ${isPrev ? 'items-start' : 'items-end text-right'} hover:border-emerald-400"${attrs}>
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            ${isPrev ? `<i class="fas fa-arrow-left mr-1"></i> ${escapeHTML(tr('previous', 'Previous'))}` : `${escapeHTML(tr('next', 'Next'))} <i class="fas fa-arrow-right ml-1"></i>`}
          </span>
          <span class="text-sm font-semibold text-slate-800">${escapeHTML(itemField(item, 'title'))}</span>
        </a>
      `;
    };

    container.innerHTML = `${card(prev, 'prev')}${card(next, 'next')}`;
  }

  /* Centralized Page Controllers (eliminate inline page script duplication & support PJAX) */
  function mountHome() {
    PortalUI.renderItems('featured-items', PortalRegistry.getFeatured(6), { basePath: '.' });
    PortalUI.renderSectionCards('section-cards', '.');

    const form = document.getElementById('portalRequestForm');
    const feedback = document.getElementById('reqFeedback');
    if (form && feedback) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById('reqName').value.trim();
        const topic = document.getElementById('reqTopic').value;
        const msg = document.getElementById('reqMessage').value.trim();
        if (!name || !msg) return;
        feedback.textContent = `Request prepared for "${topic}" — thank you, ${name}.`;
        feedback.classList.remove('hidden');
        form.reset();
      };
    }
  }

  function injectSectionSchema(meta, list) {
    const cfg = window.SITE_CONFIG || {};
    const domain = cfg.domain || 'https://blog.nabin-tiwari.com.np';
    const canonicalUrl = `${domain}/section.html?cat=${encodeURIComponent(meta.id)}`;

    const canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    const descEl = document.head.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const existing = document.getElementById('dynamic-section-ld');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = 'dynamic-section-ld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Portal', item: `${domain}/` },
            { '@type': 'ListItem', position: 2, name: meta.name, item: canonicalUrl }
          ]
        },
        {
          '@type': 'CollectionPage',
          name: `${meta.name} — Inside Nepal`,
          description: meta.description,
          url: canonicalUrl,
          isPartOf: { '@id': `${domain}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: list.slice(0, 12).map((item, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: item.title,
              url: PortalUI.isExternalUrl(item.url) ? item.url : `${domain}/${item.url}`
            }))
          }
        }
      ]
    });
    document.head.appendChild(script);
  }

  function mountSection(ctx) {
    const meta = PortalRegistry.getCategoryMeta(ctx.activeSection);
    const { escapeHTML } = PortalUI;

    document.body.setAttribute('data-section', meta.id);
    document.title = `${meta.name} — Inside Nepal`;

    const bread = document.getElementById('section-breadcrumb');
    const title = document.getElementById('section-title');
    const desc = document.getElementById('section-description');
    const badge = document.getElementById('section-badge');
    const pointsEl = document.getElementById('section-points');
    const tagContainer = document.getElementById('section-tag-filters');

    if (bread) bread.textContent = catField(meta, 'shortName');
    if (title) title.textContent = catField(meta, 'name');
    if (desc) desc.textContent = catField(meta, 'description');
    if (badge) {
      badge.className = `inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${meta.bgClass} ${meta.textClass} border ${meta.borderClass} mb-3`;
      badge.innerHTML = `<i class="fas ${meta.icon}"></i> ${escapeHTML(catField(meta, 'shortName'))}`;
    }
    if (pointsEl) {
      pointsEl.innerHTML = (catField(meta, 'overviewPoints') || []).map(pt => `<li>${escapeHTML(pt)}</li>`).join('');
    }
    injectSectionSchema(meta, PortalRegistry.getByCategory(meta.id));

    const tags = PortalRegistry.getAllTags(meta.id);
    let activeTag = 'all';

    const drawTagButtons = () => {
      if (!tagContainer) return;
      if (!tags.length) {
        tagContainer.innerHTML = '';
        return;
      }
      const allBtn = `<button type="button" data-tag="all" class="tag-btn px-2.5 py-1 text-xs rounded border ${activeTag === 'all' ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold' : 'border-slate-200 bg-white text-slate-600'}">All Tags</button>`;
      const btns = tags.map(({ tag, count }) => `
        <button type="button" data-tag="${escapeHTML(tag)}" class="tag-btn px-2.5 py-1 text-xs rounded border ${activeTag === tag ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold' : 'border-slate-200 bg-white text-slate-600'}">#${escapeHTML(tag)} (${count})</button>
      `).join('');
      tagContainer.innerHTML = allBtn + btns;
    };

    const drawItems = () => {
      const list = PortalRegistry.search('', meta.id, activeTag);
      PortalUI.renderItems('section-posts', list, {
        layout: 'grid',
        basePath: ctx.basePath,
        showReset: activeTag !== 'all',
        onReset: () => {
          activeTag = 'all';
          drawTagButtons();
          drawItems();
        }
      });
    };

    drawTagButtons();
    drawItems();

    if (tagContainer) {
      tagContainer.onclick = (e) => {
        const btn = e.target.closest('.tag-btn');
        if (!btn) return;
        activeTag = btn.getAttribute('data-tag');
        drawTagButtons();
        drawItems();
      };
    }
  }

  function mountDirectory() {
    const filtersContainer = document.getElementById('filters');
    const tagContainer = document.getElementById('tag-filters');
    const searchInput = document.getElementById('directorySearch');
    if (!filtersContainer || !tagContainer || !searchInput) return;

    const params = new URLSearchParams(window.location.search);
    const { escapeHTML } = PortalUI;

    let currentCategory = 'all';
    let currentTag = params.get('tag') || 'all';
    if (params.get('q')) searchInput.value = params.get('q');

    const renderFilters = () => {
      const q = searchInput.value;
      const allMatches = PortalRegistry.search(q, 'all', currentTag);
      const allBtn = `<button type="button" class="filter-btn px-3 py-1.5 text-xs rounded-md border ${currentCategory === 'all' ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold' : 'border-slate-200 bg-white text-slate-700 font-medium'}" data-filter="all">${escapeHTML(tr('all', 'All'))} (${allMatches.length})</button>`;
      const catBtns = Object.values(window.CONTENT_TYPES).map(cat => {
        const count = PortalRegistry.search(q, cat.id, currentTag).length;
        return `<button type="button" class="filter-btn px-3 py-1.5 text-xs rounded-md border ${currentCategory === cat.id ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold' : 'border-slate-200 bg-white text-slate-700 font-medium'}" data-filter="${cat.id}">${escapeHTML(catField(cat, 'shortName'))} (${count})</button>`;
      }).join('');
      filtersContainer.innerHTML = allBtn + catBtns;
    };

    const renderTagFilters = () => {
      const tags = PortalRegistry.getAllTags(currentCategory).slice(0, 18);
      const allTagBtn = `<button type="button" class="tag-btn px-2 py-0.5 text-[11px] rounded border ${currentTag === 'all' ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-600'}" data-tag="all">${escapeHTML(tr('allTags', 'All Tags'))}</button>`;
      const btns = tags.map(({ tag, count }) =>
        `<button type="button" class="tag-btn px-2 py-0.5 text-[11px] rounded border ${currentTag === tag ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-600'}" data-tag="${escapeHTML(tag)}">#${escapeHTML(tag)} (${count})</button>`
      ).join('');
      tagContainer.innerHTML = `<span class="text-[11px] font-semibold text-slate-400 mr-1">${escapeHTML(tr('tagsLabel', 'Tags:'))}</span>${allTagBtn}${btns}`;
    };

    const applyFilter = () => {
      const results = PortalRegistry.search(searchInput.value, currentCategory, currentTag);
      const hasFilters = Boolean(searchInput.value.trim()) || currentCategory !== 'all' || currentTag !== 'all';
      PortalUI.renderItems('blog-grid', results, {
        basePath: '.',
        showReset: hasFilters,
        onReset: () => {
          searchInput.value = '';
          currentCategory = 'all';
          currentTag = 'all';
          renderFilters();
          renderTagFilters();
          applyFilter();
        }
      });
    };

    renderFilters();
    renderTagFilters();
    applyFilter();

    filtersContainer.onclick = (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      currentCategory = btn.getAttribute('data-filter');
      currentTag = 'all';
      renderFilters();
      renderTagFilters();
      applyFilter();
    };

    tagContainer.onclick = (e) => {
      const btn = e.target.closest('.tag-btn');
      if (!btn) return;
      currentTag = btn.getAttribute('data-tag');
      renderTagFilters();
      applyFilter();
    };

    searchInput.oninput = () => {
      renderFilters();
      applyFilter();
    };
  }

  function mountCurrentPage(ctx) {
    if (ctx.pageType === 'home') mountHome();
    else if (ctx.pageType === 'section') mountSection(ctx);
    else if (ctx.pageType === 'directory') mountDirectory();
    else if (ctx.pageType === 'reader' && window.PortalReader) window.PortalReader.mount();
  }

  /* Zero-Reload PJAX Soft Router */
  function isSoftNavigable(urlObj) {
    if (urlObj.origin !== window.location.origin) return false;
    const p = urlObj.pathname;
    if (/\/(research|travel)\//i.test(p)) return false;
    return p.endsWith('/') || /\/(index|section|categories|blog|terms|privacy)\.html$/i.test(p) || /\/content\/(docs|blogs|culture)\/[^/]+\.html$/i.test(p);
  }

  function syncHeadMeta(doc) {
    document.title = doc.title;
    const copyMeta = (selector) => {
      const src = doc.head.querySelector(selector);
      if (!src) return;
      let dest = document.head.querySelector(selector);
      if (!dest) {
        dest = document.createElement(src.tagName.toLowerCase());
        document.head.appendChild(dest);
      }
      Array.from(src.attributes).forEach(a => dest.setAttribute(a.name, a.value));
    };
    copyMeta('meta[name="description"]');
    copyMeta('link[rel="canonical"]');
    copyMeta('meta[property="og:title"]');
    copyMeta('meta[property="og:description"]');
    copyMeta('meta[property="og:url"]');

    const dynSection = document.getElementById('dynamic-section-ld');
    if (dynSection) dynSection.remove();
    const dynArticle = document.getElementById('dynamic-article-ld');
    if (dynArticle) dynArticle.remove();

    const oldStaticLd = document.head.querySelector('script[type="application/ld+json"]:not(#dynamic-section-ld):not(#dynamic-article-ld)');
    const newStaticLd = doc.head.querySelector('script[type="application/ld+json"]');
    if (newStaticLd) {
      if (oldStaticLd) oldStaticLd.textContent = newStaticLd.textContent;
      else {
        const s = document.createElement('script');
        s.type = 'application/ld+json';
        s.textContent = newStaticLd.textContent;
        document.head.appendChild(s);
      }
    }
  }

  async function navigateSoft(targetUrl, pushHistory = true) {
    const urlObj = new URL(targetUrl, window.location.href);
    const currentUrl = new URL(window.location.href);

    if (mobileDrawerCtrl) mobileDrawerCtrl(false);
    const searchResults = document.getElementById('portalSearchResults');
    if (searchResults) searchResults.classList.add('hidden');

    // Same-file in-place swap (works even on file:// with zero network fetch!)
    if (urlObj.pathname === currentUrl.pathname) {
      if (urlObj.hash && !urlObj.search && urlObj.hash !== currentUrl.hash && getContext().pageType !== 'reader') {
        const el = document.getElementById(urlObj.hash.substring(1));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (pushHistory) history.pushState({}, '', urlObj.href);
      const nextCtx = getContext();
      mountCurrentPage(nextCtx);
      refreshShell(nextCtx);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Cross-file PJAX swap over HTTP/HTTPS (eliminates full browser page reload)
    if (!window.location.protocol.startsWith('http')) {
      window.location.href = urlObj.href;
      return;
    }

    try {
      const res = await fetch(urlObj.href, { headers: { 'X-Portal-PJAX': '1' } });
      if (!res.ok) throw new Error('Navigation fetch failed');
      const html = await res.text();
      const parsed = new DOMParser().parseFromString(html, 'text/html');
      const newShell = parsed.querySelector('.portal-shell');
      const curShell = document.querySelector('.portal-shell');
      if (!newShell || !curShell) throw new Error('Missing portal shell');

      if (pushHistory) history.pushState({}, '', urlObj.href);
      syncHeadMeta(parsed);

      ['data-base', 'data-section', 'data-item-id', 'data-page'].forEach(attr => {
        const val = parsed.body.getAttribute(attr);
        if (val !== null) document.body.setAttribute(attr, val);
        else document.body.removeAttribute(attr);
      });

      curShell.className = newShell.className;
      const newMain = newShell.querySelector('main');
      const curMain = curShell.querySelector('main');
      if (newMain && curMain) curMain.replaceWith(newMain);

      const newToc = newShell.querySelector('.portal-toc');
      const curToc = curShell.querySelector('.portal-toc');
      if (newToc && curToc) curToc.replaceWith(newToc);
      else if (newToc && !curToc) curShell.appendChild(newToc);
      else if (!newToc && curToc) curToc.remove();

      const nextCtx = getContext();
      mountCurrentPage(nextCtx);
      refreshShell(nextCtx);
      window.scrollTo({ top: 0 });
    } catch (_) {
      window.location.href = urlObj.href;
    }
  }

  function setupSoftRouter() {
    if (window.__portalRouterBound) return;
    window.__portalRouterBound = true;

    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target.closest('a[href]');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(rawHref)) return;

      const urlObj = new URL(anchor.href, window.location.href);
      if (isSoftNavigable(urlObj)) {
        e.preventDefault();
        navigateSoft(urlObj.href, true);
      }
    });

    window.addEventListener('popstate', () => {
      navigateSoft(window.location.href, false);
    });
  }

  function renderFooter(ctx) {
    const footerEl = document.querySelector('main footer');
    if (!footerEl) return;
    const { escapeHTML, resolveUrl } = PortalUI;
    const isNp = window.PortalI18n && PortalI18n.getLang() === 'np';
    const termsHref = resolveUrl('terms.html', ctx.basePath);
    const privacyHref = resolveUrl('privacy.html', ctx.basePath);

    footerEl.className = 'mt-10 pt-6 border-t border-slate-200 text-xs text-slate-500 flex flex-wrap justify-between items-center gap-3';
    footerEl.innerHTML = `
      <span>&copy; 2026 ${isNp ? 'Inside Nepal ज्ञान पोर्टल' : 'Inside Nepal Knowledge Portal'}.</span>
      <nav aria-label="Legal and privacy" class="flex flex-wrap items-center gap-3">
        <a href="${escapeHTML(termsHref)}" class="hover:text-emerald-700 font-medium">${isNp ? 'नियम तथा सर्तहरू' : 'Terms &amp; Conditions'}</a>
        <span class="text-slate-300">&bull;</span>
        <a href="${escapeHTML(privacyHref)}" class="hover:text-emerald-700 font-medium">${isNp ? 'गोपनीयता र कुकी' : 'Privacy &amp; Cookies'}</a>
        <span class="text-slate-300">&bull;</span>
        <button type="button" data-open-cookie-settings class="hover:text-emerald-700 font-medium underline">${isNp ? 'कुकी सेटिङ' : 'Cookie Settings'}</button>
      </nav>
    `;
  }

  function refreshShell(overrideCtx = {}) {
    const ctx = { ...getContext(), ...overrideCtx };
    const headerMount = document.getElementById('portal-header');
    if (headerMount) {
      clearActiveStates(headerMount, '.topic-tab.active');
      headerMount.innerHTML = buildHeaderHTML(ctx);
      headerMount.querySelectorAll('.lang-switch-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (window.PortalI18n) PortalI18n.setLang(btn.getAttribute('data-lang'));
        });
      });
    }
    renderSidebar(ctx);
    setupGlobalSearch(ctx);
    setupMobileDrawer();
    renderTOC();
    renderPrevNext(ctx);
    renderFooter(ctx);
    if (window.PortalI18n) PortalI18n.applyDOMTranslations();
  }

  function remountAll() {
    const ctx = getContext();
    mountCurrentPage(ctx);
    refreshShell(ctx);
    if (window.PortalConsent) PortalConsent.refreshUI();
  }

  function initPortal() {
    const ctx = getContext();
    mountCurrentPage(ctx);
    refreshShell(ctx);
    setupSoftRouter();
  }

  window.PortalShell = {
    refresh: refreshShell,
    remount: remountAll,
    renderTOC,
    renderPrevNext: (id) => renderPrevNext({ ...getContext(), activeItemId: id })
  };

  document.addEventListener('DOMContentLoaded', initPortal);
})();
