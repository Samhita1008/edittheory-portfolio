/**
 * Turns the text currently on screen inside a section into ash.
 * The text is redrawn on a canvas; `draw(t)` (t from 0 to 1) breaks it into
 * flakes from left to right and blows them away. Scrolling back reassembles it.
 */
type Flake = { x: number; y: number; at: number; dx: number; dy: number; size: number; colour: string; phase: number };

const LIFE = 0.32;

// Repeatable noise, so a flake follows the same path forwards and backwards.
const noise = (a: number, b: number) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

export function captureAsh(panel: HTMLElement) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const text = document.createElement('canvas');
  text.width = Math.round(width * ratio);
  text.height = Math.round(height * ratio);
  const ctx = text.getContext('2d', { willReadFrequently: true })!;
  ctx.scale(ratio, ratio);

  const walker = document.createTreeWalker(panel, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const boxes: { left: number; top: number; right: number; bottom: number; colour: string }[] = [];

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    const value = node.nodeValue ?? '';
    if (!parent || !value.trim()) continue;
    const style = getComputedStyle(parent);
    if (style.visibility === 'hidden' || style.display === 'none') continue;
    // Very light text (on dark buttons) would be invisible as ash on the cream page.
    const [r = 0, g = 0, b = 0] = (style.color.match(/[\d.]+/g) ?? []).map(Number);
    const ashColour = r * 0.3 + g * 0.59 + b * 0.11 > 190 ? '#6C151E' : style.color;
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.fillStyle = style.color;

    let index = 0;
    for (const char of value) {
      range.setStart(node, index);
      index += char.length;
      range.setEnd(node, index);
      if (!char.trim()) continue;
      const box = range.getBoundingClientRect();
      if (!box.width || box.bottom < 0 || box.top > height) continue;
      const glyph = style.textTransform === 'uppercase' ? char.toUpperCase() : char;
      const metrics = ctx.measureText(glyph);
      const ascent = metrics.fontBoundingBoxAscent;
      const descent = metrics.fontBoundingBoxDescent;
      ctx.fillText(glyph, box.left, box.top + (box.height - ascent - descent) / 2 + ascent);
      // Italics and descenders can spill past the character box.
      const spill = parseFloat(style.fontSize) * 0.16;
      boxes.push({ left: box.left - spill, top: box.top - spill, right: box.right + spill, bottom: box.bottom + spill, colour: ashColour });
    }
  }

  // Cut the text into small cells; every inked cell becomes one flake.
  const pixels = ctx.getImageData(0, 0, text.width, text.height).data;
  const area = boxes.reduce((sum, b) => sum + (b.right - b.left) * (b.bottom - b.top), 0);
  const cell = Math.max(2, Math.ceil(Math.sqrt(area / 26000)));
  const flakes: Flake[] = [];
  const taken = new Set<number>();
  for (const box of boxes) {
    for (let y = Math.floor(box.top / cell) * cell; y < box.bottom; y += cell) {
      for (let x = Math.floor(box.left / cell) * cell; x < box.right; x += cell) {
        const key = y * 10000 + x;
        if (x < 0 || y < 0 || x >= width || y >= height || taken.has(key)) continue;
        let inked = false;
        for (let oy = 0; oy < cell && !inked; oy++) {
          for (let ox = 0; ox < cell && !inked; ox++) {
            const px = Math.floor((x + ox + 0.5) * ratio);
            const py = Math.floor((y + oy + 0.5) * ratio);
            inked = pixels[(py * text.width + px) * 4 + 3] > 90;
          }
        }
        if (!inked) continue;
        taken.add(key);
        const n = noise(x, y);
        const m = noise(y, x + 7);
        flakes.push({
          x, y,
          at: (x / width) * 0.27 + n * 0.12,
          dx: 40 + m * 190,
          dy: -(30 + n * 170),
          size: cell * (0.6 + m * 0.7),
          colour: box.colour,
          phase: n * Math.PI * 2,
        });
      }
    }
  }

  return function draw(target: CanvasRenderingContext2D, t: number) {
    target.setTransform(1, 0, 0, 1, 0, 0);
    target.globalAlpha = 1;
    target.clearRect(0, 0, text.width, text.height);
    target.drawImage(text, 0, 0);
    target.setTransform(ratio, 0, 0, ratio, 0, 0);
    for (const f of flakes) if (t > f.at) target.clearRect(f.x, f.y, cell, cell);
    for (const f of flakes) {
      const age = (t - f.at) / LIFE;
      if (age <= 0 || age >= 1) continue;
      target.globalAlpha = 1 - age * age;
      target.fillStyle = age > 0.45 ? '#6f625c' : f.colour; // cools to grey
      const flutter = Math.sin(f.phase + age * 9) * 14 * age;
      const size = f.size * (1 - age * 0.6);
      target.fillRect(f.x + f.dx * age * age + flutter, f.y + f.dy * age + flutter * 0.5, size, size);
    }
  };
}
