import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly loginButton: Locator;
  readonly emailValidationMessage: Locator;
  readonly passwordValidationMessage: Locator;
  readonly toastMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailField = page.getByTestId('email');
    this.passwordField = page.getByTestId('password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.emailValidationMessage = page.locator('text="Enter Email"');
    this.passwordValidationMessage = page.locator('text="Enter Password"');
    this.toastMessage = page.locator('text="Sorry about that! We are experiencing technical difficulties, please refresh the page and try again."');
  }

  async goto() {
    await this.page.goto('/devLogin');
  }

  async verifyFieldsVisible() {
    await expect(this.emailField).toBeVisible();
    await expect(this.passwordField).toBeVisible();
  }

  async clickLoginButton() {
    await this.loginButton.click();
  }

  async verifyValidationMessages() {
    await expect(this.emailValidationMessage).toBeVisible();
    await expect(this.passwordValidationMessage).toBeVisible();
  }

  async enterEmail(email: string) {
    await this.emailField.fill(email);
  }

  async enterPassword(password: string) {
    await this.passwordField.fill(password);
  }

  async verifyEmailValidationVisible() {
    await expect(this.emailValidationMessage).toBeVisible();
  }

  async verifyEmailValidationNotVisible() {
    await expect(this.emailValidationMessage).not.toBeVisible();
  }

  async verifyToastMessage() {
    await expect(this.toastMessage).toBeVisible();
  }

  async login(email: string, password: string) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async verifyUrlChanged(expectedUrl: string) {
    // Wait for navigation to complete with increased timeout
    await this.page.waitForURL(/.*\/(apps|login).*/, { timeout: 30000 });
    const currentUrl = this.page.url();
    if (currentUrl.includes('/apps') || currentUrl === expectedUrl) {
      await expect(this.page).toHaveURL(new RegExp('.*/apps.*'));
    } else {
      await expect(this.page).toHaveURL(expectedUrl);
    }
  }
}