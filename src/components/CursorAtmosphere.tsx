import { useEffect, useRef } from 'react';

/**
 * A barely-there light field that follows the pointer.
 * It sits above section backgrounds, below the site's interactive UI,
 * and never captures pointer events.
 */
export default function CursorAtmosphere() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = layer.current;
    if (!node) return;

    const move = (event: PointerEvent) => {
      node.style.setProperty('--cursor-x', `${(event.clientX / window.innerWidth) * 100}%`);
      node.style.setProperty('--cursor-y', `${(event.clientY / window.innerHeight) * 100}%`);
      node.classList.add('cursor-atmosphere--active');
    };

    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return <div ref={layer} className="cursor-atmosphere" aria-hidden="true" />;
}
