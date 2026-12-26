// assets/js/config.js
// Central site metadata and extensible content-type definitions.
// Add a new content type key here (e.g. 'news', 'achievements') and it automatically
// appears in navigation, left sidebar, section hubs, and directory filters.

window.SITE_CONFIG = {
  name: 'Inside Nepal',
  tagline: 'Nepal Tech, Culture & Knowledge Portal',
  domain: 'https://blog.nabin-tiwari.com.np',
  author: 'Nabin Tiwari',
  editorialPolicy: 'Technical, Registration & Cultural Reference',
  defaultTag: 'others'
};

window.CONTENT_TYPES = {
  guides: {
    id: 'guides',
    name: 'Help & Registration Guides',
    shortName: 'Help & Guides',
    icon: 'fa-compass',
    textClass: 'text-emerald-700',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-300',
    folder: 'content/docs/',
    description: 'Step-by-step procedural guides for .com.np domain registration, IT company setup at OCR, PAN/VAT compliance, and global developer payments.',
    overviewPoints: [
      'Free .com.np / .org.np / .edu.np registration, DNS & GitHub Pages setup',
      'IT company registration at OCR, IRD PAN/VAT & local compliance',
      'USD prepaid cards, cloud billing & SWIFT inward remittance workflows'
    ]
  },
  docs: {
    id: 'docs',
    name: 'Technical Documentation',
    shortName: 'Tech Docs',
    icon: 'fa-book',
    textClass: 'text-blue-700',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-300',
    folder: 'content/docs/',
    description: 'Engineering references, Nepal ISP/DNS troubleshooting, webhook integration notes, and portal architecture documentation.',
    overviewPoints: [
      'ISP DNS caching, CDN edge routing & gateway callback troubleshooting',
      'Static portal architecture, security hardening & AI/SEO discoverability',
      'Reusable system checklists for Nepali and global engineering teams'
    ]
  },
  news: {
    id: 'news',
    name: 'Tech News & Updates',
    shortName: 'Tech News',
    icon: 'fa-newspaper',
    textClass: 'text-sky-700',
    bgClass: 'bg-sky-50',
    borderClass: 'border-sky-300',
    folder: 'content/news/',
    description: 'Technical news, platform updates, regulatory tech circulars, and developer ecosystem developments relevant to Nepal.',
    overviewPoints: [
      'Infrastructure, domain registry & cloud availability updates',
      'Payment rails, developer tooling & ecosystem releases (untagged items default to "others")'
    ]
  },
  culture: {
    id: 'culture',
    name: 'Culture & Heritage',
    shortName: 'Culture',
    icon: 'fa-landmark',
    textClass: 'text-amber-700',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-300',
    folder: 'content/culture/',
    description: 'Nepali cultural traditions, festivals, 50 Hindu rituals, and sacred temple heritage structured for global and diaspora audiences.',
    overviewPoints: [
      'Nepali Hindu rituals, family pujas & life-cycle observances',
      'Major festival calendars, cultural etiquette & sacred architecture'
    ]
  },
  research: {
    id: 'research',
    name: 'Research & Playbooks',
    shortName: 'Research',
    icon: 'fa-flask',
    textClass: 'text-violet-700',
    bgClass: 'bg-violet-50',
    borderClass: 'border-violet-300',
    folder: 'research/',
    description: 'In-depth engineering playbooks, AWS VPC cloud networking guides, remote developer career strategies, and operational case studies.',
    overviewPoints: [
      'Part-time & freelance remote engineering playbook for Nepali developers',
      'AWS VPC CIDR subnetting, routing tables & security isolation',
      'AI/AGI evaluations and local supply-chain distribution studies'
    ]
  },
  blogs: {
    id: 'blogs',
    name: 'Blogs & Stories',
    shortName: 'Blogs',
    icon: 'fa-pen-nib',
    textClass: 'text-indigo-700',
    bgClass: 'bg-indigo-50',
    borderClass: 'border-indigo-300',
    folder: 'content/blogs/',
    description: 'Essays and practical notes across UI engineering, travel logs, culinary craft, and minimalist systems.',
    overviewPoints: [
      'Liquid UI & modern static web engineering essays',
      'Travel itineraries, foundational recipes & focused workspace habits'
    ]
  },
  achievements: {
    id: 'achievements',
    name: 'Achievements & Milestones',
    shortName: 'Achievements',
    icon: 'fa-trophy',
    textClass: 'text-rose-700',
    bgClass: 'bg-rose-50',
    borderClass: 'border-rose-300',
    folder: 'content/achievements/',
    description: 'Verified project launches, technical certifications, open-source releases, and portal milestones.',
    overviewPoints: [
      'Platform launches, open-source deliverables & community impact milestones',
      'Structured archive ready for adding new achievements anytime'
    ]
  }
};
