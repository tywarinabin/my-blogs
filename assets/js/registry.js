// assets/js/registry.js
// Loosely coupled content registry. Content modules under content/data/*.js call
// PortalRegistry.register(...) without touching layout or rendering logic.

(function () {
  const items = [];
  const byId = new Map();

  function normalizeTags(rawTags) {
    const defaultTag = (window.SITE_CONFIG && window.SITE_CONFIG.defaultTag) || 'others';
    if (!Array.isArray(rawTags)) return [defaultTag];
    const cleaned = rawTags
      .map(tag => String(tag || '').trim().toLowerCase())
      .filter(Boolean);
    return cleaned.length ? Array.from(new Set(cleaned)) : [defaultTag];
  }

  function normalizeItem(raw) {
    if (!raw || !raw.id || !raw.title) return null;
    const typeId = (window.CONTENT_TYPES && window.CONTENT_TYPES[raw.category]) ? raw.category : 'blogs';
    return {
      id: String(raw.id).trim(),
      title: String(raw.title).trim(),
      excerpt: String(raw.excerpt || '').trim(),
      category: typeId,
      docType: String(raw.docType || 'Article').trim(),
      region: String(raw.region || 'Global').trim(),
      lastVerified: String(raw.lastVerified || raw.date || '').trim(),
      date: String(raw.date || '').trim(),
      readTime: String(raw.readTime || '—').trim(),
      tags: normalizeTags(raw.tags),
      featured: Boolean(raw.featured),
      image: raw.image || '',
      url: raw.url ? String(raw.url).trim() : `blog.html?id=${encodeURIComponent(raw.id)}`,
      openInNewTab: Boolean(raw.openInNewTab),
      content: raw.content || ''
    };
  }

  function register(list) {
    if (!Array.isArray(list)) return;
    list.forEach(raw => {
      const item = normalizeItem(raw);
      if (!item) return;
      if (byId.has(item.id)) {
        const idx = items.findIndex(entry => entry.id === item.id);
        if (idx !== -1) items[idx] = item;
      } else {
        items.push(item);
      }
      byId.set(item.id, item);
    });
  }

  function getAll() {
    return items.slice();
  }

  function getById(id) {
    return byId.get(String(id || '').trim()) || null;
  }

  function getByCategory(categoryId) {
    if (!categoryId || categoryId === 'all') return getAll();
    return items.filter(item => item.category === categoryId);
  }

  function getFeatured(limit = 4) {
    const featured = items.filter(item => item.featured);
    return (featured.length ? featured : items).slice(0, limit);
  }

  function search(query, categoryId = 'all', tagFilter = 'all') {
    let pool = getByCategory(categoryId);
    if (tagFilter && tagFilter !== 'all') {
      const targetTag = tagFilter.toLowerCase();
      pool = pool.filter(item => item.tags.includes(targetTag));
    }
    const q = String(query || '').trim().toLowerCase();
    if (!q) return pool;
    return pool.filter(item => {
      const haystack = [
        item.title,
        item.excerpt,
        item.docType,
        item.region,
        item.category,
        ...item.tags
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }

  function getAllTags(categoryId = 'all') {
    const counts = new Map();
    getByCategory(categoryId).forEach(item => {
      item.tags.forEach(tag => counts.set(tag, (counts.get(tag) || 0) + 1));
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag, count]) => ({ tag, count }));
  }

  function getCategoryMeta(categoryId) {
    const types = window.CONTENT_TYPES || {};
    return types[categoryId] || types.blogs || {
      id: 'blogs',
      name: 'Blogs',
      shortName: 'Blogs',
      icon: 'fa-pen-nib',
      textClass: 'text-indigo-700',
      bgClass: 'bg-indigo-50',
      borderClass: 'border-indigo-300',
      description: ''
    };
  }

  window.PortalRegistry = {
    register,
    getAll,
    getById,
    getByCategory,
    getFeatured,
    search,
    getAllTags,
    getCategoryMeta
  };
})();
