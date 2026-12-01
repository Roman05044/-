import { type Locator } from '@playwright/test';

export class Header {
  readonly cartBadge: Locator;
  private readonly cartLink: Locator;
  private readonly menuButton: Locator;

  constructor(readonly root: Locator) {
    this.cartBadge = root.locator('.shopping_cart_badge');
    this.cartLink = root.locator('.shopping_cart_link');
    this.menuButton = root.getByRole('button', { name: 'Open Menu' });
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async openMenu(): Promise<void> {
    await this.menuButton.click();
  }
}
