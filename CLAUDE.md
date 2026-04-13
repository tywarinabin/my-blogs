# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal blog website "Inside Nabin" built with Tailwind CSS and vanilla JavaScript. Clean, professional design with purple theme. No build process or dependencies required. Hosted on GitHub Pages at blog.nabin-tiwari.com.np.

## Development

Simply open `index.html` in a browser. For live reload, optionally run:
```bash
python -m http.server 8000
# or
npx http-server -p 8000
```

## File Structure

```
index.html      - Home page with hero, about, blog section, newsletter, contact
blog.html       - Individual blog post page with clean URL routing
category.html   - Category listing page (filtered blog posts)
script.js       - Home page logic and blog data
blog.js         - Blog detail page logic with content rendering
category.js     - Category page logic and filtering
.htaccess       - URL rewriting for clean blog URLs
```

## Architecture

### Design System
- **Brand:** "Inside Nabin" with custom gradient logo (IN monogram)
- **Theme:** Purple/Indigo gradient throughout (`purple-600` to `indigo-600`)
- **Font:** Poppins (Google Fonts)
- **Styling:** Tailwind CSS CDN - no build process
- **Layout:** Clean, professional, modern with curved elements and smooth animations

### Content Management
All blog posts stored in `blogData` array (duplicated in `script.js`, `blog.js`, and `category.js`). Each post requires:
- `id`, `title`, `excerpt`, `image`, `date`, `author`, `readTime`, `category`, `featured`
- `content` (HTML string, only needed in `blog.js` for full article rendering)

To add/edit posts: Update array in **all three** JavaScript files.

### URL Structure & Routing
Blog posts use hash-based URLs (GitHub Pages compatible):
- Pattern: `blog.html#article-title-slug`
- Generated via `generateSlug()` - converts title to lowercase, hyphenated slug
- Example: "Exploring the Hidden Temples" → `blog.html#exploring-the-hidden-temples`
- `getSlugFromURL()` extracts slug from hash, with fallback to path for Apache servers
- `.htaccess` provided for Apache hosting (not used on GitHub Pages)

### Page Components

**Home page:**
- Hero with animated gradient blobs
- About section with 3 feature cards
- Featured blog posts (3 posts where `featured: true`)
- Newsletter subscription section
- Contact form with styled inputs
- Professional footer

**Blog detail page:**
- Full article with rich content formatting
- Category badge, author info, read time
- Share buttons (social media)
- Related posts (same category, max 2)
- Prose styling for article content

**Navigation:**
- Fixed header with logo, nav links, CTA button
- Mobile: Centered menu items, hamburger toggle
- Purple gradient accents on hover states

### JavaScript Functions

**script.js:**
- `generateSlug(title)` - Create URL-friendly slug
- `renderFeaturedPosts()` - Display 3 featured posts with purple CTA buttons
- `setupMobileMenu()` - Mobile navigation toggle
- `setupContactForm()` - Form submission handler
- `setupSmoothScroll()` - Anchor link smoothing
- `setupNavbarScroll()` - Shadow effect on scroll
- `addBlobAnimation()` - Inject CSS for hero blob animation

**blog.js:**
- `getSlugFromURL()` - Extract slug from pathname
- `findBlogBySlug()` - Match slug to blog post
- `renderBlogPost()` - Display full article with formatting
- `renderRelatedPosts()` - Show 2 related articles
- `showError()` - 404 state for invalid slugs

**category.js:**
- `getURLParameter()` - Parse `?category=X`
- `renderCategoryHeader()` - Dynamic category header with icon and description
- `renderBlogPosts()` - Filter and display by category with article count
- `highlightActivePill()` - Mark active category in filter pills
- Filter pills at top for quick category switching

## Deployment

Deployed via GitHub Pages from `master` branch. Push to `master` to deploy (rebuilds automatically in 1-2 minutes). CNAME file maintains custom domain.

## External Resources

- Tailwind CSS 3.x via CDN
- Google Fonts: Inter font family
- Font Awesome 6.4.0 CDN for icons
- Unsplash for blog post images
