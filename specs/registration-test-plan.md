# User Registration Test Plan

## Application Overview

This test plan covers the registration functionality at https://demo.automationtesting.in/Register.html. The registration form contains multiple fields including Full Name (First & Last Name), Address, Email, Phone, Gender, Hobbies, Languages, Skills, Country, Date of Birth, Password, and Confirm Password. The form includes both required and optional fields with various validation rules. Tests cover valid registration with all fields, invalid email validation, password mismatch validation, and required field validation.

## Test Scenarios

### 1. User Registration Validation Tests

**Seed:** `tests/seed.spec.ts`

#### 1.1. Valid Registration with All Fields

**File:** `tests/registration/valid-registration.spec.ts`

**Steps:**
  1. Navigate to https://demo.automationtesting.in/Register.html
  2. Enter 'John' in First Name field
  3. Enter 'Doe' in Last Name field
  4. Enter '123 Main Street, New York' in Address field
  5. Enter 'john.doe@example.com' in Email address field
  6. Enter '9876543210' in Phone field
  7. Select 'Male' for Gender
  8. Check 'Cricket' checkbox under Hobbies
  9. Select 'Python' from Skills dropdown
  10. Select a country from the Country dropdown
  11. Select year '1990', month 'January', and day '15' for Date of Birth
  12. Enter 'Password123!' in Password field
  13. Enter 'Password123!' in Confirm Password field
  14. Click the Submit button
  15. Wait for success confirmation message

**Expected Results:**
  - Registration form is displayed with all required fields (marked with *)
  - All form fields accept the entered data
  - Email field accepts valid email format (john.doe@example.com)
  - Phone field accepts numeric values
  - Gender radio button selection works correctly
  - Hobbies checkbox selection works correctly
  - Skills dropdown selection works correctly
  - Country dropdown selection works correctly
  - Date of Birth dropdowns populate correctly
  - Password fields accept the entered values
  - Matching passwords are accepted
  - Submit button is clickable and submits the form
  - Success message or confirmation is displayed after submission

#### 1.2. Invalid Email Validation

**File:** `tests/registration/invalid-email-validation.spec.ts`

**Steps:**
  1. Navigate to https://demo.automationtesting.in/Register.html
  2. Click on Email address field to focus it
  3. Verify validation message appears for email field
  4. Enter 'invalidemail' (without @ symbol) in Email field
  5. Click outside Email field to trigger validation
  6. Verify validation error is displayed
  7. Enter 'test@' (incomplete domain) in Email field
  8. Click outside Email field to trigger validation
  9. Verify validation error is displayed
  10. Enter 'test@@example.com' (double @) in Email field
  11. Click outside Email field to trigger validation
  12. Verify validation error is displayed
  13. Enter 'valid.email@example.com' (valid format) in Email field
  14. Verify validation message clears or changes to positive feedback

**Expected Results:**
  - Email field displays a validation message: 'Provide a valid email id for further updates'
  - Invalid email format 'invalidemail' triggers validation error
  - Invalid email format 'test@' triggers validation error
  - Invalid email format 'test@@example.com' triggers validation error
  - Valid email format 'valid.email@example.com' is accepted
  - Form prevents submission with invalid email formats
  - Email field uses HTML5 email input validation

#### 1.3. Password Mismatch Validation

**File:** `tests/registration/password-mismatch-validation.spec.ts`

**Steps:**
  1. Navigate to https://demo.automationtesting.in/Register.html
  2. Fill in all required fields with valid data:
  3.   - First Name: 'Jane'
  4.   - Last Name: 'Smith'
  5.   - Email: 'jane.smith@example.com'
  6.   - Phone: '9876543210'
  7.   - Gender: Select 'FeMale'
  8.   - Country: Select any country
  9. Enter 'Password123!' in Password field
  10. Enter 'Password456!' in Confirm Password field (different from Password field)
  11. Click the Submit button
  12. Verify error message for password mismatch appears
  13. Clear Confirm Password field
  14. Enter 'Password123!' (matching Password field) in Confirm Password field
  15. Click the Submit button
  16. Verify form submission succeeds with matching passwords

**Expected Results:**
  - Both Password and Confirm Password fields are present
  - Password field accepts the entered password
  - Confirm Password field accepts a different password without immediate error
  - Submit button prevents form submission when passwords don't match
  - Error message is displayed indicating password mismatch
  - When passwords match, error message disappears
  - Form submission succeeds when passwords match and all other fields are valid

#### 1.4. Required Field Validation - Empty Form Submission

**File:** `tests/registration/required-field-validation-empty.spec.ts`

**Steps:**
  1. Navigate to https://demo.automationtesting.in/Register.html
  2. Verify form contains required fields marked with asterisk (*)
  3. Verify required fields are: Full Name (First & Last Name), Email, Phone, Gender, Country
  4. Click the Submit button without entering any data
  5. Verify validation errors appear for all required fields
  6. Verify error messages indicate which fields are mandatory

**Expected Results:**
  - Required fields are clearly marked with asterisk (*) symbol
  - Required fields include: Full Name, Email address, Phone, Gender, Country
  - Form does not submit when required fields are empty
  - Validation error messages are displayed for empty required fields
  - Form shows visual indicators (e.g., red borders or error messages) for validation failures
  - Optional fields like Address, Hobbies, and Date of Birth don't block submission

#### 1.5. Required Field Validation - Partial Form Submission

**File:** `tests/registration/required-field-validation-partial.spec.ts`

**Steps:**
  1. Navigate to https://demo.automationtesting.in/Register.html
  2. Enter 'John' in First Name field
  3. Enter 'Doe' in Last Name field
  4. Leave Email field empty
  5. Enter '9876543210' in Phone field
  6. Select 'Male' for Gender
  7. Select a country from Country dropdown
  8. Click the Submit button
  9. Verify validation error appears for Email field
  10. Verify form does not submit
  11. Enter 'john@example.com' in Email field
  12. Click the Submit button
  13. Verify form submission continues or succeeds (if other validations pass)

**Expected Results:**
  - Form accepts valid data in some fields while others are incomplete
  - Email field validation error is triggered when left empty
  - Form submission is blocked with message indicating Email is required
  - Form submission succeeds when Email is filled with valid data
  - Each required field is validated independently
  - Form doesn't proceed until all required fields are properly filled

#### 1.6. Gender Field Required Validation

**File:** `tests/registration/gender-required-validation.spec.ts`

**Steps:**
  1. Navigate to https://demo.automationtesting.in/Register.html
  2. Fill in all fields except Gender:
  3.   - First Name: 'Alex'
  4.   - Last Name: 'Johnson'
  5.   - Email: 'alex.johnson@example.com'
  6.   - Phone: '9876543210'
  7.   - Country: Select any country
  8. Verify Gender radio buttons are visible (Male and FeMale options)
  9. Click Submit button without selecting Gender
  10. Verify validation error indicating Gender must be selected
  11. Select 'Male' for Gender
  12. Click Submit button
  13. Verify form submission proceeds (if other validations pass)

**Expected Results:**
  - Gender field is marked as required with asterisk (*)
  - Gender field contains two radio button options: Male and FeMale
  - Form does not submit when Gender is not selected
  - Validation error message is displayed for missing Gender selection
  - Form allows submission once Gender is selected
  - Only one Gender option can be selected at a time
