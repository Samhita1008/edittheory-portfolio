import { useEffect, useRef } from 'react';

type Tone = 'dark' | 'light';

const PALETTE: Record<Tone, { line: string }> = {
  dark: { line: '245,218,191' },
  light: { line: '108,21,30' },
};

/** Quiet architectural linework. The atmosphere comes from slow ambient light, not travelling streaks. */
export default function LineField({ tone = 'dark', density = 1 }: { tone?: Tone; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const palette = PALETTE[tone];
    let width = 0;
    let height = 0;

    const draw = () => {
      const rect = cv.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(width * dpr));
      cv.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const spacing = Math.max(105, 154 / Math.max(.7, density));
      ctx.lineWidth = .8;
      ctx.strokeStyle = `rgba(${palette.line},.105)`;
      for (let x = -height; x < width + height; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 42; y < height; y += spacing * 1.18) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Offset architectural segments create the delicate, editorial line motif.
      const segments = Math.max(8, Math.round(width / 115));
      for (let i = 0; i < segments; i++) {
        const x = ((i * 173) % Math.max(1, width));
        const y = ((i * 97) % Math.max(1, height));
        const len = 34 + (i % 4) * 18;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + len, y);
        ctx.lineTo(x + len, y + (i % 2 ? 28 : -28));
        ctx.strokeStyle = `rgba(${palette.line},.19)`;
        ctx.stroke();
      }
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(cv);
    return () => observer.disconnect();
  }, [tone, density]);

  return (
    <div aria-hidden="true" className={`linefield-atmosphere linefield-${tone} pointer-events-none absolute inset-0 z-0 overflow-hidden`}>
      <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-70" />
      <span className="linefield-glow linefield-glow-one" />
      <span className="linefield-glow linefield-glow-two" />
      <span className="linefield-glow linefield-glow-three" />
    </div>
  );
}
