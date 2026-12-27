import { useEffect, useRef } from 'react';
import { captureAsh } from './ashText';
import './scroll-deck.css';

/**
 * EXPERIMENT: one fixed viewport. On scroll the current section's text breaks
 * into ash and blows away, then the next section's text appears in its place.
 *
 * The page keeps native scrolling (wheel, touch, keyboard, scrollbar). Every
 * section is pinned to the viewport and the scroll position is translated into:
 * which section is on screen, how far we have read into it (tall sections),
 * and how far the change to the next one has progressed.
 *
 * Remove <ScrollDeck /> from App.tsx to get the ordinary page back.
 */
const PANELS = '#about-section > section, .et-page > section, .et-page > footer';

type Track = { el: HTMLElement; start: number; inner: number };

export default function ScrollDeck() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const page = document.querySelector<HTMLElement>('.et-page');
    const canvas = canvasRef.current;
    const ink = canvas?.getContext('2d');
    if (!page || !canvas || !ink || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.documentElement;
    const panels = Array.from(document.querySelectorAll<HTMLElement>(PANELS));
    // Stable viewport units, so a collapsing mobile toolbar does not move the layout.
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100lvh;visibility:hidden;pointer-events:none';
    document.body.appendChild(probe);

    let tracks: Track[] = [];
    let hold = 0;
    let wipe = 0;
    let frame = 0;
    let dirty = true;
    let ash: { panel: HTMLElement; draw: ReturnType<typeof captureAsh> } | null = null;

    const clearAsh = () => {
      ash?.panel.removeAttribute('data-deck-ash');
      ash = null;
      canvas.style.display = 'none';
    };

    root.classList.add('et-deck');
    panels.forEach((el) => el.setAttribute('data-deck-panel', ''));

    const where = () => {
      const y = window.scrollY;
      let i = 0;
      while (i < tracks.length - 1 && y >= tracks[i + 1].start) i++;
      return { i, rel: y - (tracks[i]?.start ?? 0) };
    };

    const measure = () => {
      const previous = tracks.length ? where() : null;
      const screen = probe.offsetHeight || window.innerHeight;
      hold = Math.round(screen * 0.18);
      wipe = Math.round(screen * 0.95);
      let at = 0;
      tracks = panels.map((el) => {
        const inner = Math.max(0, el.offsetHeight - screen);
        const track = { el, start: at, inner };
        at += hold + inner + wipe;
        return track;
      });
      const last = tracks[tracks.length - 1];
      page.style.setProperty('height', `${last.start + hold + last.inner + window.innerHeight}px`, 'important');
      if (previous) {
        const next = tracks[previous.i].start + previous.rel;
        if (Math.abs(next - window.scrollY) > 1) window.scrollTo({ top: next, behavior: 'instant' });
      }
    };

    const place = (el: HTMLElement, offset: number, fade: number, solid: number) => {
      el.style.setProperty('--deck-transform', `translate3d(0, ${-offset}px, 0)`);
      el.style.setProperty('--deck-fade', String(fade));
      // Only the section that is mostly visible takes clicks.
      el.toggleAttribute('data-deck-on', fade > 0);
      el.toggleAttribute('data-deck-live', solid > 0.5);
    };

    const render = () => {
      frame = 0;
      if (dirty) { dirty = false; clearAsh(); measure(); }
      const height = window.innerHeight;
      const { i, rel } = where();
      const current = tracks[i];
      const readEnd = hold + current.inner;
      const next = tracks[i + 1];
      const p = next ? Math.min(1, Math.max(0, (rel - readEnd) / wipe)) : 0;
      // The first section needs no resting space before it starts to move.
      const lead = i === 0 ? 0 : hold / 2;
      const offset = Math.min(current.inner, Math.max(0, rel - lead));
      const changing = p > 0 && p < 1;
      // Non-text parts (videos, cards, photo) fade quietly around the ash.
      const leaving = Math.max(0, 1 - p / 0.45);
      const arriving = Math.min(1, Math.max(0, (p - 0.6) / 0.4));
      if (ash && (!changing || ash.panel !== current.el)) clearAsh();

      tracks.forEach((track, index) => {
        if (index === i && p < 1) {
          place(track.el, offset, leaving, leaving);
        } else if (index === i + 1 && p > 0) {
          place(track.el, 0, p === 1 ? 1 : arriving, arriving);
        } else {
          place(track.el, 0, 0, 0);
        }
      });

      if (changing) {
        if (!ash) {
          // Capture after the section is in position and before its text is hidden.
          ash = { panel: current.el, draw: captureAsh(current.el) };
          canvas.width = Math.round(window.innerWidth * Math.min(window.devicePixelRatio || 1, 2));
          canvas.height = Math.round(height * Math.min(window.devicePixelRatio || 1, 2));
          canvas.style.display = 'block';
          current.el.setAttribute('data-deck-ash', '');
        }
        ash.draw(ink, p);
        canvas.style.opacity = String(Math.min(1, Math.max(0, (0.8 - p) / 0.1)));
      }

      // The footer wordmark slides sideways as the last section arrives.
      const footer = tracks.length - 1;
      const arrive = i === footer ? 1 : i === footer - 1 ? p : 0;
      page.style.setProperty('--deck-giant-x', `${12 - 30 * arrive}%`);
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    const remeasure = () => { dirty = true; schedule(); };

    /** Scroll position that brings an element inside a section into view. */
    const positionOf = (target: HTMLElement) => {
      if (target.id === 'about-section') return 0;
      const index = tracks.findIndex((t) => t.el.contains(target));
      if (index < 0) return null;
      const track = tracks[index];
      let top = 0;
      for (let node: HTMLElement | null = target; node && node !== track.el; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
      const within = top < window.innerHeight * 0.5 ? 0 : Math.min(track.inner, top - 96);
      return track.start + (index === 0 ? within : within + hold / 2);
    };

    const goTo = (hash: string) => {
      const target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
      const top = target ? positionOf(target) : null;
      if (top === null) return false;
      // Jump directly: smooth scrolling would replay every transition on the way.
      window.scrollTo({ top, behavior: 'instant' });
      return true;
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element).closest?.('a[href^="#"]');
      const hash = link?.getAttribute('href');
      if (!hash || !goTo(hash)) return;
      event.preventDefault();
      history.pushState(null, '', hash);
    };

    // Keyboard users: bring whatever receives focus on to the screen.
    const onFocus = (event: FocusEvent) => {
      const el = event.target as HTMLElement;
      if (!el.matches?.(':focus-visible')) return;
      const panel = el.closest<HTMLElement>('[data-deck-panel]');
      if (!panel) return;
      const box = el.getBoundingClientRect();
      const shown = panel.hasAttribute('data-deck-on') && box.top >= 56 && box.bottom <= window.innerHeight;
      if (shown) return;
      const top = positionOf(el);
      if (top !== null) window.scrollTo({ top, behavior: 'instant' });
    };

    const onPop = () => { if (!goTo(location.hash)) schedule(); };

    const sizes = new ResizeObserver(remeasure);
    panels.forEach((el) => sizes.observe(el));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', remeasure);
    window.addEventListener('popstate', onPop);
    document.addEventListener('click', onClick);
    document.addEventListener('focusin', onFocus);

    render();
    if (location.hash) goTo(location.hash);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', remeasure);
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('click', onClick);
      document.removeEventListener('focusin', onFocus);
      probe.remove();
      clearAsh();
      root.classList.remove('et-deck');
      page.style.removeProperty('height');
      page.style.removeProperty('--deck-giant-x');
      panels.forEach((el) => {
        el.removeAttribute('data-deck-panel');
        el.removeAttribute('data-deck-on');
        el.removeAttribute('data-deck-live');
        ['--deck-transform', '--deck-fade'].forEach((name) => el.style.removeProperty(name));
      });
    };
  }, []);

  return <canvas ref={canvasRef} className="et-deck-ash" aria-hidden="true" />;
}
