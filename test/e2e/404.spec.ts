import { test, expect } from '@playwright/test';
import { notFound } from '../../src/content';

test.describe('Unknown URLs', () => {
  test('respond with a real 404 status and a noindex, canonical-free head', async ({
    request,
  }) => {
    const res = await request.get('/no-such-page');
    expect(res.status()).toBe(404);
    const html = await res.text();

    expect(html).toContain(`<title>${notFound.pageTitle}</title>`);
    expect(html).toContain('<meta name="robots" content="noindex" />');
    expect(html).not.toContain('rel="canonical"');
    expect(html).not.toContain('property="og:url"');
    // Still the app shell, so the 404 page renders.
    expect(html).toContain('id="root"');
  });

  test('unknown paths under a real section also 404', async ({ request }) => {
    expect((await request.get('/seloria/nope')).status()).toBe(404);
  });

  test('real routes, with or without a trailing slash, are not 404s', async ({
    request,
  }) => {
    for (const path of ['/', '/projects', '/seloria/', '/seloria/privacy']) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
  });

  test('the 404 home link uses the accent color and returns home', async ({ page }) => {
    await page.goto('/no-such-page');
    const home = page.getByRole('main').getByRole('link', { name: notFound.linkLabel });
    await expect(home).toHaveCSS('color', 'rgb(228, 200, 127)');
    await home.click();
    await expect(page).toHaveURL('/');
  });

  test('the 404 page still renders in the browser', async ({ page }) => {
    await page.goto('/no-such-page');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      notFound.heading.map((part) => part.text).join('')
    );
  });
});
