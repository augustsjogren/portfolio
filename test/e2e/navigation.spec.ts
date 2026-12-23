import { test, expect } from '@playwright/test';
import { setupConsoleErrorCapture } from './helpers';

test.describe('Navigation', () => {
  test('navbar links walk through every page without console errors, and back works', async ({
    page,
  }) => {
    const { getErrors } = setupConsoleErrorCapture(page);
    await page.goto('/');

    const nav = page.getByRole('banner');
    await expect(nav.getByRole('link')).toHaveText([
      'Home',
      'How I work',
      'Projects',
      'Contact',
    ]);

    await nav.getByRole('link', { name: 'How I work' }).click();
    await expect(page).toHaveURL('/how-i-work');

    await nav.getByRole('link', { name: 'Projects', exact: true }).click();
    await expect(page).toHaveURL('/projects');

    await nav.getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL('/contact');

    await nav.getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL('/');

    await page.goBack();
    await expect(page).toHaveURL('/contact');

    expect(getErrors()).toHaveLength(0);
  });

  test('Projects tab is highlighted on Seloria pages, and only there', async ({
    page,
  }) => {
    const nav = page.getByRole('banner');
    const projects = nav.getByRole('link', { name: 'Projects', exact: true });
    const contact = nav.getByRole('link', { name: 'Contact' });

    for (const path of ['/projects', '/seloria', '/seloria/privacy', '/seloria/support']) {
      await page.goto(path);
      await expect(projects).toHaveClass(/active/);
      await expect(projects).toHaveAttribute(
        'aria-current',
        path === '/projects' ? 'page' : 'location'
      );
      await expect(nav.getByRole('link', { name: 'Home', exact: true })).not.toHaveAttribute('aria-current');
      await expect(contact).not.toHaveClass(/active/);
    }

    await page.goto('/contact');
    await expect(projects).not.toHaveClass(/active/);
    await expect(projects).not.toHaveAttribute('aria-current');
    await expect(contact).toHaveAttribute('aria-current', 'page');
  });

  test('navigating to a new page scrolls to the top', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 400 });
    await page.goto('/how-i-work');
    // Pages are lazy-loaded; wait for content so the document is tall enough to scroll.
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

    // dispatchEvent avoids Playwright scrolling the (non-sticky) header into view first.
    await page
      .getByRole('banner')
      .getByRole('link', { name: 'Contact' })
      .dispatchEvent('click');
    await expect(page).toHaveURL('/contact');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  });
});
