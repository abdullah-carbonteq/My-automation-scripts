import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Page Functionality', () => {
  test('should verify all login page functionality in sequence', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Navigate to login page
    await loginPage.goto();

    // Test Case 1: Verify that the email and password fields are visible
    await loginPage.verifyFieldsVisible();

    // Test Case 2: Click login button without entering credentials and verify validations
    await loginPage.clickLoginButton();
    await loginPage.verifyValidationMessages();

    // Test Case 3: Enter simple text as email and verify Enter Email validation doesn't disappear
    await loginPage.enterEmail('simpletext');
    await loginPage.verifyEmailValidationVisible();

    // Test Case 4: Enter valid email format and verify Enter Email validation disappears
    await loginPage.enterEmail('abc@def.com');
    await loginPage.verifyEmailValidationNotVisible();

    // Test Case 5: Enter password and login, verify toast message appears
    await loginPage.enterPassword('testpassword');
    await loginPage.clickLoginButton();
    await loginPage.verifyToastMessage();

    // Test Case 6: Enter correct credentials and verify successful login
    await loginPage.login('abdullah.khan@carbonteq.com', 'Nokia@12345');
    
    // Verify URL changes to apps page after successful login
    await loginPage.verifyUrlChanged('https://dev-app.firstclasshealthcare.com/apps');
  });
});