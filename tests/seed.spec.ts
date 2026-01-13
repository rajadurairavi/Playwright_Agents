import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    // generate code here.
    await page.goto('https://demo.automationtesting.in/Register.html');
    await expect(page).toHaveTitle(/Register/);
  });
});
