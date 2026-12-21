import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label';

/*
 * Blue glow that follows the mouse, and blooms under the finger on touch.
 * The native cursor stays visible; this only adds light around it.
 */
export default function GlowCursor() {
  const dotRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const halo = haloRef.current;
    if (!dot || !halo) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: -200, y: -200 };
    const haloPos = { x: -200, y: -200 };
    let frame = 0;
    let hideTimer = 0;

    const render = () => {
      const ease = reduceMotion ? 1 : 0.16;
      haloPos.x += (target.x - haloPos.x) * ease;
      haloPos.y += (target.y - haloPos.y) * ease;
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      halo.style.transform = `translate3d(${haloPos.x}px, ${haloPos.y}px, 0)`;
      const settled = Math.abs(target.x - haloPos.x) < 0.1 && Math.abs(target.y - haloPos.y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(render);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };

    const show = (mode) => {
      window.clearTimeout(hideTimer);
      document.documentElement.dataset.glow = mode;
    };
    const hide = () => { delete document.documentElement.dataset.glow; };

    const onMove = (event) => {
      const touch = event.pointerType !== 'mouse';
      if (touch && !event.isPrimary) return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!touch) {
        show('mouse');
        const hovering = event.target instanceof Element && event.target.closest(INTERACTIVE);
        halo.classList.toggle('is-hovering', Boolean(hovering));
      }
      schedule();
    };

    const onDown = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (event.pointerType !== 'mouse') {
        // jump straight to the finger instead of sliding in from the last spot
        haloPos.x = target.x;
        haloPos.y = target.y;
        show('touch');
      }
      halo.classList.add('is-pressed');
      schedule();
    };

    const onUp = (event) => {
      halo.classList.remove('is-pressed');
      if (event.pointerType !== 'mouse') hideTimer = window.setTimeout(hide, 450);
    };

    const onLeave = (event) => { if (!event.relatedTarget) hide(); };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    document.addEventListener('mouseout', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(hideTimer);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.removeEventListener('mouseout', onLeave);
      hide();
    };
  }, []);

  return (
    <div className="glow-cursor" aria-hidden="true">
      <div ref={haloRef} className="glow-cursor-halo" />
      <div ref={dotRef} className="glow-cursor-dot" />
    </div>
  );
}
