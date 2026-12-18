// Small, dependency-free scroll effects. Everything here is optional polish:
// without JS (or with reduced motion) the page simply shows statically.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  }

  // Hero: the photo drifts slower than the page and darkens as it leaves.
  var hero = document.querySelector('.hero');
  if (!hero || reduce) return;
  var ticking = false;
  function update() {
    ticking = false;
    var h = hero.offsetHeight || 1;
    var p = Math.min(Math.max(window.scrollY / h, 0), 1);
    hero.style.setProperty('--p', p.toFixed(3));
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
