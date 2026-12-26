import { expect, type Locator, type Page } from '@playwright/test';

export interface StubProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

export const stubProducts: StubProduct[] = [
  {
    id: 1,
    title: 'Stub Product One',
    price: 10,
    description: 'First stub product',
    category: 'stub',
    image: 'https://example.com/1.png',
    rating: { rate: 4, count: 2 },
  },
  {
    id: 2,
    title: 'Stub Product Two',
    price: 25.5,
    description: 'Second stub product',
    category: 'stub',
    image: 'https://example.com/2.png',
    rating: { rate: 5, count: 3 },
  },
];

export class ShopPage {
  readonly flyout: Locator;
  readonly themeToggle: Locator;

  constructor(private readonly page: Page) {
    this.flyout = page.getByLabel('Cart summary');
    this.themeToggle = page.getByRole('button', {
      name: /switch to (dark|light) theme/iu,
    });
  }

  async stubApi(): Promise<void> {
    await this.page.route('https://fakestoreapi.com/**', async (route) => {
      const url = route.request().url();
      if (url.endsWith('/products')) {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(stubProducts),
        });
        return;
      }
      const id = Number(url.split('/').pop());
      const product = stubProducts.find((entry) => entry.id === id);
      await route.fulfill({
        status: product ? 200 : 404,
        contentType: 'application/json',
        body: JSON.stringify(product ?? {}),
      });
    });
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await this.expectHeading('Stub Product One');
  }

  expectHeading(name: string) {
    return expect(this.page.getByRole('heading', { name })).toBeVisible();
  }

  card(title: string): Locator {
    return this.page
      .getByRole('article')
      .filter({ has: this.page.getByRole('heading', { name: title }) });
  }

  cartRow(title: string): Locator {
    return this.page
      .getByRole('listitem')
      .filter({ has: this.page.getByRole('heading', { name: title }) });
  }

  async addToCart(title: string): Promise<void> {
    await this.card(title).getByRole('button', { name: 'Add' }).click();
  }

  async increaseQuantity(title: string): Promise<void> {
    await this.card(title).getByRole('button', { name: 'Increase quantity' }).click();
  }

  async decreaseQuantity(title: string): Promise<void> {
    await this.card(title).getByRole('button', { name: 'Decrease quantity' }).click();
  }

  async removeFromCart(title: string): Promise<void> {
    await this.card(title).getByRole('button', { name: 'remove' }).click();
  }

  async goTo(pageName: 'Home' | 'Cart' | 'About'): Promise<void> {
    await this.page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: pageName })
      .click();
  }

  async toggleTheme(): Promise<void> {
    await this.themeToggle.click();
  }

  expectFlyout(text: string) {
    return expect(this.flyout).toContainText(text);
  }

  expectTheme(theme: 'light' | 'dark') {
    return expect(this.page.locator('html')).toHaveAttribute('data-theme', theme);
  }
}
