/* ===== BRAND PAGE LOGIC ===== */
(function () {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.card'));
  const countEl = document.getElementById('productCount');
  const sortEl = document.getElementById('sortSelect');

  // Show product count
  if (countEl) countEl.textContent = `(${cards.length} products)`;

  // ---- Sorting ----
  if (sortEl) {
    sortEl.addEventListener('change', () => {
      const mode = sortEl.value;
      const sorted = [...cards];

      if (mode === 'price-asc') {
        sorted.sort((a, b) => +a.dataset.price - +b.dataset.price);
      } else if (mode === 'price-desc') {
        sorted.sort((a, b) => +b.dataset.price - +a.dataset.price);
      } else if (mode === 'name') {
        sorted.sort((a, b) =>
          a.dataset.name.localeCompare(b.dataset.name)
        );
      }
      // default = original order
      sorted.forEach(card => grid.appendChild(card));
    });
  }

  // ---- Reveal on scroll (safe fallback if GSAP not present) ----
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.reveal').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' }
        }
      );
    });
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = 1;
          e.target.style.transform = 'none';
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }
})();