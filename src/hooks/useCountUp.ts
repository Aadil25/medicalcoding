import { useEffect } from 'react';

/** Counts every [data-count] from 0 to its target over 1800ms, with data-dec decimals, once 60% visible. */
export function useCountUp() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rafs = new Map<Element, number>();
    const cio = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        const el = e.target as HTMLElement;
        const end = +(el.dataset.count || 0), dec = +(el.dataset.dec || 0), t0 = performance.now();
        const tick = (n: number) => {
          const k = Math.max(0, Math.min(1, (n - t0) / 1800));
          el.textContent = (end * (1 - Math.pow(1 - k, 3))).toFixed(dec);
          if (k < 1) rafs.set(el, requestAnimationFrame(tick));
        };
        tick(t0);
      }),
      { threshold: 0.6 },
    );
    document.querySelectorAll('[data-count]').forEach((c) => {
      c.textContent = '0';
      cio.observe(c);
    });
    return () => {
      cio.disconnect();
      rafs.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);
}
