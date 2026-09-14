// categories.js
// Single source of truth for categories and post listings.

const categories = {
  tech: {
    id: 'tech',
    name: 'Technology',
    slug: 'tech',
    color: 'blue',
    textClass: 'text-blue-600',
    badgeClass: 'text-blue-500',
    bgClass: 'bg-blue-100',
    borderClass: 'border-blue-400',
    gradient: 'from-blue-600 to-cyan-600',
    icon: 'fa-laptop-code',
    description: 'Code, gadgets, and digital futures.'
  },
  travel: {
    id: 'travel',
    name: 'Travel',
    slug: 'travel',
    color: 'green',
    textClass: 'text-green-600',
    badgeClass: 'text-green-500',
    bgClass: 'bg-green-100',
    borderClass: 'border-green-400',
    gradient: 'from-green-600 to-emerald-600',
    icon: 'fa-plane',
    description: 'Adventures around the globe.'
  },
  food: {
    id: 'food',
    name: 'Food',
    slug: 'food',
    color: 'orange',
    textClass: 'text-orange-600',
    badgeClass: 'text-orange-500',
    bgClass: 'bg-orange-100',
    borderClass: 'border-orange-400',
    gradient: 'from-orange-600 to-amber-600',
    icon: 'fa-hamburger',
    description: 'Culinary delights and recipes.'
  },
  lifestyle: {
    id: 'lifestyle',
    name: 'Lifestyle',
    slug: 'lifestyle',
    color: 'pink',
    textClass: 'text-pink-600',
    badgeClass: 'text-pink-500',
    bgClass: 'bg-pink-100',
    borderClass: 'border-pink-400',
    gradient: 'from-pink-600 to-rose-600',
    icon: 'fa-camera-retro',
    description: 'Daily aesthetics and personal growth.'
  },
  research: {
    id: 'research',
    name: 'Research',
    slug: 'research',
    color: 'violet',
    textClass: 'text-violet-600',
    badgeClass: 'text-violet-500',
    bgClass: 'bg-violet-100',
    borderClass: 'border-violet-400',
    gradient: 'from-violet-600 to-purple-600',
    icon: 'fa-flask',
    description: 'Focused studies and analytical notes.'
  }
};


const posts = [
  {
    id: 'the-future-of-liquid-ui-design',
    title: 'The Future of Liquid UI Design',
    excerpt: 'Exploring how organic shapes and fluid animations are changing the way we interact with web interfaces today.',
    category: 'tech',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop',
    date: 'Aug 21, 2026',
    readTime: '5 min read',
    url: 'blog.html#the-future-of-liquid-ui-design'
  },
  {
    id: 'lost-in-the-maldives',
    title: 'Lost in the Maldives',
    excerpt: 'A vivid journey through crystal clear waters and white sandy beaches. Finding peace in isolation.',
    category: 'travel',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop',
    date: 'Aug 18, 2026',
    readTime: '4 min read',
    url: 'blog.html#lost-in-the-maldives'
  },
  {
    id: 'temples-of-nepal-to-visit',
    title: 'Temples of Nepal to Visit',
    excerpt: 'A curated guide to Nepal\'s most sacred and picturesque Hindu temples worth visiting across the country.',
    category: 'travel',
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=600&h=400&fit=crop',
    date: 'Aug 30, 2026',
    readTime: '6 min read',
    url: 'travel/temples.html'
  },
  {
    id: 'mastering-the-perfect-pasta',
    title: 'Mastering the Perfect Pasta',
    excerpt: 'Secrets passed down from generations to make the perfect al dente pasta from scratch.',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&h=400&fit=crop',
    date: 'Aug 15, 2026',
    readTime: '4 min read',
    url: 'blog.html#mastering-the-perfect-pasta'
  },
  {
    id: 'minimalist-living-space',
    title: 'Minimalist Living Space',
    excerpt: 'How letting go of physical things gave me more space to breathe and focus on what matters.',
    category: 'lifestyle',
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&h=400&fit=crop',
    date: 'Aug 12, 2026',
    readTime: '3 min read',
    url: 'blog.html#minimalist-living-space'
  },
  {
    id: 'ddc-outlet',
    title: 'DDC Outlet',
    excerpt: 'A focused study on distribution, design, and delivery dynamics behind the DDC outlet model.',
    category: 'research',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    date: 'Aug 28, 2026',
    readTime: '4 min read',
    url: 'research/ddc-outlet.html'
  }
  ,
  {
    id: 'nepal-hindu-ritual-reference01',
    title: 'NEPAL HINDU RITUAL REFERENCE01',
    excerpt: 'Fifty pujas, festivals, family programs, and life-cycle observances connected to Nepali Hindu practice.',
    category: 'research',
    image: 'https://picsum.photos/seed/nepal-ritual/600/400',
    date: 'Aug 30, 2026',
    readTime: '—',
    url: 'https://pujaatlas-qvxwqccg.manus.space?title=NEPAL%20HINDU%20RITUAL%20REFERENCE01&excerpt=Fifty%20pujas%2C%20festivals%2C%20family%20programs%2C%20and%20life-cycle%20observances%20connected%20to%20Nepali%20Hindu%20practice.&source=https%3A%2F%2Fpujaatlas-qvxwqccg.manus.space%2Fsources'
  },
  {
    id: 'remote-work-guide-nepal',
    title: 'The Part-Time Remote Playbook for Nepali Developers',
    excerpt: 'A working guide to finding legitimate part-time and freelance work in .NET, Angular and Azure.',
    category: 'research',
    image: 'https://images.unsplash.com/photo-1542314831-c53cd3816124?w=600&h=400&fit=crop',
    date: 'Aug 2026',
    readTime: '15 min read',
    url: 'research/marketnepal.html'
  },
  {
    id: 'future-of-agi',
    title: 'The Future of AGI',
    excerpt: 'Delving into the possibilities and challenges of building Artificial General Intelligence.',
    category: 'research',
    image: 'https://picsum.photos/seed/agi/600/400',
    date: 'Sep 1, 2026',
    readTime: '6 min read',
    url: 'research/agi.html'
  },
  {
    id: 'vpc-cloud-networking',
    title: 'Understanding VPC: Cloud Networking Fundamentals',
    excerpt: 'A comprehensive guide to Virtual Private Cloud architecture, networking concepts, and best practices for secure cloud infrastructure.',
    category: 'research',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
    date: 'Sep 14, 2026',
    readTime: '8 min read',
    url: 'research/vpc.html'
  }
];

