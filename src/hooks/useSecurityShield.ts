import { RefObject, useEffect } from 'react';

type Ring = { rx: number; ry: number; rot: number; dir: number; sp: number };
type Packet = { a: number; r: number; v: number; w: number };

const rings: Ring[] = [
  { rx: 0.47, ry: 0.17, rot: -0.32, dir: 1, sp: 0.00035 },
  { rx: 0.43, ry: 0.14, rot: 0.42, dir: -1, sp: 0.00045 },
];
const plan = [[0, 0], [0, 2.1], [0, 4.2], [1, 1], [1, 4.1]];
const msgs = [
  'Encryption: AES-256 active', 'Access: MFA enforced', 'Audit logs: recording',
  'BAA: signed and on file', 'HIPAA safeguards: verified', 'Monitoring: 24×7',
];

function spawn(): Packet {
  return { a: Math.random() * 6.283, r: 0.52, v: 0.0016 + Math.random() * 0.0018, w: (Math.random() - 0.5) * 0.012 };
}

/** Compliance shield: 3D orbits, data packets and the status ticker. */
export function useSecurityShield(boxRef: RefObject<HTMLElement>) {
  useEffect(() => {
    const box = boxRef.current;
    const cv = box?.querySelector<HTMLCanvasElement>('#shieldCv');
    const g = cv?.getContext('2d');
    const st = box?.querySelector<HTMLElement>('#shStatus');
    if (!box || !cv || !g || !st) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const orbs = [...box.querySelectorAll<HTMLElement>('.orb')];
    const t0 = performance.now();
    let S = 0, raf = 0;

    const pk: Packet[] = Array.from({ length: 26 }, () => ({ ...spawn(), r: 0.2 + Math.random() * 0.32 }));

    function sz() {
      const d = Math.min(2, devicePixelRatio || 1);
      S = box!.offsetWidth;
      cv!.width = S * d;
      cv!.height = S * d;
      g!.setTransform(d, 0, 0, d, 0, 0);
    }
    function pt(r: Ring, a: number) {
      const c = S / 2, x = Math.cos(a) * r.rx * S, y = Math.sin(a) * r.ry * S;
      return {
        x: c + x * Math.cos(r.rot) - y * Math.sin(r.rot),
        y: c + x * Math.sin(r.rot) + y * Math.cos(r.rot),
        z: Math.sin(a),
      };
    }
    function tick(now: number) {
      const t = reduce ? 0 : now - t0;
      g!.clearRect(0, 0, S, S);
      rings.forEach((r) => {
        g!.beginPath();
        for (let a = 0; a <= 6.3; a += 0.05) {
          const p = pt(r, a);
          if (a) g!.lineTo(p.x, p.y); else g!.moveTo(p.x, p.y);
        }
        g!.strokeStyle = 'rgba(15,139,141,.28)';
        g!.setLineDash([4, 6]);
        g!.lineWidth = 1.2;
        g!.stroke();
        g!.setLineDash([]);
      });
      pk.forEach((p) => {
        if (!reduce) { p.r -= p.v; p.a += p.w; }
        const c = S / 2, x = c + Math.cos(p.a) * p.r * S, y = c + Math.sin(p.a) * p.r * S;
        const safe = p.r < 0.3;
        g!.fillStyle = safe ? 'rgba(27,179,176,.95)' : 'rgba(120,145,165,.55)';
        g!.beginPath();
        if (safe) g!.rect(x - 2.5, y - 2.5, 5, 5); else g!.arc(x, y, 2.2, 0, 7);
        g!.fill();
        if (safe) {
          g!.strokeStyle = 'rgba(27,179,176,.35)';
          g!.beginPath();
          g!.moveTo(x, y);
          g!.lineTo(x + Math.cos(p.a) * 10, y + Math.sin(p.a) * 10);
          g!.stroke();
        }
        if (p.r < 0.2) Object.assign(p, spawn());
      });
      orbs.forEach((o, i) => {
        const [ri, off] = plan[i], r = rings[ri];
        const p = pt(r, off + t * r.sp * r.dir), k = 0.82 + (0.22 * (p.z + 1)) / 2;
        o.style.transform = 'translate(' + (p.x - o.offsetWidth / 2).toFixed(1) + 'px,' + (p.y - o.offsetHeight / 2).toFixed(1) + 'px) scale(' + k.toFixed(3) + ')';
        o.style.zIndex = p.z > 0 ? '6' : '4';
        o.style.opacity = p.z > 0 ? '1' : '.6';
        o.classList.toggle('lit', p.z > 0.8);
      });
      if (!reduce) raf = requestAnimationFrame(tick);
    }
    // Resizing clears the canvas; with reduced motion there is no loop to repaint it.
    const onResize = () => { sz(); if (reduce) raf = requestAnimationFrame(tick); };
    sz();
    addEventListener('resize', onResize);
    raf = requestAnimationFrame(tick);

    let mi = 0, fade = 0, ticker = 0;
    if (!reduce) {
      ticker = window.setInterval(() => {
        st.style.opacity = '0';
        fade = window.setTimeout(() => {
          mi = (mi + 1) % msgs.length;
          st.textContent = msgs[mi];
          st.style.opacity = '1';
        }, 300);
      }, 2400);
    }

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', onResize);
      clearInterval(ticker);
      clearTimeout(fade);
      st.textContent = msgs[0];
      st.style.opacity = '';
    };
  }, [boxRef]);
}
