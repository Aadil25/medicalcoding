import { useEffect } from 'react';

/** Adds `js` to <html> and reveals .rv / .rv-l / .rv-s once. Without `js` the CSS never hides them. */
export function useRevealOnScroll() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('js');
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    document.querySelectorAll('.rv,.rv-l,.rv-s').forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove('js');
    };
  }, []);
}
