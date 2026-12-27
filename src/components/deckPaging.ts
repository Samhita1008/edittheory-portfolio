/**
 * One gesture, one page. Inside a tall section the input scrolls as usual and
 * stops at the section's edge; the next gesture plays the whole change.
 */
export type Stop = { start: number; inner: number };

const DURATION = 1300;
const QUIET = 180; // ms without wheel events before a new wheel gesture counts

export function attachPaging(stops: () => Stop[]) {
  let frame = 0;
  let glide = 0;
  let idle = 0;
  let lastWheel = 0;
  let spent = false; // this wheel gesture has already done its job
  let touch: { x: number; y: number; t: number; v: number; moved: number; used: boolean } | null = null;

  const jump = (top: number) => window.scrollTo({ top, behavior: 'instant' });
  const stop = () => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(glide);
    frame = glide = 0;
  };

  const index = (y: number) => {
    const list = stops();
    let i = 0;
    while (i < list.length - 1 && y >= list[i + 1].start - 1) i++;
    return i;
  };

  const animate = (to: number) => {
    stop();
    const from = window.scrollY;
    let began = 0;
    const step = (now: number) => {
      began ||= now;
      const k = Math.min(1, (now - began) / DURATION);
      jump(from + (to - from) * (0.5 - Math.cos(Math.PI * k) / 2));
      frame = k < 1 ? requestAnimationFrame(step) : 0;
    };
    frame = requestAnimationFrame(step);
  };

  /** Move by `delta` pixels. Returns true once the gesture is used up. */
  const move = (delta: number) => {
    const list = stops();
    const y = window.scrollY;
    const i = index(y);
    const top = list[i].start;
    const bottom = top + list[i].inner;
    if (y > bottom + 1) { animate(delta > 0 ? list[i + 1].start : bottom); return true; }
    if (delta > 0 && y >= bottom - 1) {
      if (list[i + 1]) animate(list[i + 1].start);
      return true;
    }
    if (delta < 0 && y <= top + 1) {
      if (i > 0) animate(list[i - 1].start + list[i - 1].inner);
      return true;
    }
    const next = Math.min(bottom, Math.max(top, y + delta));
    jump(next);
    return next === bottom || next === top;
  };

  // Leave modals, videos and lightboxes alone.
  const onPage = (target: EventTarget | null) =>
    target instanceof Element && (target === document.body || target === document.documentElement
      || !!target.closest('[data-deck-panel], .et-page > nav') || target.classList.contains('et-page'));

  const onWheel = (event: WheelEvent) => {
    if (event.ctrlKey || !onPage(event.target) || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    event.preventDefault();
    const now = performance.now();
    const fresh = now - lastWheel > QUIET;
    lastWheel = now;
    if (frame) { spent = true; return; }
    if (fresh) spent = false;
    if (spent || !event.deltaY) return;
    const unit = event.deltaMode === 1 ? 32 : event.deltaMode === 2 ? window.innerHeight : 1;
    spent = move(event.deltaY * unit);
  };

  const onTouchStart = (event: TouchEvent) => {
    cancelAnimationFrame(glide);
    const t = event.touches[0];
    touch = event.touches.length === 1 && onPage(event.target)
      ? { x: t.clientX, y: t.clientY, t: event.timeStamp, v: 0, moved: 0, used: !!frame }
      : null;
  };

  const onTouchMove = (event: TouchEvent) => {
    if (!touch || event.touches.length !== 1) return;
    const t = event.touches[0];
    const delta = touch.y - t.clientY;
    if (!touch.moved && Math.abs(t.clientX - touch.x) > Math.abs(delta)) { touch = null; return; }
    event.preventDefault();
    touch.v = delta / Math.max(8, event.timeStamp - touch.t);
    touch.x = t.clientX;
    touch.y = t.clientY;
    touch.t = event.timeStamp;
    touch.moved += delta;
    if (touch.used || frame || !delta) return;
    const list = stops();
    const i = index(window.scrollY);
    const atEdge = delta > 0
      ? window.scrollY >= list[i].start + list[i].inner - 1
      : window.scrollY <= list[i].start + 1;
    // At an edge, wait for a deliberate swipe so a small wobble does nothing.
    if (atEdge) { if (Math.abs(touch.moved) > 30) touch.used = move(touch.moved); }
    else { touch.used = move(delta); if (touch.used) touch.moved = 0; }
  };

  const onTouchEnd = () => {
    const last = touch;
    touch = null;
    if (!last || last.used || frame || Math.abs(last.v) < 0.2) return;
    let v = last.v;
    const i = index(window.scrollY);
    const { start, inner } = stops()[i];
    const coast = () => {
      const next = Math.min(start + inner, Math.max(start, window.scrollY + v * 16));
      jump(next);
      v *= 0.94;
      if (Math.abs(v) > 0.05 && next > start && next < start + inner) glide = requestAnimationFrame(coast);
    };
    if (inner) glide = requestAnimationFrame(coast);
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    const el = event.target as HTMLElement;
    if (el.closest('input, textarea, select, [contenteditable]')) return;
    if (event.key === ' ' && el.closest('button, a')) return;
    const hit = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
    if (hit && !onPage(hit) && !hit.closest('.et-global-atmosphere')) return; // a modal is open
    const page = window.innerHeight * 0.85;
    const delta = event.key === 'ArrowDown' ? 90 : event.key === 'ArrowUp' ? -90
      : event.key === 'PageDown' ? page : event.key === 'PageUp' ? -page
      : event.key === ' ' ? (event.shiftKey ? -page : page) : 0;
    if (!delta) return;
    event.preventDefault();
    if (!frame) move(delta);
  };

  // Scrollbar drags and the like: never come to rest between two sections.
  const onScroll = () => {
    clearTimeout(idle);
    idle = window.setTimeout(() => {
      if (frame || touch) return;
      const list = stops();
      const i = index(window.scrollY);
      const bottom = list[i].start + list[i].inner;
      const next = list[i + 1];
      if (next && window.scrollY > bottom + 1 && window.scrollY < next.start - 1) {
        animate(window.scrollY - bottom > (next.start - bottom) / 2 ? next.start : bottom);
      }
    }, 220);
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd);
  window.addEventListener('touchcancel', onTouchEnd);
  window.addEventListener('keydown', onKey);
  window.addEventListener('scroll', onScroll, { passive: true });

  return {
    stop,
    destroy() {
      stop();
      clearTimeout(idle);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    },
  };
}
