// Blog data stored in JavaScript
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
    }
];

// Category colors mapping
const categoryColors = {
    'Culture': 'purple',
    'Adventure': 'orange',
    'Food': 'green',
    'Travel': 'blue',
    'Lifestyle': 'pink'
};

// Function to get category badge color
function getCategoryBadgeClass(category) {
    const colorMap = {
        'Culture': 'bg-purple-100 text-purple-700',
        'Adventure': 'bg-orange-100 text-orange-700',
        'Food': 'bg-green-100 text-green-700',
        'Travel': 'bg-blue-100 text-blue-700',
        'Lifestyle': 'bg-pink-100 text-pink-700'
    };
    return colorMap[category] || 'bg-gray-100 text-gray-700';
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

// Generate URL slug from title
function generateSlug(title) {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

// Function to render featured blog posts
function renderFeaturedPosts() {
    const featuredContainer = document.getElementById('featuredContainer');
    if (!featuredContainer) return;

    const featuredPosts = blogData.filter(blog => blog.featured);

    featuredPosts.forEach(blog => {
        const slug = generateSlug(blog.title);
        const card = document.createElement('div');
        card.className = 'group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100';

        card.innerHTML = `
            <div class="h-44 sm:h-48 bg-gradient-to-br from-gray-50 to-gray-100 border-b border-gray-100 flex items-center justify-center">
                <div class="text-center px-4">
                    <div class="w-11 h-11 mx-auto mb-3 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400">
                        <i class="fas fa-image text-sm"></i>
                    </div>
                    <p class="text-xs sm:text-sm text-gray-500 font-medium">Default cover placeholder</p>
                </div>
            </div>
            <div class="p-4 sm:p-6">
                <div class="mb-3">
                    <span class="inline-flex items-center px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold ${getCategoryBadgeClass(blog.category)}">
                        <i class="fas ${getCategoryIcon(blog.category)} mr-1.5"></i>
                        ${blog.category}
                    </span>
                </div>
                <h3 class="text-lg sm:text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    ${blog.title}
                </h3>
                <p class="text-sm sm:text-base text-gray-600 mb-5 line-clamp-3 leading-relaxed">${blog.excerpt}</p>

                <a href="blog.html#${slug}" class="inline-flex items-center justify-center w-full px-5 py-2.5 text-sm font-semibold text-purple-700 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors duration-200">
                    Read more
                    <i class="fas fa-arrow-right ml-2 text-xs"></i>
                </a>
            </div>
        `;

        featuredContainer.appendChild(card);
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

// Contact form submission
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    const notification = document.getElementById('successNotification');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            // Show custom success notification
            if (notification) {
                notification.classList.remove('hidden');

                // Auto-hide after 4 seconds
                setTimeout(() => {
                    notification.classList.add('hidden');
                }, 4000);
            }

            // Reset form
            contactForm.reset();

            // In a real application, you would send this data to a server
            console.log('Form submitted:', formData);
        });
    }
}

// Smooth scroll for navigation links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navHeight = 64; // Height of fixed nav
                    const targetPosition = target.offsetTop - navHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Add scroll effect to navbar
function setupNavbarScroll() {
    const nav = document.querySelector('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            nav.classList.add('shadow-lg');
        } else {
            nav.classList.remove('shadow-lg');
        }

        lastScroll = currentScroll;
    });
}

// Add CSS for animations
function addBlobAnimation() {
    if (!document.getElementById('blob-animation-styles')) {
        const style = document.createElement('style');
        style.id = 'blob-animation-styles';
        style.textContent = `
            @keyframes blob {
                0%, 100% { transform: translate(0, 0) scale(1); }
                25% { transform: translate(20px, -50px) scale(1.1); }
                50% { transform: translate(-20px, 20px) scale(0.9); }
                75% { transform: translate(50px, 50px) scale(1.05); }
            }
            .animate-blob {
                animation: blob 7s infinite;
            }
            .animation-delay-2000 {
                animation-delay: 2s;
            }
            @keyframes slideIn {
                0% {
                    transform: translateX(400px);
                    opacity: 0;
                }
                100% {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            .animate-slideIn {
                animation: slideIn 0.5s ease-out;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    renderFeaturedPosts();
    setupMobileMenu();
    setupContactForm();
    setupSmoothScroll();
    setupNavbarScroll();
    addBlobAnimation();
});
