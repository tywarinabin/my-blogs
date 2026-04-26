// Blog data (same as script.js)
const blogData = [
    {
        id: 1,
        title: "Exploring the Hidden Temples of Kathmandu Valley",
        excerpt: "A journey through the lesser-known spiritual sites that hold centuries of history and culture.",
        image: "https://images.unsplash.com/photo-1547996167-8d47df8e304c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        date: "June 15, 2023",
        readTime: "5 min read",
        category: "Culture",
        featured: true,
        content: `
            <p class="text-xl text-gray-700 mb-8 leading-relaxed">The Kathmandu Valley is renowned for its UNESCO World Heritage sites, but beyond these famous landmarks lie countless hidden temples that tell equally compelling stories of Nepal's rich spiritual heritage.</p>

            <h2 class="text-3xl font-bold text-gray-900 mb-4 mt-12">The Journey Begins</h2>
            <p class="mb-6">As dawn breaks over the valley, the air fills with the scent of incense and the sound of morning prayers. These lesser-known temples, tucked away in narrow alleyways and atop quiet hills, offer a more intimate glimpse into the daily spiritual practices of Kathmandu's residents.</p>

            <blockquote class="border-l-4 border-purple-600 pl-6 my-8 italic text-gray-700 bg-purple-50 py-4 rounded-r-lg">
                "In the quietest places, we find the loudest truths. These hidden temples speak volumes about the enduring faith of the Nepali people."
            </blockquote>

            <h2 class="text-3xl font-bold text-gray-900 mb-4 mt-12">Sacred Architecture</h2>
            <p class="mb-6">Each temple showcases unique architectural elements - from intricate wood carvings depicting ancient deities to stone sculptures that have weathered centuries of monsoons. The craftsmanship reflects the dedication of artisans who viewed their work as both art and devotion.</p>

            <h2 class="text-3xl font-bold text-gray-900 mb-4 mt-12">Living Traditions</h2>
            <p class="mb-6">What makes these temples truly special is how they remain integral to community life. Unlike tourist-heavy sites, here you'll witness authentic rituals, meet local priests, and observe how ancient practices continue to thrive in modern times.</p>

            <p class="mb-6">Visiting these hidden gems requires patience, respect, and often a local guide who knows the winding paths. But the reward is an unforgettable journey into the heart of Nepali spirituality, away from the crowds and closer to the soul of Kathmandu.</p>
        `
    },
    {
        id: 2,
        title: "Trekking the Annapurna Circuit: A Complete Guide",
        excerpt: "Everything you need to know before embarking on one of the world's most famous treks.",
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        date: "June 10, 2023",
        readTime: "8 min read",
        category: "Adventure",
        featured: true,
        content: `
            <p class="text-xl text-gray-700 mb-8 leading-relaxed">The Annapurna Circuit is considered one of the world's greatest trekking routes, offering diverse landscapes, rich culture, and breathtaking mountain views.</p>

            <h2 class="text-3xl font-bold text-gray-900 mb-4 mt-12">Planning Your Trek</h2>
            <p class="mb-6">The circuit typically takes 15-20 days to complete, covering approximately 160-230 km depending on your exact route. The best times to trek are during spring (March-May) and autumn (September-November) when the weather is most stable and views are clearest.</p>

            <h2 class="text-3xl font-bold text-gray-900 mb-4 mt-12">Essential Preparations</h2>
            <p class="mb-6">Physical fitness is crucial - start training at least 2-3 months before your trek. Focus on cardiovascular endurance and leg strength. Altitude acclimatization is equally important, so plan rest days wisely.</p>

            <blockquote class="border-l-4 border-purple-600 pl-6 my-8 italic text-gray-700 bg-purple-50 py-4 rounded-r-lg">
                "The mountains are calling, and I must go. But preparation is what separates adventure from misadventure."
            </blockquote>

            <h2 class="text-3xl font-bold text-gray-900 mb-4 mt-12">What to Pack</h2>
            <p class="mb-6">Pack smart and light. Essential items include: quality trekking boots, layered clothing for varying temperatures, a good sleeping bag, water purification tablets, and high-energy snacks. Don't forget your permits - TIMS card and Annapurna Conservation Area Permit are mandatory.</p>

            <h2 class="text-3xl font-bold text-gray-900 mb-4 mt-12">The Experience</h2>
            <p class="mb-6">Beyond the physical challenge, the Annapurna Circuit offers cultural immersion, from Buddhist monasteries to traditional villages. Each day brings new landscapes - from lush subtropical forests to arid high-altitude desert, culminating in the dramatic crossing of Thorong La Pass at 5,416 meters.</p>
        `
    },
    {
        id: 3,
        title: "The Art of Making Momos: A Nepali Culinary Tradition",
        excerpt: "Learn the secrets behind Nepal's favorite dumplings and their cultural significance.",
        image: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        date: "June 5, 2023",
        readTime: "6 min read",
        category: "Food",
        featured: true,
        content: `
            <p class="text-xl text-gray-700 mb-8 leading-relaxed">Momos are more than just dumplings in Nepal - they're a cultural phenomenon that brings people together across social and economic boundaries.</p>

            <h2 class="text-3xl font-bold text-gray-900 mb-4 mt-12">Origins and Cultural Significance</h2>
            <p class="mb-6">Originally introduced to Nepal by Tibetan immigrants, momos have evolved into a distinctly Nepali dish. Today, they're enjoyed everywhere from street corners to fine dining restaurants, reflecting Nepal's ability to embrace and transform cultural influences.</p>

            <h2 class="text-3xl font-bold text-gray-900 mb-4 mt-12">The Perfect Dough</h2>
            <p class="mb-6">The foundation of great momos lies in the dough - a simple mixture of flour and water, but the technique matters. The dough should be elastic yet thin enough to reveal the filling inside. Traditional cooks knead it by hand for at least 10 minutes to achieve the perfect consistency.</p>

            <blockquote class="border-l-4 border-purple-600 pl-6 my-8 italic text-gray-700 bg-purple-50 py-4 rounded-r-lg">
                "A good momo is a work of art - the pleats must be uniform, the filling generous but not excessive, and the wrapper tender yet strong enough to hold everything together."
            </blockquote>

            <h2 class="text-3xl font-bold text-gray-900 mb-4 mt-12">Filling Varieties</h2>
            <p class="mb-6">While chicken and buffalo remain traditional favorites, modern variations include vegetable, paneer, and even chocolate momos for dessert. The key is balancing spices - cumin, coriander, and ginger create the signature Nepali flavor profile.</p>

            <h2 class="text-3xl font-bold text-gray-900 mb-4 mt-12">Serving and Enjoying</h2>
            <p class="mb-6">Momos are traditionally served with a spicy tomato-based achaar (chutney). The ritual of eating momos is social - best enjoyed hot, straight from the steamer, surrounded by friends and family, creating memories one dumpling at a time.</p>
        `
    }
];

