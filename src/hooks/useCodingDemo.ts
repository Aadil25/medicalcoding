import { RefObject, useCallback, useEffect, useRef, useState } from 'react';

/** Steps 1-6, 900ms apart, starting when the board is 35% visible. `null` means not started. */
export function useCodingDemo(boardRef: RefObject<HTMLElement>) {
  const [step, setStep] = useState<number | null>(null);
  const timers = useRef<number[]>([]);

  const clear = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const run = useCallback(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    clear();
    setStep(0);
    for (let i = 1; i <= 6; i++) timers.current.push(window.setTimeout(() => setStep(i), reduce ? 0 : i * 900));
  }, [clear]);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    if (!('IntersectionObserver' in window)) {
      setStep(6);
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(board);
    return () => {
      io.disconnect();
      clear();
    };
  }, [boardRef, run, clear]);

  return { step, run };
}
