# Лабораторна робота № 8: Page Object Model, фікстури та тестові дані (Playwright)

**Виконавець:** Баш Роман Олександрович  
**Група:** ІПЗ 1  
**Варіант:** 5 (Фабрика покупця з межовими значеннями: прізвище з апострофом, дуже довге ім’я, поштовий індекс із літерами – параметризований тест)

## Мета роботи

Навчитися організовувати тестовий код за патерном Page Object Model із компонентними об’єктами, використовувати фікстури Playwright для композиції та підготовки стану, прискорювати набір через збережений стан автентифікації, генерувати відтворювані тестові дані через Faker і перевіряти ізоляцію тестів за паралельного виконання.

## Структура проєкту

- `playwright.config.ts` — конфігурація Playwright із проєктом `setup` та збереженим станом `.auth/standard.json`
- `tests/auth.setup.ts` — одноразова автентифікація стандартного користувача й збереження стану сесії
- `tests/pages/` — сторінкові об’єкти (`LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`) без тверджень
- `tests/components/` — компонентні об’єкти від кореневого локатора (`Header`, `ProductCard`, `Sidebar`)
- `tests/fixtures/index.ts` — фікстури сторінкових об’єктів та автоматична фікстура `seedFaker`
- `tests/data/factories.ts` — фабрика `makeCustomer` та фабрика межових значень покупця `makeBoundaryCustomer` (Варіант 5)
- `tests/data/users.ts` — тестові облікові записи Swag Labs
- `tests/login.spec.ts` — тести входу з явним скиданням `storageState`
- `tests/inventory.spec.ts` — тести каталогу товарів
- `tests/sidebar.spec.ts` — тести бічного меню та виходу із системи
- `tests/checkout.spec.ts` — тести оформлення замовлення та параметризований набір Варіанта 5

## Запуск тестів та перевірка ізоляції

```bash
npm test
npm run test:isolation   # npx playwright test --workers=4 --repeat-each=5
npm run lint
npm run format
```
