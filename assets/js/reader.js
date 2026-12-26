// assets/js/reader.js
// Decoupled dynamic reader for blog.html (?id=slug or #slug).

(function () {
  function getRequestedId() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id') || window.location.hash.substring(1) || 'the-future-of-liquid-ui-design';
  }

  function injectArticleSchema(item, cat) {
    const cfg = window.SITE_CONFIG || {};
    const domain = cfg.domain || 'https://blog.nabin-tiwari.com.np';
    const canonicalUrl = `${domain}/blog.html?id=${encodeURIComponent(item.id)}`;

    const canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);
    const descEl = document.head.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', item.excerpt);

    const existing = document.getElementById('dynamic-article-ld');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = 'dynamic-article-ld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Portal', item: `${domain}/` },
            { '@type': 'ListItem', position: 2, name: cat.name, item: `${domain}/section.html?cat=${encodeURIComponent(cat.id)}` },
            { '@type': 'ListItem', position: 3, name: item.title, item: canonicalUrl }
          ]
        },
        {
          '@type': 'Article',
          headline: item.title,
          description: item.excerpt,
          inLanguage: 'en',
          datePublished: item.date,
          dateModified: item.lastVerified || item.date,
          author: { '@type': 'Person', name: cfg.author || 'Nabin Tiwari' },
          publisher: { '@type': 'Organization', '@id': `${domain}/#organization`, name: cfg.name || 'Inside Nepal' },
          mainEntityOfPage: canonicalUrl
        }
      ]
    });
    document.head.appendChild(script);
  }

  function renderArticle(slug) {
    const item = PortalRegistry.getById(slug) || PortalRegistry.getAll()[0];
    const titleEl = document.getElementById('blog-title');
    const breadCat = document.getElementById('blog-breadcrumb-cat');
    const breadTitle = document.getElementById('blog-breadcrumb-title');
    const catBadge = document.getElementById('blog-category');
    const dateEl = document.getElementById('blog-date');
    const readTimeEl = document.getElementById('blog-read-time');
    const tagsEl = document.getElementById('blog-tags');
    const imgWrap = document.getElementById('blog-image-wrap');
    const imgEl = document.getElementById('blog-image');
    const contentEl = document.getElementById('blog-content');
    const relatedEl = document.getElementById('related-posts');

    if (!item) {
      document.body.removeAttribute('data-item-id');
      if (titleEl) titleEl.textContent = 'Entry Not Found';
      if (breadTitle) breadTitle.textContent = 'Not Found';
      if (tagsEl) tagsEl.innerHTML = '';
      if (imgWrap) imgWrap.classList.add('hidden');
      if (contentEl) {
        contentEl.innerHTML = `
          <div class="portal-card p-8 text-center text-slate-500">
            <i class="fas fa-file-circle-question text-2xl mb-2 text-slate-400"></i>
            <p class="font-semibold text-slate-700">No matching article or guide available.</p>
            <a href="categories.html" class="mt-3 portal-btn-outline text-xs px-3.5 py-1.5">Browse Directory</a>
          </div>
        `;
      }
      if (relatedEl) PortalUI.renderItems('related-posts', [], { basePath: '.' });
      return;
    }

    const cat = PortalRegistry.getCategoryMeta(item.category);
    const { escapeHTML, sectionUrl } = PortalUI;

    document.body.setAttribute('data-section', cat.id);
    document.body.setAttribute('data-item-id', item.id);
    document.title = `${item.title} — Inside Nepal`;

    if (titleEl) titleEl.textContent = item.title;
    if (breadTitle) breadTitle.textContent = item.title;
    if (breadCat) {
      breadCat.textContent = cat.shortName;
      breadCat.href = sectionUrl(cat.id, '.');
    }
    if (catBadge) {
      catBadge.className = `px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${cat.bgClass} ${cat.textClass} border ${cat.borderClass}`;
      catBadge.textContent = `${cat.shortName} • ${item.docType}`;
    }
    if (dateEl) dateEl.textContent = item.lastVerified || item.date;
    if (readTimeEl) readTimeEl.textContent = item.readTime;
    if (tagsEl) {
      tagsEl.innerHTML = item.tags.map(t =>
        `<a href="categories.html?tag=${encodeURIComponent(t)}" class="px-2.5 py-0.5 text-xs font-medium rounded bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200">#${escapeHTML(t)}</a>`
      ).join('');
    }
    if (imgWrap && imgEl) {
      if (item.image) {
        imgEl.src = item.image;
        imgEl.alt = item.title;
        imgWrap.classList.remove('hidden');
      } else {
        imgWrap.classList.add('hidden');
      }
    }
    if (contentEl) {
      contentEl.innerHTML = item.content || `<p>${escapeHTML(item.excerpt)}</p>`;
    }

    injectArticleSchema(item, cat);

    if (relatedEl) {
      const related = PortalRegistry.getAll()
        .filter(other => other.id !== item.id)
        .sort((a, b) => (a.category === item.category ? -1 : 1) - (b.category === item.category ? -1 : 1))
        .slice(0, 3);
      PortalUI.renderItems('related-posts', related, { basePath: '.' });
    }
  }

  window.PortalReader = {
    mount() {
      renderArticle(getRequestedId());
    }
  };

  window.addEventListener('hashchange', () => {
    if (document.body.getAttribute('data-page') === 'reader') {
      renderArticle(getRequestedId());
      if (window.PortalShell) window.PortalShell.refresh();
    }
  });
})();
