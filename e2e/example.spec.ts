import { test, expect } from '@playwright/test';
import { Characters } from './allCharacters';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
});

test('hitting a 404', async ({ page }) => {
  await page.goto('/smth');
  await expect(page.getByText('404: Page not found.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Go away' })).toBeVisible();
});
