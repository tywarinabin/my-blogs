# Adding a New Blog Post

This guide explains how to add a new blog post to the **Inside Nabin** project. Since this is a static, vanilla HTML/JS project, you will need to update a few different files manually to ensure your new post appears everywhere it should.

---

## 1. Add the Content to `blogs.js`

This is the most important step. All blog content is dynamically rendered on the detail page using the data stored here.

1. Open `blogs.js`.
2. Add a new entry to the `blogData` object. 
3. The key should be a URL-friendly slug (e.g., `'my-new-adventure'`). This slug will be used in the URL hash (e.g., `blog.html#my-new-adventure`).
4. Fill in the `title`, `category`, `img`, and `content` properties.

**Example:**
```javascript
'my-new-adventure': {
  title: 'My New Adventure',
  category: 'Travel', // Choose: Technology, Travel, Food, or Lifestyle
  img: 'https://images.unsplash.com/photo-123456789?w=800&h=400&fit=crop',
  content: `
    <p class="text-xl md:text-2xl text-slate-700 font-light leading-relaxed mb-8">
      This is the introduction to my new post.
    </p>
    <p>Here is the main body of the article...</p>
  `
}
```

---

## 2. Add a Card to `categories.html` (All Stories Page)

To ensure users can find your post when browsing all articles:

1. Open `categories.html`.
2. Locate the `<div id="blog-grid">` section.
3. Copy an existing `<article>` block and paste it into the grid.
4. Update the following attributes:
   - `data-category="..."`: Set this to the lowercase category name (e.g., `tech`, `travel`, `food`, or `lifestyle`) so the filter buttons work.
   - `href="blog.html#your-slug"`: Update the absolute link covering the card.
   - Image `src`: Update the cover image URL.
   - The category pill tag text.
   - The `<h3 >` title.
   - The `<p>` description text.

---

## 3. Add a Card to the Specific Category Page

If your new post is about "Technology", you should add it to the `tech.html` page.

1. Open the relevant category page (e.g., `tech.html`, `travel.html`, `food.html`, `lifestyle.html`).
2. Copy an existing `<article>` card inside the `<div class="grid gap-8">`.
3. Update the image, title, description, and link (`href="blog.html#your-slug"`) just like you did in `categories.html`.

---

## 4. (Optional) Add to "Latest Ripples" in `index.html`

If you want your new post to be featured on the homepage:

1. Open `index.html`.
2. Find the "Latest Ripples" section (`<!-- Recent Posts Preview -->`).
3. Replace one of the older `<article>` cards with a new card containing the details of your new post.
4. Make sure to update the `href="blog.html#your-slug"` on the absolute anchor tag.

---

## 5. (Optional) Add to "More Ripples" in `blog.html`

If you want the new post to appear at the bottom of other articles as a suggested read:

1. Open `blog.html`.
2. Find the "More Ripples" section at the bottom.
3. Swap out one of the existing `<article>` cards with your new post details, updating the `href` appropriately.
