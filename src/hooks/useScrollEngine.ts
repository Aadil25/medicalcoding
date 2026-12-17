import { useEffect } from 'react';

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * The reference's single scroll loop: progress bar, nav state, parallax, outlined words,
 * statement scrub, stacking cards, dashboard tilt, process steps and the coverage rail.
 * Run it once, from App, after every section has mounted.
 */
export function useScrollEngine() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = (s: string) => document.querySelector<HTMLElement>(s);
    const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];

    const nav = $('#nav');
    const bar = $('#progress');
    const sc = $('#scrub');
    const words = $$('#scrub .w');
    const par = $$<HTMLElement | SVGElement>('[data-speed]');
    const xs = $$('[data-x]');
    const steps = $$('.step');
    const proc = $('#process');
    const procNow = $('#procNow');
    const bigN = $('#bigN');
    const cards = $$('.scard');
    const dash = $('#dash');
    const railPin = $('#railPin');
    const track = $('#track');

    let mx = 0, my = 0, tmx = 0, tmy = 0, raf = 0;
    const onMouse = (e: MouseEvent) => {
      tmx = e.clientX / innerWidth - 0.5;
      tmy = e.clientY / innerHeight - 0.5;
    };
    addEventListener('mousemove', onMouse);

    function frame() {
      const vh = innerHeight, sy = scrollY, max = document.documentElement.scrollHeight - vh;
      mx += (tmx - mx) * 0.08;
      my += (tmy - my) * 0.08;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? sy / max : 0) + ')';
      nav?.classList.toggle('scrolled', sy > 40);

      if (!reduce) {
        /* parallax */
        par.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const s = +(el.dataset.speed || 0), m = +(el.dataset.mouse || 0);
          const c = el.dataset.par === 'wave' || el.closest('.hero') ? sy : r.top + r.height / 2 - vh / 2;
          el.style.transform = 'translate3d(' + (m * mx).toFixed(1) + 'px,' + (c * s + m * my).toFixed(1) + 'px,0)';
        });
        /* outlined words */
        xs.forEach((el) => {
          const r = el.parentElement!.getBoundingClientRect();
          const c = r.top + r.height / 2 - vh / 2;
          el.style.transform = 'translate3d(' + (+(el.dataset.x || 0) * -c * 0.35).toFixed(1) + 'px,0,0)';
        });
        /* statement word scrub */
        if (sc) {
          const sr = sc.getBoundingClientRect();
          const sp = clamp((vh * 0.85 - sr.top) / (sr.height + vh * 0.35), 0, 1);
          const lit = Math.floor(sp * words.length * 1.05);
          words.forEach((w, i) => w.classList.toggle('on', i < lit));
        }
        /* stacking cards: shrink cards that are covered */
        if (innerWidth > 900) {
          cards.forEach((c, i) => {
            const nx = cards[i + 1];
            if (!nx) { c.style.transform = ''; return; }
            const nr = nx.getBoundingClientRect(), cr = c.getBoundingClientRect();
            const k = clamp(1 - (nr.top - cr.top) / cr.height, 0, 1);
            c.style.transform = 'scale(' + (1 - k * 0.06).toFixed(3) + ')';
            c.style.filter = 'brightness(' + (1 - k * 0.12).toFixed(3) + ')';
          });
        }
        /* 3D dashboard */
        if (dash) {
          const dr = dash.getBoundingClientRect();
          const dp = clamp((vh - dr.top) / (vh * 0.85), 0, 1);
          dash.style.setProperty('--rx', (24 - 24 * dp).toFixed(2) + 'deg');
          dash.style.setProperty('--sc', (0.88 + 0.12 * dp).toFixed(3));
        }
      } else {
        words.forEach((w) => w.classList.add('on'));
      }

      /* process */
      if (proc && steps.length) {
        const pr = proc.getBoundingClientRect();
        const p = clamp((vh * 0.5 - pr.top) / (pr.height - vh * 0.4), 0, 1);
        proc.style.setProperty('--p', p.toFixed(3));
        let idx = 0;
        steps.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * 0.55) idx = i; });
        steps.forEach((s, i) => s.classList.toggle('active', i === idx));
        if (procNow) procNow.textContent = 'Step ' + (idx + 1) + ' of ' + steps.length + ' · ' + steps[idx].dataset.name;
        if (bigN) bigN.textContent = '0' + (idx + 1);
      }

      /* horizontal rail */
      if (railPin && track && innerWidth > 900 && !reduce) {
        const rr = railPin.getBoundingClientRect();
        const rp = clamp(-rr.top / (railPin.offsetHeight - vh), 0, 1);
        const mX = Math.max(0, track.scrollWidth - innerWidth + 80);
        track.style.transform = 'translate3d(' + (-rp * mX).toFixed(1) + 'px,0,0)';
        railPin.style.setProperty('--rp', rp.toFixed(3));
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('mousemove', onMouse);
    };
  }, []);
}
