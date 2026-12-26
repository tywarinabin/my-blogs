// content/data/docs.js
// Technical documentation, ISP/infrastructure troubleshooting, and engineering references.

PortalRegistry.register([
  {
    id: 'nepal-tech-issues-faq',
    title: 'Nepal Tech Issues & Infrastructure Troubleshooting Hub',
    excerpt: 'Technical reference covering ISP DNS caching, CDN routing latency, local payment gateway webhooks, and SMS/OTP delivery workarounds.',
    category: 'docs',
    docType: 'Tech Doc',
    region: 'Nepal',
    lastVerified: 'Dec 2026',
    date: 'Dec 26, 2026',
    readTime: '8 min read',
    tags: ['isp', 'dns', 'cdn', 'webhooks', 'troubleshooting'],
    featured: true,
    url: 'content/docs/nepal-tech-issues-faq.html'
  },
  {
    id: 'portal-modular-architecture',
    title: 'Portal Architecture: Adding Blogs, Docs, News & Achievements',
    excerpt: 'Reference guide for extending this decoupled static portal—content folders, registry modules, default "others" tagging, and SEO/AI citation files.',
    category: 'docs',
    docType: 'Architecture',
    region: 'Global',
    lastVerified: 'Dec 2026',
    date: 'Dec 26, 2026',
    readTime: '5 min read',
    tags: ['architecture', 'documentation', 'seo', 'static-site'],
    url: 'blog.html?id=portal-modular-architecture',
    content: `
      <p>This portal uses a loosely coupled static architecture under <code>assets/</code> and <code>content/</code> so new blogs, technical docs, news updates, or achievements can be added without duplicating HTML or CSS.</p>
      <h2>Folder Structure</h2>
      <ul>
        <li><code>assets/css/portal.css</code> — Single consolidated stylesheet.</li>
        <li><code>assets/js/config.js</code> — Site metadata and section definitions (<code>CONTENT_TYPES</code>).</li>
        <li><code>assets/js/registry.js</code> — Normalization engine (automatically assigns <code>others</code> when tags are omitted).</li>
        <li><code>content/data/*.js</code> — Per-type registries (<code>blogs.js</code>, <code>docs.js</code>, <code>news.js</code>, <code>achievements.js</code>, etc.).</li>
      </ul>
      <h2>Adding a New Entry</h2>
      <ol>
        <li>Open the matching data file under <code>content/data/</code> (e.g., <code>content/data/news.js</code>).</li>
        <li>Add a new object with <code>id</code>, <code>title</code>, <code>excerpt</code>, <code>category</code>, and optional <code>tags</code>.</li>
        <li>Provide either inline <code>content</code> (renders on <code>blog.html?id=your-id</code>) or point <code>url</code> to a dedicated HTML page in <code>content/&lt;type&gt;/</code> for maximum SEO and AI citation visibility.</li>
      </ol>
      <div class="doc-callout">
        <strong>Automatic Tag Fallback:</strong> Any item (such as news) published without tags is automatically normalized to <code>tags: ['others']</code>.
      </div>
    `
  }
]);
