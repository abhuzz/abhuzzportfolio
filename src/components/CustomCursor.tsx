import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, input, textarea, select, [role="button"]';

// A glowing ring that trails the mouse. It moves by writing the transform
// directly in requestAnimationFrame, so React never re-renders while it moves.
// It only runs for a precise pointer (mouse or trackpad) and when the visitor
// has not asked for reduced motion; the normal cursor always stays visible.
const CustomCursor = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) {
      el.style.display = 'none';
      return;
    }

    let frame = 0;
    let currentX = -100;
    let currentY = -100;
    let targetX = -100;
    let targetY = -100;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };
    const onOver = (e: MouseEvent) => {
      const hovering = e.target instanceof Element && e.target.closest(INTERACTIVE) !== null;
      el.classList.toggle('is-hovering', hovering);
    };
    const tick = () => {
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor-ring" />
    </div>
  );
};

export default CustomCursor;
