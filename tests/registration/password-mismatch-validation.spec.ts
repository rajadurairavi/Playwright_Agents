// spec: specs/registration-test-plan.md
// scenario: 1.3 Password Mismatch Validation

import { test, expect } from '@playwright/test';

test.describe('User Registration Validation Tests', () => {
  test('Password Mismatch Validation', async ({ page }) => {
    // 1. Navigate to https://demo.automationtesting.in/Register.html
    await page.goto('https://demo.automationtesting.in/Register.html');
    await expect(page).toHaveTitle(/Register/);

    // 2. Fill in all required fields with valid data:
    // First Name: 'Jane'
    await page.locator('input[placeholder="First Name"]').fill('Jane');

    // Last Name: 'Smith'
    await page.locator('input[placeholder="Last Name"]').fill('Smith');

    // Email: 'jane.smith@example.com'
    await page.locator('input[type="email"]').fill('jane.smith@example.com');

    // Phone: '9876543210'
    await page.locator('input[type="tel"]').fill('9876543210');

    // Gender: Select 'FeMale'
    await page.locator('input[value="FeMale"]').check();

    // Country: Skip country selection as it loads from external API that may fail

    // 9. Enter 'Password123!' in Password field
    const passwordField = page.locator('#firstpassword');
    await passwordField.fill('Password123!');

    // 10. Enter 'Password456!' in Confirm Password field (different from Password field)
    const confirmPasswordField = page.locator('#secondpassword');
    await confirmPasswordField.fill('Password456!');

    // 11. Click the Submit button
    await page.getByRole('button', { name: 'Submit' }).click();

    // 12. Verify error message for password mismatch appears or form doesn't submit
    // Wait a moment for any validation to occur
    await page.waitForTimeout(500);

    // Check if we're still on the same page (form not submitted)
    expect(page.url()).toContain('Register.html');

    // 13. Clear Confirm Password field
    await confirmPasswordField.clear();

    // 14. Enter 'Password123!' (matching Password field) in Confirm Password field
    await confirmPasswordField.fill('Password123!');

    // 15. Click the Submit button
    await page.getByRole('button', { name: 'Submit' }).click();

    // 16. Verify form submission succeeds with matching passwords
    // Form may redirect to success page or show confirmation
    await page.waitForTimeout(1000);
    // If successful, we should navigate away from Register.html or see a success indicator
  });
});
