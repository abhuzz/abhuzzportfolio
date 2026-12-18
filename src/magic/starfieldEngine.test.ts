import { describe, expect, it } from 'vitest';
import { startStarfield } from './starfieldEngine';

describe('startStarfield', () => {
  it('does nothing, safely, when the browser cannot draw', () => {
    const handle = startStarfield(document.createElement('canvas'), { reducedMotion: false });
    expect(() => {
      handle.setReducedMotion(true);
      handle.destroy();
    }).not.toThrow();
  });
});
