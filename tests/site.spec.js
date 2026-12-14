const { test, expect } = require('@playwright/test');

test('1. На странице есть нужный текст', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
  await expect(page.getByText('Get started')).toBeVisible();
});

test('2. Работа с поиском (интерактив + форма)', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByPlaceholder('Search docs').fill('locators');
  await expect(page.getByRole('heading', { name: 'Resilient locators' })).toBeVisible();
});

test('3. Переход на другую страницу', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page).toHaveURL(/\/docs\/intro/);
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
