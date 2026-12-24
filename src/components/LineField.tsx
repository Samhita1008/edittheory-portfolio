import { useEffect, useRef } from 'react';

type Tone = 'dark' | 'light';

const PALETTE: Record<Tone, { line: string; streak: string }> = {
  dark: { line: '245,218,191', streak: '255,235,213' },
  light: { line: '108,21,30', streak: '143,37,45' },
};

interface Route {
  points: { x: number; y: number }[];
  lengths: number[];
  total: number;
  progress: number;
  speed: number;
  trail: number;
  wait: number;
  active: boolean;
}

export default function LineField({ tone = 'dark', density = 1 }: { tone?: Tone; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const palette = PALETTE[tone];
    let width = 0;
    let height = 0;
    let routes: Route[] = [];
    let raf = 0;
    let visible = false;
    let last = 0;

    const makeRoute = (): Route => {
      const horizontal = Math.random() > 0.42;
      const x = Math.random() * width;
      const y = Math.random() * height;
      const span = Math.min(width * (0.2 + Math.random() * 0.24), 360);
      const rise = (Math.random() - 0.5) * Math.min(height * 0.2, 110);
      const points = horizontal
        ? [{ x, y }, { x: x + span * 0.48, y: y + rise * 0.25 }, { x: x + span, y: y + rise }]
        : [{ x, y }, { x: x + rise * 0.25, y: y + span * 0.48 }, { x: x + rise, y: y + span }];
      const lengths = [0];
      for (let i = 1; i < points.length; i++) {
        const dx = points[i].x - points[i - 1].x;
        const dy = points[i].y - points[i - 1].y;
        lengths.push(lengths[i - 1] + Math.hypot(dx, dy));
      }
      return {
        points, lengths, total: lengths[lengths.length - 1],
        progress: -0.1 - Math.random() * 0.8,
        speed: 0.000075 + Math.random() * 0.000055,
        trail: 0.1 + Math.random() * 0.09,
        wait: Math.random() * 2600,
        active: false,
      };
    };

    const resize = () => {
      const rect = cv.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(width * dpr));
      cv.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(5, Math.min(15, Math.round((width * height) / 52000 * density)));
      routes = Array.from({ length: count }, makeRoute);
      drawStatic();
    };

    const pointAt = (route: Route, progress: number) => {
      const distance = Math.max(0, Math.min(1, progress)) * route.total;
      let i = 1;
      while (i < route.lengths.length - 1 && route.lengths[i] < distance) i++;
      const start = route.points[i - 1];
      const end = route.points[i];
      const segment = route.lengths[i] - route.lengths[i - 1] || 1;
      const t = (distance - route.lengths[i - 1]) / segment;
      return { x: start.x + (end.x - start.x) * t, y: start.y + (end.y - start.y) * t };
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      routes.forEach((route) => {
        ctx.beginPath();
        route.points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
        ctx.strokeStyle = `rgba(${palette.line},0.075)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const delta = last ? Math.min(40, time - last) : 16;
      last = time;
      routes.forEach((route) => {
        ctx.beginPath();
        route.points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
        ctx.strokeStyle = `rgba(${palette.line},0.075)`;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (route.wait > 0) {
          route.wait -= delta;
          return;
        }
        route.progress += route.speed * delta;
        if (route.progress > 1 + route.trail) {
          route.progress = -0.02;
          route.wait = 900 + Math.random() * 3200;
          return;
        }
        const head = Math.min(1, route.progress);
        const tail = Math.max(0, head - route.trail);
        if (route.progress < 0 || head <= tail) return;

        const start = pointAt(route, tail);
        const end = pointAt(route, head);
        const gradient = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
        gradient.addColorStop(0, `rgba(${palette.streak},0)`);
        gradient.addColorStop(0.72, `rgba(${palette.streak},0.28)`);
        gradient.addColorStop(1, `rgba(${palette.streak},0.78)`);
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.35;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(end.x, end.y, 1.25, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette.streak},0.7)`;
        ctx.fill();
      });
    };

    const loop = (time: number) => {
      draw(time);
      raf = window.requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && !reduce) raf = window.requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };

    resize();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start(); else stop();
    }, { rootMargin: '100px' });
    observer.observe(cv);
    window.addEventListener('resize', resize);
    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      void visible;
    };
  }, [tone, density]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full" />;
}
