import { test, expect } from '@playwright/test';
import { site } from '../../src/content';

test.describe('Footer layout', () => {
  for (const route of ['/contact', '/seloria/support', '/']) {
    test(`footer sits at the viewport bottom on a short ${route} page`, async ({
      page,
    }) => {
      // The home page contains more content than the other short routes.
      await page.setViewportSize({
        width: 1440,
        height: route === '/' ? 1800 : 1400,
      });
      await page.goto(route);

      const copyright = page.getByText(`© ${site.name}`, { exact: true });
      await expect(copyright).toBeInViewport();

      await expect
        .poll(() =>
          copyright.evaluate((element) => {
            const bottom = element.getBoundingClientRect().bottom;
            return {
              fits: document.documentElement.scrollHeight <= window.innerHeight,
              nearBottom: window.innerHeight - bottom <= 56,
            };
          })
        )
        .toEqual({ fits: true, nearBottom: true });
    });
  }

  test('footer follows the content on a long page without extra scrolling', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 600 });
    await page.goto('/seloria');

    const copyright = page.getByText(`© ${site.name}`, { exact: true });
    await expect(copyright).not.toBeInViewport();

    await copyright.scrollIntoViewIfNeeded();
    await expect(copyright).toBeInViewport();

    const lastLink = page.getByRole('link', { name: /support/i });
    await expect(lastLink).toBeVisible();

    await expect
      .poll(async () => {
        const [link, footer] = await Promise.all([
          lastLink.boundingBox(),
          copyright.boundingBox(),
        ]);
        return link && footer ? footer.y - (link.y + link.height) : -1;
      })
      .toBeGreaterThan(0);

    const [link, footer] = await Promise.all([
      lastLink.boundingBox(),
      copyright.boundingBox(),
    ]);
    if (!link || !footer) throw new Error('Footer or support link is missing');
    expect(footer.y - (link.y + link.height)).toBeLessThan(112);

    const belowFooter = await copyright.evaluate(
      (element) =>
        document.documentElement.scrollHeight -
        (element.getBoundingClientRect().bottom + window.scrollY)
    );
    expect(belowFooter).toBeLessThanOrEqual(56);
  });
});
