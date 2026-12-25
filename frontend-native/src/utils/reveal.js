// Équivalent de la directive appReveal.
export function reveal(root, signal) {
  const elements = root.querySelectorAll('[data-reveal]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );
  for (const element of elements) {
    element.classList.add('home-reveal');
    if (still) element.classList.add('is-visible');
    else observer.observe(element);
  }
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
}
