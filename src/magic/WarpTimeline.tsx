import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

// A glowing line that draws down the timeline as you scroll, lighting each
// role's "planet stop" as it passes. It writes CSS variables and classes
// directly, so scrolling never re-renders React.
const WarpTimeline = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      // The line's tip follows a point 60% of the way down the screen.
      const tip = window.innerHeight * 0.6 - rect.top;
      const progress = Math.min(1, Math.max(0, tip / rect.height));
      el.style.setProperty('--warp-progress', progress.toFixed(4));
      el.querySelectorAll<HTMLElement>('.warp-stop').forEach(stop => {
        const stopTop = stop.getBoundingClientRect().top - rect.top + stop.offsetHeight / 2;
        stop.classList.toggle('is-lit', stopTop <= tip);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div ref={ref} className="timeline warp-timeline">
      <div className="warp-track" aria-hidden="true">
        <div className="warp-progress" />
      </div>
      {children}
    </div>
  );
};

export default WarpTimeline;
