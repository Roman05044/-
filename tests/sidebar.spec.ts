import { test, expect } from './fixtures';

test.describe('Бічне меню', () => {
  test('відкриття бічного меню відображає всі очікувані пункти навігації', async ({
    inventoryPage,
  }) => {
    await inventoryPage.openMenu();

    await expect(inventoryPage.sidebar.root).toBeVisible();
    await expect(inventoryPage.sidebar.items).toHaveCount(5);
    await expect(inventoryPage.sidebar.items).toHaveText([
      'All Items',
      'Dynamic Catalog',
      'About',
      'Logout',
      'Reset App State',
    ]);

    await expect(inventoryPage.sidebar.allItemsButton).toBeVisible();
    await expect(inventoryPage.sidebar.dynamicCatalogButton).toBeVisible();
    await expect(inventoryPage.sidebar.aboutLink).toBeVisible();
    await expect(inventoryPage.sidebar.logoutButton).toBeVisible();
    await expect(inventoryPage.sidebar.resetAppStateButton).toBeVisible();
  });

  test(
    'вихід із системи через пункт «Logout» повертає користувача на сторінку входу',
    { tag: '@smoke' },
    async ({ page, inventoryPage, loginPage }) => {
      await inventoryPage.openMenu();

      await expect(inventoryPage.sidebar.logoutButton).toBeVisible();
      await inventoryPage.sidebar.logout();

      await expect(page).toHaveURL('https://www.saucedemo.com/');
      await expect(loginPage.form).toBeVisible();
    },
  );
});
