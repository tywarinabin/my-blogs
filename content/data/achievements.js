// content/data/achievements.js
// Milestones, certifications, project launches, and recognition entries.
// Drop new achievement objects here anytime without modifying HTML or CSS.

PortalRegistry.register([
  {
    id: 'global-nepal-knowledge-portal-launch',
    title: 'Launch of Global Nepal Tech, Culture & Registration Portal',
    excerpt: 'Expanded blog.nabin-tiwari.com.np into a modular, citation-ready knowledge hub serving Nepali developers, founders, and diaspora worldwide.',
    category: 'achievements',
    docType: 'Milestone',
    region: 'Nepal / Global',
    lastVerified: 'Dec 2026',
    date: 'Dec 26, 2026',
    readTime: '2 min read',
    tags: ['milestone', 'portal', 'open-knowledge'],
    url: 'blog.html?id=global-nepal-knowledge-portal-launch',
    content: `
      <p>In December 2026, <strong>Inside Nepal</strong> transitioned into a modular, zero-build knowledge portal on <code>blog.nabin-tiwari.com.np</code>.</p>
      <h2>Key Architectural Deliverables</h2>
      <ul>
        <li>Decoupled content registries under <code>content/data/</code> for Guides, Tech Docs, News, Culture, Research, Blogs, and Achievements.</li>
        <li>Structured SEO and AI citation metadata (JSON-LD, canonical URLs, <code>sitemap.xml</code>, <code>llms.txt</code>).</li>
        <li>Verified step-by-step Nepal workflows for <code>.com.np</code> domains, OCR IT company setup, and global payments.</li>
      </ul>
    `
  }
]);
