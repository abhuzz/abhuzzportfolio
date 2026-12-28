import { expect, test } from '@playwright/test';

const STORE = 'https://apps.apple.com/us/app/lekha-sheet/id6761659449';
const EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
const PAGES = [
  { path: '/LekhaSheet/', title: 'LekhaSheet - Professional CSV Editor & Excel Converter', h1: 'Turn CSV files into proper spreadsheets' },
  { path: '/LekhaSheet/support.html', title: 'Support – LekhaSheet', h1: 'Support' },
  { path: '/LekhaSheet/privacy.html', title: 'Privacy Policy – LekhaSheet', h1: 'Privacy Policy' },
  { path: '/LekhaSheet/terms.html', title: 'Terms & Conditions – LekhaSheet', h1: 'Terms & Conditions' },
];

for (const { path, title, h1 } of PAGES) {
  test(`${path} loads cleanly, with its tags, ordered headings and working links`, async ({ page, request }) => {
    const errors: string[] = [];
    page.on('console', message => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(path);

    await expect(page).toHaveTitle(title);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://abhaykorat.com${path}`);
    await expect(page.locator('meta[name="apple-itunes-app"]')).toHaveAttribute('content', 'app-id=6761659449');
    await expect(page.getByRole('link', { name: 'Download App' })).toHaveAttribute('href', STORE);

    const levels = await page.locator('h1, h2, h3, h4').evaluateAll(hs => hs.map(h => Number(h.tagName[1])));
    levels.forEach((level, i) => expect(level - (levels[i - 1] ?? 0), `heading ${i + 1}`).toBeLessThanOrEqual(1));

    // Links and files on this site exist, and links within a page have a target.
    const refs = await page.locator('[href^="/"], [src^="/"]').evaluateAll(els =>
      els.map(el => (el.getAttribute('href') ?? el.getAttribute('src'))!.split('#')[0]));
    for (const ref of new Set(refs)) expect((await request.get(ref)).status(), ref).toBe(200);
    const missing = await page.locator('a[href^="#"]').evaluateAll(as =>
      as.map(a => a.getAttribute('href')!.slice(1)).filter(id => !document.getElementById(id)));
    expect(missing).toEqual([]);

    // Nothing is wider than the screen.
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test('the LekhaSheet landing page is light and shows every picture', async ({ page }) => {
  let bytes = 0;
  page.on('response', async response => { bytes += (await response.body().catch(() => Buffer.alloc(0))).length; });
  await page.goto('/LekhaSheet/');
  for (const img of await page.locator('img').all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
  await page.waitForLoadState('networkidle');
  expect(bytes).toBeLessThan(1_600_000);
});

test('the sample sheet searches, sorts, edits and exports', async ({ page }) => {
  await page.goto('/LekhaSheet/#try');
  const rows = page.locator('#sheet tbody tr');
  const out = page.locator('#out');
  await expect(rows).toHaveCount(5);

  await page.getByRole('button', { name: 'Qty' }).click();
  await expect(rows.first()).toContainText('MCB 32 A');
  await expect(page.getByRole('columnheader', { name: 'Qty' })).toHaveAttribute('aria-sort', 'ascending');

  await page.getByLabel('Search the sample sheet').fill('switch');
  await expect(rows).toHaveCount(1);
  await expect(page.getByRole('status')).toHaveText('1 row × 4 cols');

  await page.getByLabel('Qty of Modular switch').fill('275');
  await expect(out).toContainText('Modular switch,8536,275,72');
  await page.getByRole('button', { name: 'JSONL' }).click();
  await expect(out).toHaveText('{"Item":"Modular switch","HSN":"8536","Qty":275,"Rate":72}');
});

test('the subscription price, period and legal links are shown together', async ({ page }) => {
  await page.goto('/LekhaSheet/');
  const pricing = page.locator('#pricing');
  await expect(pricing).toContainText('auto-renewing monthly subscription');
  await expect(pricing).toContainText('$2.99 a month');
  await expect(pricing.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/LekhaSheet/privacy.html');
  await expect(pricing.getByRole('link', { name: /EULA/ })).toHaveAttribute('href', EULA);
  await page.goto('/LekhaSheet/terms.html');
  await expect(page.locator(`main a[href="${EULA}"]`)).toBeVisible();
});
