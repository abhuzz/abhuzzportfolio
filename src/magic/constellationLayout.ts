// Works out where each skill's star sits. Fixed seeds keep the shapes the same
// on every visit and identical in the pre-rendered HTML and the browser.

export interface Star {
  x: number;
  y: number;
  r: number;
}

export interface Constellation {
  cx: number;
  cy: number;
  stars: Star[];
  path: string; // the lines joining the stars, as an SVG path
}

export const CELL_WIDTH = 200;
export const CELL_HEIGHT = 170;
const SPREAD_X = 72;
const SPREAD_Y = 46;
const MIN_GAP = 22;

const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

export function layoutConstellations(sizes: number[], columns: number): Constellation[] {
  return sizes.map((size, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const cx = column * CELL_WIDTH + CELL_WIDTH / 2;
    const cy = row * CELL_HEIGHT + CELL_HEIGHT / 2 - 14;
    const random = seeded(1009 * (index + 1));

    // Scatter the stars in an oval, keeping them apart.
    const points: { x: number; y: number }[] = [];
    for (let tries = 0; points.length < size && tries < 600; tries++) {
      const angle = random() * Math.PI * 2;
      const radius = Math.sqrt(random());
      const x = cx + Math.cos(angle) * radius * SPREAD_X;
      const y = cy + Math.sin(angle) * radius * SPREAD_Y;
      if (points.every(p => Math.hypot(p.x - x, p.y - y) >= MIN_GAP)) points.push({ x, y });
    }

    // Join them like a constellation: start at the leftmost star and keep
    // stepping to the nearest star not yet visited.
    const remaining = [...points].sort((a, b) => a.x - b.x);
    const chain = remaining.length ? [remaining.shift()!] : [];
    while (remaining.length) {
      const last = chain[chain.length - 1];
      let best = 0;
      remaining.forEach((p, i) => {
        if (Math.hypot(p.x - last.x, p.y - last.y) < Math.hypot(remaining[best].x - last.x, remaining[best].y - last.y)) best = i;
      });
      chain.push(remaining.splice(best, 1)[0]);
    }

    const stars = chain.map((p, i) => ({
      x: Math.round(p.x * 10) / 10,
      y: Math.round(p.y * 10) / 10,
      r: i === 0 ? 4 : 2.2 + random() * 1.4,
    }));
    const path = stars.map((s, i) => `${i ? 'L' : 'M'}${s.x} ${s.y}`).join(' ');
    return { cx, cy, stars, path };
  });
}
