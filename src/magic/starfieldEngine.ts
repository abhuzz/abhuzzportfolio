// The drawing code for <Starfield>. It lives in its own file so the browser
// downloads it separately, after the page is already on screen.

interface Star {
  x: number; // 0..1 across the field
  y: number; // 0..1 down the field
  depth: number; // 0.15 (far) .. 1 (near): size, brightness and parallax
  size: number;
  twinkleSpeed: number;
  twinklePhase: number;
  hue: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 1 → 0
}

export interface StarfieldOptions {
  reducedMotion: boolean;
}

export interface StarfieldHandle {
  setReducedMotion: (reduced: boolean) => void;
  destroy: () => void;
}

const STARS_PER_MEGAPIXEL = 260;
const MAX_STARS = 420;
const POINTER_PARALLAX = 22; // px for the nearest stars
const SCROLL_PARALLAX = 0.12; // share of the scroll the nearest stars move

export function startStarfield(canvas: HTMLCanvasElement, options: StarfieldOptions): StarfieldHandle {
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return { setReducedMotion: () => {}, destroy: () => {} };

  let reducedMotion = options.reducedMotion;
  let width = 0;
  let height = 0;
  let stars: Star[] = [];
  let shooting: ShootingStar | null = null;
  let nextShootingAt = performance.now() + 4000;
  let frame = 0;
  let running = false;
  let visible = true;

  // Pointer position, -1..1 from the centre, eased towards the target.
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;

  const makeStars = () => {
    const count = Math.min(MAX_STARS, Math.round(((width * height) / 1_000_000) * STARS_PER_MEGAPIXEL) + 60);
    stars = Array.from({ length: count }, () => {
      const depth = 0.15 + Math.random() ** 2 * 0.85; // most stars are far away
      return {
        x: Math.random(),
        y: Math.random(),
        depth,
        size: 0.4 + depth * 1.4,
        twinkleSpeed: 0.6 + Math.random() * 1.8,
        twinklePhase: Math.random() * Math.PI * 2,
        hue: Math.random() < 0.18 ? 190 + Math.random() * 30 : 220, // a few cyan stars
      };
    });
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    makeStars();
    if (!running) draw(performance.now());
  };

  const draw = (time: number) => {
    ctx.clearRect(0, 0, width, height);
    const scroll = window.scrollY;
    const t = time / 1000;

    for (const star of stars) {
      const offsetX = reducedMotion ? 0 : pointerX * POINTER_PARALLAX * star.depth;
      const offsetY = (reducedMotion ? 0 : pointerY * POINTER_PARALLAX * star.depth) - scroll * SCROLL_PARALLAX * star.depth;
      // Wrap vertically so scrolling never runs out of stars.
      let y = (star.y * height + offsetY) % height;
      if (y < 0) y += height;
      const x = star.x * width + offsetX;
      const twinkle = reducedMotion ? 0.85 : 0.6 + 0.4 * Math.sin(t * star.twinkleSpeed + star.twinklePhase);
      const alpha = (0.25 + star.depth * 0.75) * twinkle;

      ctx.fillStyle = `hsla(${star.hue}, 90%, 88%, ${alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, star.size, 0, Math.PI * 2);
      ctx.fill();

      if (star.depth > 0.85) {
        // A soft glow around the nearest stars.
        ctx.fillStyle = `hsla(${star.hue}, 90%, 75%, ${alpha * 0.15})`;
        ctx.beginPath();
        ctx.arc(x, y, star.size * 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (shooting) {
      const tail = 90;
      const speed = Math.hypot(shooting.vx, shooting.vy);
      const tx = shooting.x - (shooting.vx / speed) * tail;
      const ty = shooting.y - (shooting.vy / speed) * tail;
      const gradient = ctx.createLinearGradient(shooting.x, shooting.y, tx, ty);
      gradient.addColorStop(0, `rgba(224, 242, 254, ${0.9 * shooting.life})`);
      gradient.addColorStop(1, 'rgba(224, 242, 254, 0)');
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(shooting.x, shooting.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }
  };

  const step = (time: number) => {
    pointerX += (targetX - pointerX) * 0.05;
    pointerY += (targetY - pointerY) * 0.05;

    if (!shooting && time > nextShootingAt) {
      const fromLeft = Math.random() < 0.5;
      shooting = {
        x: fromLeft ? Math.random() * width * 0.5 : width * (0.5 + Math.random() * 0.5),
        y: Math.random() * height * 0.4,
        vx: (fromLeft ? 1 : -1) * (7 + Math.random() * 4),
        vy: 3 + Math.random() * 2,
        life: 1,
      };
      nextShootingAt = time + 6000 + Math.random() * 9000;
    }
    if (shooting) {
      shooting.x += shooting.vx;
      shooting.y += shooting.vy;
      shooting.life -= 0.018;
      if (shooting.life <= 0) shooting = null;
    }

    draw(time);
    frame = requestAnimationFrame(step);
  };

  const start = () => {
    if (running || reducedMotion || !visible || document.hidden) return;
    running = true;
    frame = requestAnimationFrame(step);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  const onPointerMove = (e: PointerEvent) => {
    targetX = (e.clientX / width) * 2 - 1;
    targetY = (e.clientY / height) * 2 - 1;
  };
  // With motion off, the stars still follow the page as it scrolls.
  const onScroll = () => {
    if (!running) draw(performance.now());
  };
  const onVisibility = () => (document.hidden ? stop() : start());
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  observer.observe(canvas);
  canvas.classList.add('is-ready');
  start();

  return {
    setReducedMotion(reduced) {
      reducedMotion = reduced;
      shooting = null;
      if (reduced) {
        stop();
        draw(performance.now());
      } else {
        start();
      }
    },
    destroy() {
      stop();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    },
  };
}
