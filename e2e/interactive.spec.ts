import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

const watchErrors = (page: Page) => {
  const errors: string[] = [];
  page.on('console', message => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', error => errors.push(error.message));
  return errors;
};

test('the command palette opens with the keyboard and goes to a project', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const input = page.getByRole('combobox');
  await expect(input).toBeFocused();
  await input.fill('sundarkand');
  await expect(page.getByRole('option', { name: /Sundarkand/ }).first()).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/projects\/sundarkand$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Sundarkand' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('the light theme is remembered and applied before the page paints', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  // Read the attribute as early as possible on the next load, before React runs.
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      (window as unknown as { themeAtLoad?: string }).themeAtLoad = document.documentElement.dataset.theme;
    });
  });
  await page.reload();
  expect(await page.evaluate(() => (window as unknown as { themeAtLoad?: string }).themeAtLoad)).toBe('light');
  await expect(page.getByRole('button', { name: 'Switch to dark theme' })).toBeVisible();
});

test.describe('every page in the light theme', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('theme', 'light'));
  });

  for (const path of ['/', '/about/', '/experience/', '/projects/', '/projects/sundarkand/', '/contributions/', '/contact/']) {
    test(`${path} hydrates without errors`, async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
    });
  }

  test('the stars turn into faint ink dots', async ({ page }) => {
    await page.goto('/');
    const filter = await page.locator('canvas.starfield').evaluate(el => getComputedStyle(el).filter);
    expect(filter).toContain('invert');
  });
});

test('choosing a constellation lists its skills', async ({ page }) => {
  await page.goto('/about/');
  const security = page.locator('.constellation-map:visible').getByRole('button', { name: /^Security, \d+ skills$/ });
  await security.click();
  await expect(security).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.constellation-panel')).toContainText('Certificate Pinning');
});

test('the warp timeline lights every year by the end of the page', async ({ page }) => {
  await page.goto('/experience/');
  const stops = page.locator('.warp-stop');
  const total = await stops.count();
  expect(total).toBeGreaterThan(3);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.locator('.warp-stop.is-lit')).toHaveCount(total);
});