// Category color configuration
const categoryConfig = {
    'Culture': {
        bgClass: 'bg-purple-100',
        textClass: 'text-purple-700'
    },
    'Adventure': {
        bgClass: 'bg-orange-100',
        textClass: 'text-orange-700'
    },
    'Food': {
        bgClass: 'bg-green-100',
        textClass: 'text-green-700'
    },
    'Travel': {
        bgClass: 'bg-blue-100',
        textClass: 'text-blue-700'
    },
    'Lifestyle': {
        bgClass: 'bg-pink-100',
        textClass: 'text-pink-700'
    }
};

// Generate URL slug from title
function generateSlug(title) {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

// Get category icon
function getCategoryIcon(category) {
    const icons = {
        'Culture': 'fa-om',
        'Adventure': 'fa-hiking',
        'Food': 'fa-utensils',
        'Travel': 'fa-plane-departure',
        'Lifestyle': 'fa-heart'
    };
    return icons[category] || 'fa-bookmark';
}

// Get slug from URL hash
function getSlugFromURL() {
    // Try hash first (for GitHub Pages)
    const hash = window.location.hash.substring(1);
    if (hash) return hash;

    // Fallback to path (for Apache servers with .htaccess)
    const path = window.location.pathname;
    const match = path.match(/\/blog\/([^\/]+)/);
    return match ? match[1] : null;
}

// Find blog by slug
function findBlogBySlug(slug) {
    return blogData.find(blog => generateSlug(blog.title) === slug);
}

// Render blog post
function renderBlogPost() {
    const slug = getSlugFromURL();

    if (!slug) {
        showError();
        return;
    }

    const blog = findBlogBySlug(slug);

    if (!blog) {
        showError();
        return;
    }

    // Hide loading, show content
    document.getElementById('loadingState').classList.add('hidden');
    document.getElementById('breadcrumbs').classList.remove('hidden');
    document.getElementById('blogHeader').classList.remove('hidden');
    document.getElementById('blogImageContainer').classList.remove('hidden');
    document.getElementById('blogContent').classList.remove('hidden');
    document.getElementById('shareSection').classList.remove('hidden');
    document.getElementById('relatedPosts').classList.remove('hidden');

    // Set page title
    document.title = `${blog.title} - Inside Nabin`;

    // Render breadcrumbs
    const breadcrumbCategory = document.getElementById('breadcrumbCategory');
    breadcrumbCategory.innerHTML = `
        <a href="category.html?category=${blog.category}" class="text-gray-500 hover:text-purple-600 transition-colors">
            ${blog.category}
        </a>
    `;
    document.getElementById('breadcrumbTitle').textContent = blog.title;

    // Render category badge
    const config = categoryConfig[blog.category];
    const categoryBadge = document.getElementById('categoryBadge');
    categoryBadge.innerHTML = `
        <a href="category.html?category=${blog.category}" class="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-bold ${config.bgClass} ${config.textClass} hover:shadow-lg transition-all">
            <i class="fas ${getCategoryIcon(blog.category)} mr-2"></i>
            ${blog.category}
        </a>
    `;

    // Render header
    document.getElementById('blogTitle').textContent = blog.title;
    document.getElementById('blogDate').textContent = blog.date;
    document.getElementById('blogReadTime').textContent = blog.readTime;
    document.getElementById('blogCategoryMeta').textContent = blog.category;

    // Render image
    const blogImage = document.getElementById('blogImage');
    blogImage.src = blog.image;
    blogImage.alt = blog.title;

    // Render content
    document.getElementById('blogContent').innerHTML = blog.content;

    // Render related posts
    renderRelatedPosts(blog);
    setupShareMenu(blog);
}

// Show error state
function showError() {
    document.getElementById('loadingState').classList.add('hidden');
    document.getElementById('errorState').classList.remove('hidden');
}

// Render related posts
function renderRelatedPosts(currentBlog) {
    const relatedContainer = document.getElementById('relatedPostsContainer');
    relatedContainer.innerHTML = '';
    const relatedPosts = blogData
        .filter(blog => blog.id !== currentBlog.id && blog.category === currentBlog.category)
        .slice(0, 2);

    if (relatedPosts.length === 0) {
        // Show any other posts if no same-category posts
        const otherPosts = blogData.filter(blog => blog.id !== currentBlog.id).slice(0, 2);
        relatedPosts.push(...otherPosts);
    }

    relatedPosts.forEach(blog => {
        const slug = generateSlug(blog.title);
        const config = categoryConfig[blog.category];
        const card = document.createElement('div');
        card.className = 'group bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100';

        card.innerHTML = `
            <div class="mb-3">
                <span class="inline-flex items-center px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold ${config.bgClass} ${config.textClass}">
                    ${blog.category}
                </span>
            </div>
            <h3 class="text-sm sm:text-base font-bold text-gray-900 mb-2 line-clamp-2">
                    ${blog.title}
            </h3>
            <p class="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2 leading-relaxed">${blog.excerpt}</p>

            <div class="flex items-center gap-2 text-[11px] sm:text-xs text-gray-500 mb-4 pb-3 border-b border-gray-100 whitespace-nowrap overflow-hidden">
                <span class="truncate">${blog.date}</span>
                <span class="text-gray-300">|</span>
                <span class="truncate">${blog.readTime}</span>
            </div>

            <a href="blog.html#${slug}" class="inline-flex items-center justify-center w-full px-4 py-2.5 bg-purple-50 text-purple-700 border border-purple-200 text-xs sm:text-sm font-semibold rounded-lg hover:bg-purple-100 transition-colors">
                Read more
            </a>
        `;

        relatedContainer.appendChild(card);
    });
}

function setupShareMenu(blog) {
    const toggleBtn = document.getElementById('shareToggleBtn');
    const menu = document.getElementById('shareOptionsMenu');
    const shareNativeBtn = document.getElementById('shareNativeBtn');
    const shareWhatsapp = document.getElementById('shareWhatsapp');
    const shareEmail = document.getElementById('shareEmail');
    const shareCopyLinkBtn = document.getElementById('shareCopyLinkBtn');

    if (!toggleBtn || !menu) return;

    const shareUrl = window.location.href;
    const shareText = `${blog.title} - Inside Nabin`;
    const encodedText = encodeURIComponent(shareText);
    const encodedUrl = encodeURIComponent(shareUrl);

    shareWhatsapp.href = `https://wa.me/?text=${encodedText}%20${encodedUrl}`;
    shareEmail.href = `mailto:?subject=${encodedText}&body=${encodedText}%0A${encodedUrl}`;

    toggleBtn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });

    shareNativeBtn.addEventListener('click', async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: blog.title,
                    text: shareText,
                    url: shareUrl
                });
            } catch (error) {
                // User cancelled sharing; no action needed.
            }
        }
        menu.classList.add('hidden');
    });

    shareCopyLinkBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(shareUrl);
            shareCopyLinkBtn.textContent = 'Link copied';
            setTimeout(() => {
                shareCopyLinkBtn.textContent = 'Copy link';
            }, 1200);
        } catch (error) {
            // Clipboard may fail in unsupported contexts.
        }
        menu.classList.add('hidden');
    });

    document.addEventListener('click', (event) => {
        if (!menu.contains(event.target) && !toggleBtn.contains(event.target)) {
            menu.classList.add('hidden');
        }
    });
}

// Mobile menu toggle
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    renderBlogPost();
    setupMobileMenu();
});
