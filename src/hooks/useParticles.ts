import { RefObject, useEffect } from 'react';

type Particle = { x: number; y: number; vx: number; vy: number; r: number; a: number };

/** Hero network canvas, with the look of the previous live site. */
export function useParticles(ref: RefObject<HTMLCanvasElement>) {
  useEffect(() => {
    const cv = ref.current;
    const cx = cv?.getContext('2d');
    if (!cv || !cx) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let P: Particle[] = [], W = 0, H = 0, raf = 0;

    function size() {
      const d = Math.min(2, devicePixelRatio || 1);
      W = cv!.offsetWidth;
      H = cv!.offsetHeight;
      cv!.width = W * d;
      cv!.height = H * d;
      cx!.setTransform(d, 0, 0, d, 0, 0);
      P = Array.from({ length: Math.min(65, Math.floor((W * H) / 18000)) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1,
        a: Math.random() * 0.5 + 0.2,
      }));
    }
    function draw() {
      cx!.clearRect(0, 0, W, H);
      for (let i = 0; i < P.length; i++) {
        const a = P[i];
        if (!reduce) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > W) a.vx *= -1;
          if (a.y < 0 || a.y > H) a.vy *= -1;
        }
        cx!.fillStyle = 'rgba(27,179,176,' + a.a + ')';
        cx!.beginPath();
        cx!.arc(a.x, a.y, a.r, 0, 7);
        cx!.fill();
        for (let j = i + 1; j < P.length; j++) {
          const b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 110) {
            cx!.strokeStyle = 'rgba(27,179,176,' + 0.22 * (1 - d / 110) + ')';
            cx!.lineWidth = 0.8;
            cx!.beginPath();
            cx!.moveTo(a.x, a.y);
            cx!.lineTo(b.x, b.y);
            cx!.stroke();
          }
        }
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    }
    // Resizing clears the canvas; with reduced motion there is no loop to repaint it.
    const onResize = () => { size(); if (reduce) draw(); };
    size();
    draw();
    addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', onResize);
    };
  }, [ref]);
}
