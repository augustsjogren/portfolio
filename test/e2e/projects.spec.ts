import { test, expect } from '@playwright/test';
import { setupConsoleErrorCapture } from './helpers';

test.describe('Projects page', () => {
  test('renders heading and both project cards', async ({ page }) => {
    const { getErrors } = setupConsoleErrorCapture(page);
    await page.goto('/projects');

    await expect(page).toHaveTitle(/Projects/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 2, name: 'Seloria' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 2, name: 'chef' })
    ).toBeVisible();
    expect(getErrors()).toHaveLength(0);
  });

  test('project cards fit a 320 pixel viewport without horizontal scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto('/projects');
    const cards = page.getByRole('main').getByRole('list').getByRole('listitem');
    await expect(cards).toHaveCount(2);
    await expect(cards.first()).toBeVisible();

    await expect.poll(() =>
      page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)
    ).toBe(true);
    await expect.poll(() =>
      cards.evaluateAll((items) =>
        items.every((item) => {
          const rect = item.getBoundingClientRect();
          const container = item.parentElement?.getBoundingClientRect();
          return !!container && rect.left >= container.left - 1 && rect.right <= container.right + 1;
        })
      )
    ).toBe(true);
  });

  test('cards link to Seloria internally, App Store and chef externally', async ({
    page,
  }) => {
    await page.goto('/projects');

    const seloria = page.getByRole('link', { name: /read more: seloria/i });
    await expect(seloria).toHaveAttribute('href', '/seloria');
    await expect(seloria).not.toHaveAttribute('target', '_blank');

    const store = page.getByRole('link', { name: 'App Store' });
    await expect(store).toHaveAttribute(
      'href',
      'https://apps.apple.com/app/seloria/id6837990085'
    );
    await expect(store).toHaveAttribute('target', '_blank');
    await expect(store).toHaveAttribute('rel', /noreferrer/);

    const chef = page.getByRole('link', { name: /view on github: chef/i });
    await expect(chef).toHaveAttribute(
      'href',
      'https://github.com/augustsjogren/chef'
    );
    await expect(chef).toHaveAttribute('target', '_blank');
    await expect(chef).toHaveAttribute('rel', /noreferrer/);
  });
});
