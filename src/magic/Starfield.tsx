import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { StarfieldHandle } from './starfieldEngine';

// A living star field behind every page: stars twinkle, drift with the mouse
// and slide at different speeds as you scroll, with the odd shooting star.
// The canvas starts empty (the CSS gradient shows through) and fades in once
// the drawing code has loaded, after the page is already usable. It pauses
// when the tab is hidden, and holds still for visitors who prefer less motion.
const Starfield = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<StarfieldHandle | null>(null);
  const reducedMotion = useReducedMotion();
  const reducedRef = useRef(reducedMotion);

  useEffect(() => {
    reducedRef.current = reducedMotion;
    handleRef.current?.setReducedMotion(reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    let cancelled = false;
    import('./starfieldEngine').then(({ startStarfield }) => {
      if (cancelled || !canvasRef.current) return;
      handleRef.current = startStarfield(canvasRef.current, { reducedMotion: reducedRef.current });
    });
    return () => {
      cancelled = true;
      handleRef.current?.destroy();
      handleRef.current = null;
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
};

export default Starfield;
