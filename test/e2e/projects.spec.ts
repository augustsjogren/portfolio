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
