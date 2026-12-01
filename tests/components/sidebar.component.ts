import { type Locator } from '@playwright/test';

export class Sidebar {
  readonly items: Locator;
  readonly allItemsButton: Locator;
  readonly dynamicCatalogButton: Locator;
  readonly aboutLink: Locator;
  readonly logoutButton: Locator;
  readonly resetAppStateButton: Locator;

  constructor(readonly root: Locator) {
    this.items = root.locator('.bm-item');
    this.allItemsButton = root.getByRole('button', { name: 'All Items' });
    this.dynamicCatalogButton = root.getByRole('button', {
      name: 'Dynamic Catalog',
    });
    this.aboutLink = root.getByRole('link', { name: 'About' });
    this.logoutButton = root.getByRole('button', { name: 'Logout' });
    this.resetAppStateButton = root.getByRole('button', {
      name: 'Reset App State',
    });
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }

  async resetAppState(): Promise<void> {
    await this.resetAppStateButton.click();
  }
}
