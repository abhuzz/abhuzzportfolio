import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

// A cheap fingerprint of what the star canvas shows right now.
const canvasFingerprint = (page: Page) =>
  page.locator('canvas.starfield').evaluate((canvas: HTMLCanvasElement) => {
    const { data } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height);
    let lit = 0;
    let sum = 0;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] > 0) lit++;
      sum += data[i];
    }
    return { lit, sum };
  });

test.describe('with motion', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('the starfield fades in, draws stars and keeps moving', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('canvas.starfield')).toHaveClass(/is-ready/);
    const first = await canvasFingerprint(page);
    expect(first.lit).toBeGreaterThan(100);
    await page.waitForTimeout(600);
    const later = await canvasFingerprint(page);
    expect(later.sum).not.toBe(first.sum); // twinkling
  });

  test('pages change with a view transition where supported', async ({ page, isMobile }) => {
    await page.goto('/');
    await page.evaluate(() => {
      const w = window as unknown as { transitions: number };
      w.transitions = 0;
      if (!document.startViewTransition) return;
      const original = document.startViewTransition.bind(document);
      document.startViewTransition = ((...args: Parameters<typeof original>) => {
        w.transitions++;
        return original(...args);
      }) as typeof document.startViewTransition;
    });
    if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('navigation').getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveTitle('About | Abhay Korat');
    const supported = await page.evaluate(() => 'startViewTransition' in document);
    const count = await page.evaluate(() => (window as unknown as { transitions: number }).transitions);
    expect(count).toBe(supported ? 1 : 0);
  });
});

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('the stars hold still and animations are off', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('canvas.starfield')).toHaveClass(/is-ready/);
    const first = await canvasFingerprint(page);
    expect(first.lit).toBeGreaterThan(100); // still drawn, just still
    await page.waitForTimeout(600);
    expect(await canvasFingerprint(page)).toEqual(first);

    await expect(page.locator('.custom-cursor')).toBeHidden();
    const duration = await page.locator('.profile-image').evaluate(el => getComputedStyle(el).animationDuration);
    expect(parseFloat(duration)).toBeLessThan(0.001);
  });
});
