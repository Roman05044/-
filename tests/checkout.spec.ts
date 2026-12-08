import { test, expect } from './fixtures';
import {
  BOUNDARY_CUSTOMER_CASES,
  makeBoundaryCustomer,
  makeCustomer,
} from './data/factories';

test.describe('Оформлення замовлення', () => {
  test(
    'оформлення замовлення завершується подякою',
    { tag: '@smoke' },
    async ({ inventoryPage, cartPage, checkoutPage }) => {
      await test.step('Додати товар до кошика', async () => {
        await inventoryPage.product('Sauce Labs Bike Light').addToCart();
      });

      await test.step('Перейти до кошика та розпочати оформлення', async () => {
        await inventoryPage.header.openCart();
        await expect(cartPage.items).toHaveCount(1);
        await cartPage.checkout();
      });

      await test.step('Заповнити дані покупця й підтвердити замовлення', async () => {
        await checkoutPage.fillCustomer(makeCustomer());
        await expect(checkoutPage.summaryInfo).toBeVisible();
        await checkoutPage.finish();
      });

      await test.step('Перевірити повідомлення про успішне замовлення', async () => {
        await expect(checkoutPage.completeHeader).toHaveText(
          'Thank you for your order!',
        );
      });
    },
  );

  test('порожнє прізвище блокує оформлення', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.product('Sauce Labs Onesie').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();

    await checkoutPage.fillCustomer(makeCustomer({ lastName: '' }));

    await expect(checkoutPage.error).toContainText(/Last Name is required/);
  });
});

test.describe('Оформлення замовлення з межовими даними покупця (Варіант 5)', () => {
  for (const scenario of BOUNDARY_CUSTOMER_CASES) {
    test(`приймає межове значення: ${scenario.title}`, async ({
      inventoryPage,
      cartPage,
      checkoutPage,
    }) => {
      const customer = makeBoundaryCustomer(scenario.kind);
      expect(customer[scenario.field]).toMatch(scenario.pattern);

      await test.step('Додати товар і перейти до форми оформлення', async () => {
        await inventoryPage.product('Sauce Labs Backpack').addToCart();
        await inventoryPage.header.openCart();
        await cartPage.checkout();
      });

      await test.step(`Ввести межові дані (${scenario.title})`, async () => {
        await checkoutPage.fillCustomer(customer);
        await expect(checkoutPage.error).toHaveCount(0);
        await expect(checkoutPage.summaryInfo).toBeVisible();
      });

      await test.step('Завершити оформлення замовлення', async () => {
        await checkoutPage.finish();
        await expect(checkoutPage.completeHeader).toHaveText(
          'Thank you for your order!',
        );
      });
    });
  }
});
