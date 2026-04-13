# 📘 Nabin Personal Blog Site (Purple & Blue Theme)

A modern, responsive blog platform with a clean UI, category-based navigation, and SEO-friendly URLs.

---

## 🎨 Theme & Design

- **Primary Color:** Purple `#6C5CE7`
- **Secondary Color:** Blue `#0984E3`
- **Background:** White / Light Gray
- **Text:** Dark Gray / Black
- **Font:** Poppins (modern and clean)

---

## 🧩 Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Category-based blog organization
- ✅ Blog detail pages with share functionality
- ✅ SEO-friendly URLs (`/blog/blog-title`)
- ✅ Breadcrumb navigation (consistent across pages)
- ✅ Homepage with featured posts + categories
- ✅ “View More Blogs” section
- ✅ Icons for better UI (Home, Categories, Share, etc.)

---

## 🗂️ Folder Structure
my-blogs/
│
├── index.html # Homepage
├── blog.html # Blog details page
├── category.html # Category page
│
├── css/
│ └── styles.css # Main styling
│
├── js/
│ ├── script.js # General scripts
│ ├── blogData.js # Blog data
│ └── router.js # URL handling
│
├── assets/
│ ├── images/ # Blog images
│ └── icons/ # Icons (SVG or PNG)
│
└── README.md

---

## 🏠 Homepage Layout

### Sections

1. **Header**
   - Logo (Nabin Blog)
   - Navigation (Home, Categories)
   - Hamburger menu (mobile)

2. **Hero Section**
   - Featured blog post
   - CTA button (Read More)

3. **Categories Section**
   - Grid of categories with icons
   - Example:
     - 💻 Tech
     - 📚 Learning
     - 🧠 Programming
     - 🌐 Web Dev

4. **Latest Blogs**
   - Blog cards:
     - Image
     - Title
     - Short description
     - "Read More" button

5. **View More Blogs**
   - Button → navigates to all blogs

---

## 📂 Category Page

**URL Example:**

/category/web-development


### Layout

- Breadcrumb:

Home > Category > Web Development


- Category Title
- List of blogs under that category

### Blog Card Includes:
- Title
- Description
- Share icon 🔗
- Read More button

---

## 📄 Blog Detail Page

**URL Example:**

/blog/how-to-learn-dotnet


### Layout

- Breadcrumb:

Home > Category > Blog Title


- Blog Title
- Author + Date
- Featured Image
- Blog Content
- Share Icons:
- WhatsApp
- Twitter
- LinkedIn

- “View More Blogs” (related posts)

---

## 🔗 URL Structure

| Page            | URL Example                      |
|-----------------|----------------------------------|
| Home            | `/`                              |
| Category        | `/category/web-development`      |
| Blog Details    | `/blog/how-to-learn-dotnet`      |

---

## 📊 Blog Data Example (`blogData.js`)

const blogData = [
{
  id: 1,
  title: "How to Learn .NET",
  slug: "how-to-learn-dotnet",
  category: "programming",
  image: "assets/images/dotnet.jpg",
  description: "Beginner guide to .NET",
  content: "" // will be in MD file format
}
];
🧭 Breadcrumb Example (Reusable)
<div class="breadcrumb">
  <a href="/">Home</a> > 
  <a href="/category/programming">Programming</a> > 
  <span>How to Learn .NET</span>
</div>
🔘 Buttons Style
:root {
  --primary: #6C5CE7;
  --secondary: #0984E3;
  font-family : Poppins
}

.button-primary {
  background: var(--primary);
  color: white;
}

.button-secondary {
  background: var(--secondary);
  color: white;
}
🔄 Simple Routing Logic (Beginner Friendly)

👉 When user clicks a blog:

Navigate using slug-based URL
function openBlog(slug) {
  window.location.href = `/blog/${slug}`;
}
📱 Icons Usage

Use:
Font Awesome 
<i class="fas fa-home"></i>
<i class="fas fa-share-alt"></i>
<i class="fas fa-folder"></i>