function getCategory(id) {
  return categories[id] || categories.tech;
}

function getPostsByCategory(categoryId) {
  if (categoryId === 'all') return posts;
  return posts.filter(post => post.category === categoryId);
}

function createCardHTML(post, options = {}) {
  const cat = getCategory(post.category);
  const isExternal = /^https?:\/\//.test(post.url);
  const openInNewTab = !!post.openInNewTab;
  const linkAttrs = (isExternal || openInNewTab) ? ' target="_blank" rel="noopener noreferrer"' : '';
  const showDate = options.showDate !== false;
  const layout = options.layout || 'grid';

  if (layout === 'list') {
    return `
      <article class="glass-card p-6 flex flex-col md:flex-row gap-6 items-center relative group">
        <a href="${post.url}" class="absolute inset-0 z-10"${linkAttrs}><span class="sr-only">Read article</span></a>
        <img src="${post.image}" class="w-full md:w-64 h-48 object-cover rounded-xl" alt="${cat.name}">
        <div class="flex-1">
          <span class="text-xs font-bold ${cat.badgeClass} uppercase tracking-wider">${cat.name}</span>
          <h3 class="text-2xl font-bold mb-2 mt-1">${post.title}</h3>
          <p class="text-slate-500 mb-4">${post.excerpt}</p>
          <a href="${post.url}" class="${cat.textClass} font-semibold hover:underline relative z-20"${linkAttrs}>Read Article</a>
        </div>
      </article>
    `;
  }

  return `
    <article class="glass-card overflow-hidden group blog-item relative" data-category="${post.category}">
      <a href="${post.url}" class="absolute inset-0 z-10"${linkAttrs}><span class="sr-only">Read article</span></a>
      <div class="h-48 bg-slate-200 overflow-hidden relative">
        <img src="${post.image}" alt="${cat.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
        <div class="absolute top-4 left-4">
          <span class="category-badge ${cat.bgClass} ${cat.textClass}">
            <i class="fas ${cat.icon}"></i>
            ${cat.name}
          </span>
        </div>
      </div>
      <div class="p-6">
        <h3 class="text-xl font-bold mt-2 mb-3 group-hover:${cat.textClass} transition-colors duration-300">${post.title}</h3>
        <p class="text-slate-500 text-sm mb-4 line-clamp-2">${post.excerpt}</p>
        ${showDate ? `<div class="flex items-center justify-between text-xs text-slate-400 mb-3">
          <span class="flex items-center"><i class="far fa-calendar mr-2"></i> ${post.date}</span>
          <span class="flex items-center"><i class="far fa-clock mr-2"></i> ${post.readTime}</span>
        </div>` : ''}
        <div class="flex items-center justify-between border-t border-slate-100 pt-4">
          <span class="text-xs text-slate-400 uppercase tracking-wide">Read More</span>
          <div class="w-10 h-10 rounded-full ${cat.bgClass} ${cat.textClass} flex items-center justify-center group-hover:scale-110 transition-transform">
            <i class="fas fa-arrow-right"></i>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderBlogGrid(containerId, categoryId = 'all', options = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const filtered = getPostsByCategory(categoryId);
  container.innerHTML = filtered.map(post => createCardHTML(post, options)).join('');
}

function renderCategoryPage(containerId, categoryId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const filtered = getPostsByCategory(categoryId);
  container.innerHTML = filtered.map(post => createCardHTML(post, { layout: 'list' })).join('');
}

function renderCategoryCards(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const sorted = Object.values(categories);
  container.innerHTML = sorted.map(cat => `
    <a href="${cat.slug}.html" class="glass-card p-6 flex flex-col items-center text-center group">
      <div class="w-16 h-16 rounded-2xl ${cat.bgClass} ${cat.textClass} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
        <i class="fas ${cat.icon}"></i>
      </div>
      <h3 class="text-xl font-bold mb-2">${cat.name}</h3>
      <p class="text-sm text-slate-500">${cat.description}</p>
    </a>
  `).join('');
}

function renderLatestPosts(containerId, count = 3) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = posts.slice(0, count).map(post => createCardHTML(post, { showDate: true })).join('');
}
