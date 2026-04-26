// Blog data stored in JavaScript (same as main script)
const blogData = [
    {
        id: 1,
        title: "Exploring the Hidden Temples of Kathmandu Valley",
        excerpt: "A journey through the lesser-known spiritual sites that hold centuries of history and culture.",
        image: "https://images.unsplash.com/photo-1547996167-8d47df8e304c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        date: "June 15, 2023",
        readTime: "5 min read",
        category: "Culture",
        featured: true
    },
    {
        id: 2,
        title: "Trekking the Annapurna Circuit: A Complete Guide",
        excerpt: "Everything you need to know before embarking on one of the world's most famous treks.",
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        date: "June 10, 2023",
        readTime: "8 min read",
        category: "Adventure",
        featured: true
    },
    {
        id: 3,
        title: "The Art of Making Momos: A Nepali Culinary Tradition",
        excerpt: "Learn the secrets behind Nepal's favorite dumplings and their cultural significance.",
        image: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        date: "June 5, 2023",
        readTime: "6 min read",
        category: "Food",
        featured: true
    },
    {
        id: 4,
        title: "Living in Pokhara: The City of Lakes and Mountains",
        excerpt: "What it's like to call one of Nepal's most beautiful cities home.",
        image: "https://images.unsplash.com/photo-1624797492863-45f18bd9376f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        date: "May 28, 2023",
        readTime: "7 min read",
        category: "Lifestyle",
        featured: false
    },
    {
        id: 5,
        title: "Festivals of Nepal: Colors, Faith and Celebration",
        excerpt: "A look at the vibrant festivals that define Nepali culture throughout the year.",
        image: "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1474&q=80",
        date: "May 22, 2023",
        readTime: "4 min read",
        category: "Culture",
        featured: false
    },
    {
        id: 6,
        title: "Wildlife Safari in Chitwan National Park",
        excerpt: "Spotting rhinos, tigers and exotic birds in Nepal's premier wildlife destination.",
        image: "https://images.unsplash.com/photo-1598894595350-70d01baccabd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        date: "May 15, 2023",
        readTime: "9 min read",
        category: "Adventure",
        featured: false
    },
    {
        id: 7,
        title: "The Newari Cuisine: A Food Lover's Guide to Kathmandu",
        excerpt: "Exploring the rich flavors and traditions of Kathmandu's indigenous Newari community.",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1071&q=80",
        date: "May 10, 2023",
        readTime: "5 min read",
        category: "Food",
        featured: false
    },
    {
        id: 8,
        title: "Sustainable Tourism in Nepal: How to Travel Responsibly",
        excerpt: "Tips for minimizing your environmental impact while exploring Nepal's natural beauty.",
        image: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        date: "May 5, 2023",
        readTime: "6 min read",
        category: "Travel",
        featured: false
    },
    {
        id: 3,
        title: "Complete Nepali Hindu Wedding Ritual Guide with Sacred Mantras",
        excerpt: "A deeply detailed step-by-step Nepali marriage guide with authentic mantras for bride and groom, including Ganesh Puja, Sindoor, and full-day rituals.",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1470&auto=format&fit=crop",
        date: "April 26, 2026",
        readTime: "12 min read",
        category: "Culture",
        featured: false,
    }
];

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

// Category configurations
const categoryConfig = {
    'Culture': {
        gradient: 'from-purple-500 to-purple-600',
        icon: 'fa-om',
        bgClass: 'bg-purple-100',
        textClass: 'text-purple-700',
        buttonClass: 'bg-purple-600 hover:bg-purple-700',
        shadow: 'purple-500/30',
        description: 'Explore rich cultural heritage, traditions, and spiritual experiences'
    },
    'Adventure': {
        gradient: 'from-orange-500 to-red-500',
        icon: 'fa-hiking',
        bgClass: 'bg-orange-100',
        textClass: 'text-orange-700',
        buttonClass: 'bg-orange-600 hover:bg-orange-700',
        shadow: 'orange-500/30',
        description: 'Thrilling journeys, outdoor expeditions, and adrenaline-filled experiences'
    },
    'Food': {
        gradient: 'from-green-500 to-emerald-600',
        icon: 'fa-utensils',
        bgClass: 'bg-green-100',
        textClass: 'text-green-700',
        buttonClass: 'bg-green-600 hover:bg-green-700',
        shadow: 'green-500/30',
        description: 'Authentic recipes, culinary traditions, and delicious food stories'
    },
    'Travel': {
        gradient: 'from-blue-500 to-indigo-600',
        icon: 'fa-plane-departure',
        bgClass: 'bg-blue-100',
        textClass: 'text-blue-700',
        buttonClass: 'bg-blue-600 hover:bg-blue-700',
        shadow: 'blue-500/30',
        description: 'Travel guides, destination insights, and exploration tips'
    },
    'Lifestyle': {
        gradient: 'from-pink-500 to-rose-500',
        icon: 'fa-heart',
        bgClass: 'bg-pink-100',
        textClass: 'text-pink-700',
        buttonClass: 'bg-pink-600 hover:bg-pink-700',
        shadow: 'pink-500/30',
        description: 'Modern living, personal growth, and everyday life experiences'
    }
};

