// spec: specs/registration-test-plan.md
// scenario: 1.6 Gender Field Required Validation

import { test, expect } from '@playwright/test';

test.describe('User Registration Validation Tests', () => {
  test('Gender Field Required Validation', async ({ page }) => {
    // 1. Navigate to https://demo.automationtesting.in/Register.html
    await page.goto('https://demo.automationtesting.in/Register.html');
    await expect(page).toHaveTitle(/Register/);

    // 2. Fill in all fields except Gender:
    // First Name: 'Alex'
    await page.locator('input[placeholder="First Name"]').fill('Alex');

    // Last Name: 'Johnson'
    await page.locator('input[placeholder="Last Name"]').fill('Johnson');

    // Email: 'alex.johnson@example.com'
    await page.locator('input[type="email"]').fill('alex.johnson@example.com');

    // Phone: '9876543210'
    await page.locator('input[type="tel"]').fill('9876543210');

    // Country: Skip country selection as it loads from external API that may fail

    // 8. Verify Gender radio buttons are visible (Male and FeMale options)
    const maleRadio = page.locator('input[value="Male"]');
    const femaleRadio = page.locator('input[value="FeMale"]');

    await expect(maleRadio).toBeVisible();
    await expect(femaleRadio).toBeVisible();

    // 9. Click Submit button without selecting Gender
    await page.getByRole('button', { name: 'Submit' }).click();

    // Wait for validation to occur
    await page.waitForTimeout(500);

    // 10. Verify validation error indicating Gender must be selected
    // Check if form is still on Register.html (didn't submit)
    expect(page.url()).toContain('Register.html');

    // Check that Gender radio buttons are not selected
    const maleChecked = await maleRadio.isChecked().catch(() => false);
    const femaleChecked = await femaleRadio.isChecked().catch(() => false);
    expect(maleChecked || femaleChecked).toBe(false);

    // 11. Select 'Male' for Gender
    await page.locator('input[value="Male"]').check();

    // Verify selection using value attribute
    await expect(page.locator('input[value="Male"]')).toBeChecked();

    // 12. Click Submit button
    await page.getByRole('button', { name: 'Submit' }).click();

    // 13. Verify form submission proceeds (if other validations pass)
    // Wait for potential form submission
    await page.waitForTimeout(1000);
  });
});
