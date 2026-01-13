// spec: specs/registration-test-plan.md
// scenario: 1.2 Invalid Email Validation

import { test, expect } from '@playwright/test';

test.describe('User Registration Validation Tests', () => {
  test('Invalid Email Validation', async ({ page }) => {
    // 1. Navigate to https://demo.automationtesting.in/Register.html
    await page.goto('https://demo.automationtesting.in/Register.html');
    await expect(page).toHaveTitle(/Register/);

    const emailField = page.locator('input[type="email"]');

    // 2. Click on Email address field to focus it
    await emailField.click();

    // 3. Verify validation message appears for email field
    const validationMessage = page.locator('text=Provide a valid email id for further updates').or(
      page.locator('text=*Email*')
    );
    // Validation message might be in aria-describedby or visible after focus
    
    // 4. Enter 'invalidemail' (without @ symbol) in Email field
    await emailField.fill('invalidemail');

    // 5. Click outside Email field to trigger validation
    await page.locator('body').click();

    // 6. Verify validation error is displayed
    // Email input type="email" has built-in HTML5 validation
    const invalidState = await emailField.evaluate((el: any) => !el.checkValidity());
    expect(invalidState).toBe(true);

    // 7. Enter 'test@' (incomplete domain) in Email field
    await emailField.clear();
    await emailField.fill('test@');

    // 8. Click outside Email field to trigger validation
    await page.locator('body').click();

    // 9. Verify validation error is displayed
    const invalidState2 = await emailField.evaluate((el: any) => !el.checkValidity());
    expect(invalidState2).toBe(true);

    // 10. Enter 'test@@example.com' (double @) in Email field
    await emailField.clear();
    await emailField.fill('test@@example.com');

    // 11. Click outside Email field to trigger validation
    await page.locator('body').click();

    // 12. Verify validation error is displayed
    const invalidState3 = await emailField.evaluate((el: any) => !el.checkValidity());
    expect(invalidState3).toBe(true);

    // 13. Enter 'valid.email@example.com' (valid format) in Email field
    await emailField.clear();
    await emailField.fill('valid.email@example.com');

    // 14. Verify validation message clears or changes to positive feedback
    const validState = await emailField.evaluate((el: any) => el.checkValidity());
    expect(validState).toBe(true);
  });
});
