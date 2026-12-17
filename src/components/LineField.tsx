import { useEffect, useRef } from 'react';

/**
 * Living line field. Short horizontal and vertical segments drift at different depths,
 * some join into corner brackets, and they move away from the cursor and shift with scroll.
 * One canvas per section, drawn only while that section is on screen.
 * Flat 1px strokes, no glow, to match the Edit Theory look.
 */

type Tone = 'dark' | 'light'; // tone of the SECTION background

const PALETTE: Record<Tone, { base: number[]; mid: number[]; accent: number[] }> = {
  // dark section (maroon / teal): cream lines, terracotta accent
  dark: { base: [245, 218, 191], mid: [245, 218, 191], accent: [226, 140, 104] },
  // light section (cream): maroon lines, deeper red accent
  light: { base: [108, 21, 30], mid: [108, 21, 30], accent: [168, 56, 44] },
};

interface Seg {
  x: number; y: number; len: number; vert: boolean;
  tier: 0 | 1 | 2; a: number; ph: number; sp: number; amp: number; depth: number;
  vx: number; vy: number; inf: number;
}

const mouse = { x: -9999, y: -9999, on: false };
let listening = false;
function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; }, { passive: true });
  document.addEventListener('mouseleave', () => { mouse.on = false; });
  window.addEventListener('touchmove', (e) => { const p = e.touches[0]; mouse.x = p.clientX; mouse.y = p.clientY; mouse.on = true; }, { passive: true });
  window.addEventListener('touchend', () => { mouse.on = false; });
}

export default function LineField({ tone = 'dark', density = 1 }: { tone?: Tone; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const cx = cv.getContext('2d');
    if (!cx) return;
    listen();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pal = PALETTE[tone];
    let W = 0, H = 0, segs: Seg[] = [], raf = 0, visible = false;
    const rnd = (n: number) => Math.random() * n;

    const build = () => {
      const r = cv.getBoundingClientRect();
      W = r.width; H = r.height;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr));
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      segs = [];
      const n = Math.min(220, Math.round((W * H) / 11000 * density));
      for (let i = 0; i < n; i++) {
        const k = Math.random();
        const tier = (k < 0.1 ? 2 : k < 0.4 ? 1 : 0) as 0 | 1 | 2;
        const vert = Math.random() < 0.5;
        const s: Seg = {
          x: rnd(W), y: rnd(H), len: 16 + rnd(tier === 2 ? 70 : 120), vert, tier,
          a: tier === 2 ? 0.34 : tier === 1 ? 0.2 : 0.13,
          ph: rnd(6.28), sp: 0.25 + rnd(0.55), amp: 4 + rnd(16), depth: 0.2 + rnd(0.8), vx: 0, vy: 0, inf: 0,
        };
        segs.push(s);
        if (Math.random() < 0.22) segs.push({ ...s, len: 14 + rnd(70), vert: !vert }); // corner bracket
      }
    };

    const mix = (a: number[], b: number[], t: number) =>
      `${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)}`;

    const draw = (t: number, still: boolean) => {
      cx.clearRect(0, 0, W, H);
      const rect = cv.getBoundingClientRect();
      const scroll = -rect.top; // how far this section has scrolled past the viewport top
      const span = H + 200, R = 190;
      for (const s of segs) {
        const drift = still ? 0 : Math.sin(t * 0.001 * s.sp + s.ph) * s.amp;
        const bx = s.x + (s.vert ? 0 : drift);
        let by = s.y + (s.vert ? drift : 0) - scroll * 0.07 * s.depth;
        by = ((((by + 100) % span) + span) % span) - 100;

        let tx = 0, ty = 0, inf = 0;
        if (mouse.on && !still) {
          const mx = bx + (s.vert ? 0 : s.len / 2) + rect.left;
          const my = by + (s.vert ? s.len / 2 : 0) + rect.top;
          const dx = mx - mouse.x, dy = my - mouse.y;
          const d = Math.sqrt(dx * dx + dy * dy) || 1;
          if (d < R) { inf = 1 - d / R; const f = inf * inf * 46; tx = (dx / d) * f; ty = (dy / d) * f; }
        }
        s.vx += (tx - s.vx) * 0.12; s.vy += (ty - s.vy) * 0.12; s.inf += (inf - s.inf) * 0.16;

        const x1 = bx + s.vx, y1 = by + s.vy, L = s.len * (1 + s.inf * 0.6);
        const x2 = s.vert ? x1 : x1 + L, y2 = s.vert ? y1 + L : y1;
        const col = s.tier === 2 ? pal.accent : pal.base;
        const a = Math.min(0.9, s.a + s.inf * 0.45);
        cx.strokeStyle = `rgba(${mix(col, pal.accent, Math.min(1, s.inf * 1.1))},${a})`;
        cx.lineWidth = 1 + s.inf * 0.8;
        cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke();
      }
    };

    const loop = (t: number) => { draw(t, false); raf = requestAnimationFrame(loop); };
    const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };
    const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };

    build();
    draw(0, true);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start(); else stop();
    }, { rootMargin: '100px' });
    io.observe(cv);
    const onResize = () => { build(); draw(0, true); };
    window.addEventListener('resize', onResize);
    return () => { stop(); io.disconnect(); window.removeEventListener('resize', onResize); void visible; };
  }, [tone, density]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full" />;
}

/** Desktop-only ring that follows the cursor and grows over links and buttons. */
export function CursorRing() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = ref.current;
    if (!el || !fine || reduce) return;
    let rx = innerWidth / 2, ry = innerHeight / 2, px = rx, py = ry, raf = 0;
    const move = (e: MouseEvent) => {
      px = e.clientX; py = e.clientY; el.style.opacity = '0.8';
      el.dataset.big = (e.target as HTMLElement)?.closest?.('a,button,input,textarea,label') ? '1' : '0';
    };
    const leave = () => { el.style.opacity = '0'; };
    const follow = () => {
      rx += (px - rx) * 0.17; ry += (py - ry) * 0.17;
      el.style.transform = `translate(${rx}px,${ry}px) scale(${el.dataset.big === '1' ? 1.7 : 1})`;
      raf = requestAnimationFrame(follow);
    };
    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    raf = requestAnimationFrame(follow);
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseleave', leave); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[95] -ml-[17px] -mt-[17px] h-[34px] w-[34px] rounded-full border-[1.5px] border-[#F5DABF] opacity-0 mix-blend-difference transition-opacity duration-200"
    />
  );
}