// Get URL parameter
function getURLParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Render category header
function renderCategoryHeader(category) {
    const headerContainer = document.getElementById('categoryHeader');
    const config = categoryConfig[category];

    if (!config) {
        // Show all categories
        headerContainer.innerHTML = `
            <div class="max-w-7xl mx-auto text-center">
                <div class="inline-block mb-2 px-3 py-1.5 bg-purple-100 rounded-full">
                    <span class="text-purple-700 font-semibold text-[11px] sm:text-xs">All Categories</span>
                </div>
                <h1 class="text-2xl sm:text-4xl font-bold text-gray-900 mb-2">All Stories</h1>
                <div class="w-14 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full mb-2"></div>
                <p class="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto">Browse the complete collection of articles</p>
            </div>
        `;
        document.title = `All Stories - Inside Nabin`;
    } else {
        headerContainer.innerHTML = `
            <div class="max-w-7xl mx-auto text-center">
                <div class="inline-block mb-2">
                    <div class="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${config.gradient} rounded-2xl shadow-lg shadow-${config.shadow}">
                        <i class="fas ${config.icon} text-lg sm:text-2xl text-white"></i>
                    </div>
                </div>
                <h1 class="text-2xl sm:text-4xl font-bold text-gray-900 mb-2">${category}</h1>
                <div class="w-14 h-1 bg-gradient-to-r ${config.gradient} mx-auto rounded-full mb-2"></div>
                <p class="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed">${config.description}</p>
            </div>
        `;
        document.title = `${category} - Inside Nabin`;
    }
}

// Function to get category badge class
function getCategoryBadgeClass(category) {
    const config = categoryConfig[category];
    return config ? `${config.bgClass} ${config.textClass}` : 'bg-gray-100 text-gray-700';
}

// Render blog posts
function renderBlogPosts(category) {
    const blogContainer = document.getElementById('blogContainer');
    const emptyState = document.getElementById('emptyState');
    blogContainer.innerHTML = '';

    // Filter posts by category
    let posts = category ? blogData.filter(blog => blog.category === category) : blogData;

    if (posts.length === 0) {
        blogContainer.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    blogContainer.classList.remove('hidden');
    emptyState.classList.add('hidden');

    // Update result count in header
    const resultCount = document.getElementById('resultCount');
    if (resultCount) {
        resultCount.innerHTML = `
            <span class="inline-flex items-center px-2.5 sm:px-3 py-1 bg-purple-50 border border-purple-200 rounded-md">
                <span class="font-semibold text-purple-900 text-[11px] sm:text-xs">${posts.length} ${posts.length === 1 ? 'post' : 'posts'}</span>
            </span>
        `;
    }

    posts.forEach((blog, index) => {
        const slug = generateSlug(blog.title);
        const card = document.createElement('div');
        card.className = 'group bg-white rounded-xl sm:rounded-2xl p-3.5 sm:p-4.5 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 animate-fade-in-up hover:border-purple-200';

        card.innerHTML = `
            <div class="mb-3">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold ${getCategoryBadgeClass(blog.category)}">
                    ${blog.category}
                </span>
            </div>
            <h3 class="text-sm sm:text-base font-semibold text-gray-900 mb-2 line-clamp-2 leading-snug">
                    ${blog.title}
            </h3>
            <p class="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2 leading-relaxed">${blog.excerpt}</p>

            <div class="flex items-center flex-wrap gap-1.5 text-[11px] sm:text-xs text-gray-600 mb-4 pb-3 border-b border-gray-100">
                <span class="inline-flex items-center px-2 py-0.5 rounded bg-gray-50 border border-gray-200">${blog.date}</span>
                <span class="inline-flex items-center px-2 py-0.5 rounded bg-gray-50 border border-gray-200">${blog.readTime}</span>
                <span class="inline-flex items-center px-2 py-0.5 rounded bg-gray-50 border border-gray-200">${blog.category}</span>
            </div>

            <a href="blog.html#${slug}" class="inline-flex items-center justify-center w-full px-4 py-2.5 bg-purple-50 text-purple-700 border border-purple-200 text-xs sm:text-sm font-semibold rounded-lg hover:bg-purple-100 transition-colors">
                Read more
                <i class="fas fa-arrow-right ml-2 text-[10px] sm:text-xs"></i>
            </a>
        `;

        card.style.animationDelay = `${Math.min(index * 40, 200)}ms`;
        blogContainer.appendChild(card);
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

        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
}

// Highlight active category pill
function highlightActivePill(activeCategory) {
    const allPills = document.querySelectorAll('#filterOptions .filter-option');

    allPills.forEach(pill => {
        const pillCategory = pill.dataset.category || '';
        const isAllStories = pillCategory === '';
        const isActive = (isAllStories && !activeCategory) || pillCategory === activeCategory;
        const checkIcon = pill.querySelector('.filter-check i');
        const checkBox = pill.querySelector('.filter-check');

        if (isActive) {
            pill.className = 'filter-option inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-semibold text-xs transition-all duration-200 border bg-purple-50 text-purple-700 border-purple-200 shadow-sm';
            checkBox.className = 'filter-check w-3.5 h-3.5 rounded-sm border border-purple-500 bg-purple-600 flex items-center justify-center transition-colors duration-200';
            checkIcon.className = 'fas fa-check text-[9px] text-white';
        } else {
            pill.className = 'filter-option inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium text-xs transition-all duration-200 border bg-white text-gray-700 border-gray-200 hover:border-purple-300';
            checkBox.className = 'filter-check w-3.5 h-3.5 rounded-sm border border-gray-300 bg-white flex items-center justify-center transition-colors duration-200';
            checkIcon.className = 'fas fa-check text-[9px] text-transparent';
        }
    });
}

function addMicroAnimations() {
    if (document.getElementById('category-micro-animations')) return;
    const style = document.createElement('style');
    style.id = 'category-micro-animations';
    style.textContent = `
        @keyframes fadeInUpSoft {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
            animation: fadeInUpSoft 320ms ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
            .animate-fade-in-up {
                animation: none;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    addMicroAnimations();
    const category = getURLParameter('category');
    renderCategoryHeader(category);
    renderBlogPosts(category);
    setupMobileMenu();
    highlightActivePill(category);
});
