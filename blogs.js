// blogs.js
// Stores all blog contents and metadata

const blogData = {
  'the-future-of-liquid-ui-design': {
    title: 'The Future of Liquid UI Design',
    category: 'Technology',
    img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop',
    content: `
      <p class="text-xl md:text-2xl text-slate-700 font-light leading-relaxed mb-8">
        Welcome to the details page. This is a clean, distraction-free reading environment designed to let the content
        shine.
      </p>
      <p>
        In a world increasingly cluttered by complex interfaces and overwhelming information, the desire for simplicity
        and fluidity has never been stronger. That is where Liquid UI design comes in—blending smooth, organic shapes
        with soft, translucent layers to create a digital experience that feels almost natural.
      </p>
      <blockquote
        class="glass-card !border-l-4 !border-l-blue-500 !rounded-r-2xl my-10 p-6 md:p-8 italic text-slate-700 shadow-lg !bg-white/50 text-xl font-medium">
        "Design is not just what it looks like and feels like. Design is how it works. And liquid design makes it work
        seamlessly."
      </blockquote>
      <h3 class="text-2xl md:text-3xl font-bold text-slate-800 mt-10 mb-6">The Core of the Experience</h3>
      <p>
        By utilizing advanced CSS techniques like backdrop filters, subtle box shadows, and dynamic gradient blobs, we
        can craft interfaces that respond gracefully to user interactions. This not only enhances visual appeal but also
        improves usability by guiding focus seamlessly across the page.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-10">
        <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop"
          class="w-full h-64 object-cover rounded-[1.5rem] m-0 shadow-md hover:scale-[1.02] transition-transform duration-300"
          alt="Detail 1">
        <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop"
          class="w-full h-64 object-cover rounded-[1.5rem] m-0 shadow-md hover:scale-[1.02] transition-transform duration-300"
          alt="Detail 2">
      </div>
      <p>
        As we move forward, the boundaries between the physical and digital will continue to blur, making fluid, clean
        design an essential part of our everyday lives.
      </p>
    `
  },
  'lost-in-the-maldives': {
    title: 'Lost in the Maldives',
    category: 'Travel',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=400&fit=crop',
    content: `
      <p class="text-xl md:text-2xl text-slate-700 font-light leading-relaxed mb-8">
        A vivid journey through crystal clear waters and white sandy beaches. Finding peace in isolation.
      </p>
      <p>
        There's something uniquely grounding about being surrounded by miles of ocean. The Maldives offers an escape that forces you to disconnect and embrace the present moment...
      </p>
    `
  },
  'mastering-the-perfect-pasta': {
    title: 'Mastering the Perfect Pasta',
    category: 'Food',
    img: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&h=400&fit=crop',
    content: `
      <p class="text-xl md:text-2xl text-slate-700 font-light leading-relaxed mb-8">
        Secrets passed down from generations to make the perfect al dente pasta from scratch.
      </p>
      <p>
        It starts with the flour. 00 grade, meticulously sifted. Then, the golden yolks of farm-fresh eggs. The kneading process is both an art and a workout...
      </p>
    `
  },
  'minimalist-living-space': {
    title: 'Minimalist Living Space',
    category: 'Lifestyle',
    img: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=800&h=400&fit=crop',
    content: `
      <p class="text-xl md:text-2xl text-slate-700 font-light leading-relaxed mb-8">
        How letting go of physical things gave me more space to breathe and focus on what matters.
      </p>
      <p>
        The journey to minimalism didn't happen overnight. It started with a single drawer, a single bag of items to donate. Soon, it snowballed into a complete overhaul of my living space...
      </p>
    `
  }
};
