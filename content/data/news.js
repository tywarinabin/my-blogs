// content/data/news.js
// Technical news & ecosystem updates.
// Note: Any item without a `tags` array (or empty `tags: []`) automatically receives tag `others`.

PortalRegistry.register([
  {
    id: 'nepal-telecom-guide-foreigners',
    title: 'Nepal Telecom Report for Foreigners: SIM, Recharge, Data & Voice Packs, Night Plans & USSD Codes',
    excerpt: 'Special report explaining how Nepali telecommunications work for tourists: NTC (Namaste) vs Ncell tourist SIMs/eSIMs, recharge methods, data/voice/night packs, PAYG rates, and balance check codes.',
    category: 'news',
    docType: 'Special Report',
    region: 'Nepal / Global',
    lastVerified: 'Dec 2026',
    date: 'Dec 29, 2026',
    readTime: '8 min read',
    tags: ['telecom', 'ntc', 'ncell', 'sim-card', 'tourist-guide', 'data-plans'],
    featured: true,
    url: 'content/docs/nepal-telecom-guide-foreigners.html'
  },
  {
    id: 'np-dns-tls-best-practices-2026',
    title: 'Technical Note: Optimizing TLS & DNS Propagation for .np Domains',
    excerpt: 'Practical DNSSEC, Cloudflare CNAME flattening, and GitHub Pages apex-vs-subdomain configuration notes for Nepali webmasters.',
    category: 'news',
    docType: 'Tech News',
    region: 'Nepal / Global',
    lastVerified: 'Dec 2026',
    date: 'Dec 26, 2026',
    readTime: '4 min read',
    tags: ['dns', '.np', 'tls'],
    url: 'blog.html?id=np-dns-tls-best-practices-2026',
    content: `
      <p>Sites hosted on <code>.com.np</code> and <code>.org.np</code> often encounter slow propagation or mixed HTTPS behavior when transitioning to static hosts like GitHub Pages or Cloudflare Pages.</p>
      <h2>Recommended DNS Setup</h2>
      <ul>
        <li>Use a subdomain like <code>blog.yourdomain.com.np</code> with a clean <code>CNAME</code> record pointing to <code>&lt;username&gt;.github.io</code>.</li>
        <li>Wait for <code>SOA</code> and <code>NS</code> propagation (often 4–24 hours on local resolvers) before enabling Enforce HTTPS.</li>
        <li>Verify resolution globally with <code>dig +trace</code> or <code>1.1.1.1</code> / <code>8.8.8.8</code>.</li>
      </ul>
    `
  },
  {
    id: 'nepal-dev-ecosystem-digest',
    title: 'Global Nepali Developer Ecosystem: General Tech Digest',
    excerpt: 'Summary of developer infrastructure trends: local cloud adoption, remote engineering pipelines, and open-source documentation.',
    category: 'news',
    docType: 'News',
    region: 'Nepal / Global',
    lastVerified: 'Dec 2026',
    date: 'Dec 26, 2026',
    readTime: '3 min read',
    // Intentionally omitted tags to exercise automatic fallback to ['others']
    url: 'blog.html?id=nepal-dev-ecosystem-digest',
    content: `
      <p>Across Kathmandu, Pokhara, Lalitpur, and the global Nepali diaspora, software teams increasingly rely on standardized documentation, automated CI/CD, and multi-currency remote billing workflows.</p>
      <h2>Key Engineering Focus Areas</h2>
      <ul>
        <li>Clean static knowledge portals optimized for both search engines and AI citation systems.</li>
        <li>Reliable webhook retry queues for local payment gateways.</li>
        <li>Compliant USD export invoicing and cross-border remote contracting.</li>
      </ul>
    `
  }
]);
