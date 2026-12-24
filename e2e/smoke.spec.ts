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

test('a project page is pre-rendered with its own tags and loads cleanly', async ({ page, request }) => {
  const html = await (await request.get('/projects/sundarkand/')).text();
  expect(html).toContain('<title>Sundarkand | Abhay Korat</title>');
  expect(html).toContain('<link rel="canonical" href="https://abhaykorat.com/projects/sundarkand/" />');
  expect(html).toContain('"@type":"MobileApplication"');

  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/projects/sundarkand/');
  await expect(page.getByRole('heading', { level: 1, name: 'Sundarkand' })).toBeVisible();
  await expect(page.getByRole('img', { name: /Home screen/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('filters narrow the projects and keep the choice in the address', async ({ page }) => {
  await page.goto('/projects/');
  await page.getByRole('button', { name: /^Flutter/ }).click();
  await page.getByRole('button', { name: /^Fintech/ }).click();
  await expect(page).toHaveURL(/stack=flutter/);
  await expect(page).toHaveURL(/domain=fintech/);
  await expect(page.getByText(/Showing 3 of \d+ projects/)).toBeVisible();

  await page.getByRole('link', { name: 'Project details' }).first().click();
  await expect(page).toHaveURL(/\/projects\/[a-z0-9-]+$/);
  await page.goBack();
  await expect(page.getByText(/Showing 3 of \d+ projects/)).toBeVisible();
});

// The HTML is built without a query, so opening a filtered or searched link
// directly must still hydrate cleanly and then show the filtered result.
for (const { url, expected } of [
  { url: '/projects/?stack=flutter&domain=fintech', expected: /Showing 3 of \d+ projects/ },
  { url: '/contributions/?q=swift+tour', expected: /Showing 1 of \d+ resources/ },
]) {
  test(`opening ${url} directly hydrates without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', message => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url);
    await expect(page.getByText(expected)).toBeVisible();
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
  });
}

test('the XTS page shows its screenshots, highlights and architecture', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', message => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/projects/xtsapp/');
  await expect(page.getByRole('heading', { level: 2, name: 'Highlights' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'How it fits together' })).toBeVisible();
  const shots = page.locator('.screenshot img');
  await expect(shots).toHaveCount(4);
  for (let i = 0; i < 4; i++) {
    await shots.nth(i).scrollIntoViewIfNeeded();
    await expect.poll(() => shots.nth(i).evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('the Home page teases each featured project and opens it', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Featured project')).toHaveCount(4);
  await page.getByRole('link', { name: /See BullForce/ }).click();
  await expect(page).toHaveURL(/\/projects\/bullforce$/);
  await expect(page.getByRole('heading', { level: 1, name: 'BullForce' })).toBeVisible();
});

test('the BullForce page shows its screenshots, onboarding journey and store links', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', message => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/projects/bullforce/');
  await expect(page.getByRole('heading', { level: 2, name: 'Onboarding journey' })).toBeVisible();
  await expect(page.locator('.flow-step')).toHaveCount(9);
  await expect(page.getByRole('link', { name: 'Get it on Google Play: BullForce' })).toBeVisible();
  const shots = page.locator('.screenshot img');
  await expect(shots).toHaveCount(9);
  for (let i = 0; i < 9; i++) {
    await shots.nth(i).scrollIntoViewIfNeeded();
    await expect.poll(() => shots.nth(i).evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('the Alley Data page shows its screenshots, highlights and feature map', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', message => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/projects/alleydata/');
  await expect(page.getByRole('heading', { level: 2, name: 'What is inside the app' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Get it on Google Play: AlleyData' })).toBeVisible();
  const shots = page.locator('.screenshot img');
  await expect(shots).toHaveCount(8);
  for (let i = 0; i < 8; i++) {
    await shots.nth(i).scrollIntoViewIfNeeded();
    await expect.poll(() => shots.nth(i).evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('the SurgiNav XR page shows its drawing, results chart, notice and measurement steps', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', message => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/projects/surginav-xr/');
  await expect(page.getByRole('note')).toContainText('not a medical device');
  await expect(page.getByRole('heading', { level: 2, name: 'Results' })).toBeVisible();
  await expect(page.locator('.flow-step')).toHaveCount(5);
  const images = page.locator('.screenshot img, .project-figure img');
  await expect(images).toHaveCount(2);
  for (let i = 0; i < 2; i++) {
    await images.nth(i).scrollIntoViewIfNeeded();
    await expect.poll(() => images.nth(i).evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});
