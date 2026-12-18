import { describe, expect, it } from 'vitest';
import { CELL_HEIGHT, CELL_WIDTH, layoutConstellations } from './constellationLayout';

describe('constellation layout', () => {
  const sizes = [10, 9, 12, 8, 1];

  it('is the same every time, so pre-rendered HTML and the browser match', () => {
    expect(layoutConstellations(sizes, 5)).toEqual(layoutConstellations(sizes, 5));
  });

  it('places one star per skill inside its own cell, joined by one path', () => {
    layoutConstellations(sizes, 3).forEach((c, index) => {
      expect(c.stars).toHaveLength(sizes[index]);
      const column = index % 3;
      const row = Math.floor(index / 3);
      for (const s of c.stars) {
        expect(s.x).toBeGreaterThan(column * CELL_WIDTH);
        expect(s.x).toBeLessThan((column + 1) * CELL_WIDTH);
        expect(s.y).toBeGreaterThan(row * CELL_HEIGHT);
        expect(s.y).toBeLessThan((row + 1) * CELL_HEIGHT);
      }
      expect(c.path.startsWith('M')).toBe(true);
      expect(c.path.split(/[ML]/).filter(Boolean)).toHaveLength(sizes[index]);
    });
  });
});
