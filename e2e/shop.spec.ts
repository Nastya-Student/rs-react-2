import { expect, test } from '@playwright/test';
import { ShopPage } from './pages/shopPage.ts';

// Each test gets a fresh browser context, so localStorage starts clean.
test.beforeEach(async ({ page }) => {
  const shop = new ShopPage(page);
  await shop.stubApi();
});

test('adds a product to the cart and updates the flyout', async ({ page }) => {
  const shop = new ShopPage(page);
  await shop.open();

  await shop.addToCart('Stub Product One');

  await shop.expectFlyout('Cart: 1 item · $10.00');
  await expect(shop.card('Stub Product One').getByTestId('quantity-1')).toHaveText('1');
});

test('changes quantity and removes a product', async ({ page }) => {
  const shop = new ShopPage(page);
  await shop.open();
  await shop.addToCart('Stub Product One');

  await shop.increaseQuantity('Stub Product One');
  await shop.increaseQuantity('Stub Product One');
  await shop.expectFlyout('Cart: 3 items · $30.00');

  await shop.decreaseQuantity('Stub Product One');
  await shop.expectFlyout('Cart: 2 items · $20.00');

  await shop.removeFromCart('Stub Product One');
  await shop.expectFlyout('Cart: 0 items · $0.00');
  await expect(shop.card('Stub Product One').getByRole('button', { name: 'Add' })).toBeVisible();
});

test('keeps the cart across navigation and reload', async ({ page }) => {
  const shop = new ShopPage(page);
  await shop.open();
  await shop.addToCart('Stub Product One');

  await shop.goTo('Cart');
  await shop.expectHeading('Stub Product One');
  await shop.expectFlyout('Cart: 1 item · $10.00');

  await shop.goTo('About');
  await shop.expectFlyout('Cart: 1 item · $10.00');

  await page.reload();
  await shop.expectFlyout('Cart: 1 item · $10.00');
  await shop.goTo('Cart');
  await shop.expectHeading('Stub Product One');
});

test('toggles the light/dark theme across pages', async ({ page }) => {
  const shop = new ShopPage(page);
  await shop.open();

  await shop.expectTheme('light');
  await shop.toggleTheme();
  await shop.expectTheme('dark');

  await shop.goTo('About');
  await shop.expectTheme('dark');

  await shop.toggleTheme();
  await shop.expectTheme('light');
});
