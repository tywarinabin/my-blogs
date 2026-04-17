// Blog data stored in JavaScript
const blogData = [
    {
        id: 1,
        title: "Exploring the Hidden Temples of Kathmandu Valley",
        excerpt: "A journey through the lesser-known spiritual sites that hold centuries of history and culture.",
        image: "https://images.unsplash.com/photo-1547996167-8d47df8e304c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        date: "June 15, 2023",
        author: "Anita Sharma",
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
        author: "Rajiv Thapa",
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
        author: "Sita Gurung",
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
        author: "Bikash Rai",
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
        author: "Priya Karki",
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
        author: "Nabin Chaudhary",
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
        author: "Ramesh Maharjan",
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
        author: "Sunita Basnet",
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
        card.className = 'group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100';

        card.innerHTML = `
            <div class="relative overflow-hidden h-72">
                <img src="${blog.image}" alt="${blog.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                <div class="absolute top-4 left-4">
                    <span class="inline-flex items-center px-4 py-2 rounded-full text-xs font-bold ${getCategoryBadgeClass(blog.category)} backdrop-blur-md shadow-lg">
                        <i class="fas ${getCategoryIcon(blog.category)} mr-2"></i>
                        ${blog.category}
                    </span>
                </div>
                <div class="absolute bottom-4 left-4 right-4">
                    <h3 class="text-2xl font-bold text-white mb-2 line-clamp-2 drop-shadow-lg">
                        ${blog.title}
                    </h3>
                </div>
            </div>
            <div class="p-6">
                <p class="text-gray-600 mb-5 line-clamp-3 leading-relaxed">${blog.excerpt}</p>

                <!-- Meta Info -->
                <div class="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-4 mb-5">
                    <div class="flex items-center justify-between text-sm">
                        <div class="flex items-center text-gray-700">
                            <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 shadow-sm">
                                <i class="far fa-user text-purple-600"></i>
                            </div>
                            <div>
                                <p class="text-xs text-gray-500 font-medium">Author</p>
                                <p class="font-bold">${blog.author}</p>
                            </div>
                        </div>
                        <div class="flex items-center text-gray-700">
                            <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 shadow-sm">
                                <i class="far fa-clock text-purple-600"></i>
                            </div>
                            <div>
                                <p class="text-xs text-gray-500 font-medium">Duration</p>
                                <p class="font-bold">${blog.readTime}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <a href="blog.html#${slug}" class="group/btn relative inline-flex items-center justify-center w-full px-8 py-4 bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 text-white font-bold rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50">
                    <span class="relative z-10 flex items-center">
                        Read Full Article
                        <i class="fas fa-arrow-right ml-3 group-hover/btn:translate-x-2 transition-transform duration-300"></i>
                    </span>
                    <div class="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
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
