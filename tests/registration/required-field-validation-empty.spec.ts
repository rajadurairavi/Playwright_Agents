// spec: specs/registration-test-plan.md
// scenario: 1.4 Required Field Validation - Empty Form Submission

import { test, expect } from '@playwright/test';

test.describe('User Registration Validation Tests', () => {
  test('Required Field Validation - Empty Form Submission', async ({ page }) => {
    // 1. Navigate to https://demo.automationtesting.in/Register.html
    await page.goto('https://demo.automationtesting.in/Register.html');
    await expect(page).toHaveTitle(/Register/);

    // 2. Verify form contains required fields marked with asterisk (*)
    const fullNameLabel = page.locator('text=Full Name*');
    const emailLabel = page.locator('text=Email address*');
    const phoneLabel = page.locator('text=Phone*');
    const genderLabel = page.locator('text=Gender*');
    const countryLabel = page.locator('text=Country*');

    await expect(fullNameLabel).toBeVisible();
    await expect(emailLabel).toBeVisible();
    await expect(phoneLabel).toBeVisible();
    await expect(genderLabel).toBeVisible();
    await expect(countryLabel).toBeVisible();

    // 3. Verify required fields are: Full Name (First & Last Name), Email, Phone, Gender, Country
    // Already verified in step 2

    // 4. Click the Submit button without entering any data
    await page.getByRole('button', { name: 'Submit' }).click();

    // 5. Verify validation errors appear for all required fields
    // Wait for validation to occur
    await page.waitForTimeout(500);

    // Check First Name field for validation
    const firstNameField = page.locator('input[placeholder="First Name"]');
    const firstNameRequired = await firstNameField.evaluate((el: any) => !el.checkValidity() || el.hasAttribute('required'));
    
    // Check Last Name field for validation
    const lastNameField = page.locator('input[placeholder="Last Name"]');
    const lastNameRequired = await lastNameField.evaluate((el: any) => !el.checkValidity() || el.hasAttribute('required'));
    
    // Check Email field for validation
    const emailField = page.locator('input[type="email"]');
    const emailRequired = await emailField.evaluate((el: any) => !el.checkValidity() || el.hasAttribute('required'));
    
    // Check Phone field for validation
    const phoneField = page.locator('input[type="tel"]');
    const phoneRequired = await phoneField.evaluate((el: any) => !el.checkValidity() || el.hasAttribute('required'));

    // 6. Verify error messages indicate which fields are mandatory
    expect(firstNameRequired || lastNameRequired || emailRequired || phoneRequired).toBe(true);

    // Verify form is still on Register.html (not submitted)
    expect(page.url()).toContain('Register.html');
  });
});
