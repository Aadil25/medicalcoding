import { RefObject, useEffect } from 'react';

function beat(x: number) {
  const t = ((x % 75) + 75) % 75, b = 26;
  if (t < 20) return b;
  if (t < 24) return b - 3;
  if (t < 28) return b + 4;
  if (t < 32) return b - 22;
  if (t < 36) return b + 8;
  if (t < 40) return b;
  if (t < 50) return b - 5 * Math.sin(((t - 40) / 10) * Math.PI);
  return b;
}

/** 150x40 ECG trace in the hero glass card. */
export function useMiniEcg(ref: RefObject<HTMLCanvasElement>) {
  useEffect(() => {
    const ec = ref.current?.getContext('2d');
    if (!ec) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let off = 0, raf = 0;
    function draw() {
      ec!.clearRect(0, 0, 150, 40);
      ec!.strokeStyle = '#7FE3DE';
      ec!.lineWidth = 2;
      ec!.beginPath();
      for (let x = 0; x <= 150; x += 1.5) {
        const y = beat(x + off);
        if (x) ec!.lineTo(x, y); else ec!.moveTo(x, y);
      }
      ec!.stroke();
      if (!reduce) {
        off += 1.2;
        raf = requestAnimationFrame(draw);
      }
    }
    draw();
    return () => cancelAnimationFrame(raf);
  }, [ref]);
}
