// blog-detail.js
// Logic for dynamic blog loading using data from blogs.js

document.addEventListener('DOMContentLoaded', () => {
  // Basic client-side routing based on hash
  const hash = window.location.hash.substring(1);
  const titleEl = document.getElementById('blog-title');
  const imgEl = document.getElementById('blog-image');
  const catEl = document.getElementById('blog-category');
  const contentEl = document.getElementById('blog-content');

  // blogData is now loaded from blogs.js

  if (hash && typeof blogData !== 'undefined' && blogData[hash]) {
    titleEl.textContent = blogData[hash].title;
    imgEl.src = blogData[hash].img;
    catEl.textContent = blogData[hash].category;
    
    // Inject the HTML content from blogs.js
    if (contentEl && blogData[hash].content) {
      contentEl.innerHTML = blogData[hash].content;
    }
  }
});
