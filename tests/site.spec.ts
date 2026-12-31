import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const pages = ['/', '/en/', '/privacidade/', '/en/privacy/'];

const violations = async (page: Page) => {
  await page.evaluate(axe);
  return page.evaluate(async () => (await (window as any).axe.run()).violations.map((v: any) => `${v.id}: ${v.nodes.map((n: any) => n.target).join(' | ')}`));
};

for (const path of pages) {
  test(`${path} loads cleanly, is accessible and has correct search tags`, async ({ page, baseURL }) => {
    const problems: string[] = []; const outside: string[] = [];
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
    page.on('request', (r) => { if (!r.url().startsWith(baseURL!) && !r.url().startsWith('data:')) outside.push(r.url()); });
    const res = await page.goto(path);
    expect(res!.status()).toBe(200);
    expect(res!.headers()['content-security-policy']).toContain("default-src 'self'");
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://reloptica.com${path}`);
    await expect(page.locator('link[hreflang]')).toHaveCount(3);
    expect(await violations(page)).toEqual([]);
    expect(problems).toEqual([]);
    expect(outside).toEqual([]);
  });
}

test('no sideways scrolling, and booking stays reachable at every width', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 390, 768, 820, 1024, 1161, 1280, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `width ${width}`).toBeLessThanOrEqual(width);
    const target = (await page.locator('.menu-button').isVisible()) ? page.locator('.menu-button') : page.locator('#menu .button');
    const box = (await target.boundingBox())!;
    expect(box.x + box.width, `header at ${width}`).toBeLessThanOrEqual(width);
  }
});

test('language link keeps the visitor on the same page', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/privacidade/');
  await page.locator('.lang').click();
  await expect(page).toHaveURL(/\/en\/privacy\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('collections open by keyboard and give focus back', async ({ page }) => {
  await page.goto('/en/');
  const open = page.locator('[data-dialog=d-men]');
  await open.focus(); await page.keyboard.press('Enter');
  const dialog = page.locator('#d-men');
  await expect(dialog).toBeVisible();
  await page.waitForTimeout(200);
  expect(await violations(page)).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
});

test('empty form is stopped, and a failed send offers phone and WhatsApp', async ({ page }) => {
  await page.goto('/');
  let posts = 0;
  await page.route('**/api/booking', (r) => { posts++; return r.fulfill({ status: 503, json: {} }); });
  await page.locator('[type=submit]').click();
  await expect(page.locator('#e-first')).toHaveText('Preencha este campo.');
  await expect(page.locator('#b-first')).toBeFocused();
  expect(posts).toBe(0);
  await page.fill('#b-first', 'Ana'); await page.fill('#b-last', 'Silva'); await page.fill('#b-email', 'ana@example.com');
  await page.locator('[type=submit]').click();
  await expect(page.locator('.failed')).toBeVisible();
  await expect(page.locator('[data-wa]')).toHaveAttribute('href', /text=Ana/);
});

test('successful request shows confirmation', async ({ page }) => {
  await page.goto('/en/');
  await page.route('**/api/booking', (r) => r.fulfill({ json: { ok: true } }));
  await page.fill('#b-first', 'Ana'); await page.fill('#b-last', 'Silva'); await page.fill('#b-email', 'ana@example.com');
  await page.locator('[type=submit]').click();
  await expect(page.locator('.received')).toContainText('Request received');
});

test('unknown pages return 404', async ({ page, request }) => {
  // Crawlers do not send the headers a browser does, so check both.
  for (const path of ['/nada', '/nada/', '/llms.txt', '/api/nada']) expect((await request.get(path)).status(), path).toBe(404);
  expect((await page.goto('/nada/'))!.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Página não encontrada');
});

test('structured data matches the visible facts', async ({ page }) => {
  await page.goto('/');
  const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)['@graph'];
  const shop = graph.find((n: any) => n['@type'] === 'Optician');
  expect(shop.openingHoursSpecification.map((h: any) => `${h.opens}-${h.closes}`)).toEqual(['09:00-18:30', '09:00-13:00']);
  await expect(page.locator('#contactos')).toContainText('9:00–18:30');
  await expect(page.locator('#contactos')).toContainText('8100-683');
});

test('the hero lens follows the pointer', async ({ page }) => {
  await page.goto('/');
  const view = page.locator('.lens-view');
  const box = (await view.boundingBox())!;
  await view.dispatchEvent('pointermove', { clientX: box.x + box.width * 0.75, clientY: box.y + box.height * 0.5 });
  await expect.poll(() => page.locator('.ring').evaluate((r) => { const a = r.getBoundingClientRect(), b = r.parentElement!.getBoundingClientRect(); return Math.round((a.x + a.width / 2 - b.x) / b.width * 100); })).toBe(75);
});
