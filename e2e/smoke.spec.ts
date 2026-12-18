import { expect, test } from '@playwright/test';

const PAGES = [
  { path: '/', title: 'Abhay Korat | Lead Mobile Engineer', heading: 'Abhay Korat' },
  { path: '/about/', title: 'About | Abhay Korat', heading: 'Professional Summary' },
  { path: '/experience/', title: 'Experience | Abhay Korat', heading: 'Professional Experience' },
  { path: '/projects/', title: 'Projects | Abhay Korat', heading: 'Featured Projects' },
  { path: '/contributions/', title: 'Contributions | Abhay Korat', heading: 'Contribute to Learn as Much as You CAN' },
  { path: '/contact/', title: 'Contact | Abhay Korat', heading: 'How I Can Help' },
];

for (const page of PAGES) {
  test(`${page.path} is pre-rendered, loads and hydrates without errors`, async ({ page: browser, request }) => {
    // The HTML itself carries the content, before any JavaScript runs.
    const html = await (await request.get(page.path)).text();
    expect(html).toContain(`<title>${page.title}</title>`);
    expect(html).toContain(page.heading.replace('&', '&amp;'));

    const errors: string[] = [];
    browser.on('console', message => message.type() === 'error' && errors.push(message.text()));
    browser.on('pageerror', error => errors.push(error.message));

    await browser.goto(page.path);
    await expect(browser).toHaveTitle(page.title);
    await expect(browser.getByRole('heading', { name: page.heading }).first()).toBeVisible();
    await browser.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
  });
}

test('moves between pages without reloading', async ({ page, isMobile }) => {
  await page.goto('/');
  await page.evaluate(() => ((window as unknown as { marker: number }).marker = 1));
  if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Projects' }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page).toHaveTitle('Projects | Abhay Korat');
  expect(await page.evaluate(() => (window as unknown as { marker?: number }).marker)).toBe(1);
});

test('the contact form explains mistakes, then sends', async ({ page }) => {
  // Never send a real message: answer the form service ourselves.
  let posted = 0;
  await page.route('https://formsubmit.co/**', route => {
    posted++;
    return route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":"true"}' });
  });

  await page.goto('/contact/');
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.getByText('Please enter your name.')).toBeVisible();
  await expect(page.getByLabel(/^Name/)).toBeFocused();
  expect(posted).toBe(0);

  await page.getByLabel(/^Name/).fill('Test Visitor');
  await page.getByLabel(/^Email/).fill('visitor@example.com');
  await page.getByLabel(/^Message/).fill('Hello, this is an automated smoke test message.');
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.getByText('Message sent')).toBeVisible({ timeout: 15_000 });
  expect(posted).toBe(1);
});
