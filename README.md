# Лабораторна робота № 9: Контейнеризація та CI/CD (Docker, GitHub Actions, шардування, Allure)

**Виконавець:** Баш Роман Олександрович  
**Група:** ІПЗ 1  
**Варіант:** 5 (Коментар до запиту на злиття з підсумком прогону: кількість пройдених, упалих і нестабільних тестів)

## Мета роботи

Навчитися запускати тести в контейнері з відтворюваним середовищем, налаштовувати конвеєр неперервної інтеграції з кількома завданнями, розшаровувати й шардувати набір, формувати звітність Allure та діагностувати невдалі прогони за артефактами.

## Ключові елементи проєкту

- `Dockerfile` та `.dockerignore` - контейнеризація на основі `mcr.microsoft.com/playwright:v1.65.1-noble` (точний збіг із версією Playwright `1.65.1`)
- `.github/workflows/tests.yml` - трирівневий конвеєр (`quick` -> `smoke` -> `regression` на 4 шарди -> `report` з об'єднанням blob-звітів і PR-коментарем Варіанта 5)
- `scripts/summarize-results.mjs` - генерація підсумкової таблиці прогону (passed, failed, flaky, skipped) із `merged-results.json`
- `playwright.config.ts` - налаштування `CI=true` (`forbidOnly`, `retries: 2`) та репортера `allure-playwright`
- Тег `@smoke` на 4 критичних сценаріях та іменовані кроки `test.step(...)` у `tests/checkout.spec.ts`

## Основні команди

```bash
npm test                                    # локальний прогін усіх тестів
npm run test:smoke                          # димовий набір (@smoke)
npm run allure:generate                     # генерація звіту Allure
npm run allure:open                         # відкриття звіту Allure
docker build -t shop-tests .                # збирання Docker-образу
npm run lint && npx tsc --noEmit            # швидкі перевірки
```
