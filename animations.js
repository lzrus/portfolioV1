(() => {
  const items = document.querySelectorAll('[data-animate]');
  if (!items.length || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const reveal = (entry) => {
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  };

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && reveal(entry)),
    { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
  );

  items.forEach((el) => {
    el.classList.add('will-animate');
    observer.observe(el);
  });
})();

