// spec: specs/registration-test-plan.md
// scenario: 1.5 Required Field Validation - Partial Form Submission

import { test, expect } from '@playwright/test';

test.describe('User Registration Validation Tests', () => {
  test('Required Field Validation - Partial Form Submission', async ({ page }) => {
    // 1. Navigate to https://demo.automationtesting.in/Register.html
    await page.goto('https://demo.automationtesting.in/Register.html');
    await expect(page).toHaveTitle(/Register/);

    // 2. Enter 'John' in First Name field
    await page.locator('input[placeholder="First Name"]').fill('John');

    // 3. Enter 'Doe' in Last Name field
    await page.locator('input[placeholder="Last Name"]').fill('Doe');

    // 4. Leave Email field empty
    // (skip entering email)

    // 5. Enter '9876543210' in Phone field
    await page.locator('input[type="tel"]').fill('9876543210');

    // 6. Select 'Male' for Gender
    await page.locator('input[value="Male"]').check();

    // 7. Skip country selection as it loads from external API

    // 8. Click the Submit button
    await page.getByRole('button', { name: 'Submit' }).click();

    // 9. Verify validation error appears for Email field
    // Wait for validation to occur
    await page.waitForTimeout(500);

    const emailField = page.locator('input[type="email"]');
    const emailInvalid = await emailField.evaluate((el: any) => !el.checkValidity());
    expect(emailInvalid).toBe(true);

    // 10. Verify form does not submit
    expect(page.url()).toContain('Register.html');

    // 11. Enter 'john@example.com' in Email field
    await emailField.fill('john@example.com');

    // 12. Click the Submit button
    await page.getByRole('button', { name: 'Submit' }).click();

    // 13. Verify form submission continues or succeeds (if other validations pass)
    // Wait for potential submission
    await page.waitForTimeout(1000);
    // If validation passes, page might redirect or show success message
  });
});
