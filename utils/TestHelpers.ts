import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export class TestHelpers {
  static async loginAsAbdullah(page: Page): Promise<void> {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('abdullah.khan@carbonteq.com', 'Nokia@12345');
    await loginPage.verifyUrlChanged('https://dev-app.firstclasshealthcare.com/apps');
  }

  static async loginAsDefaultUser(page: Page): Promise<void> {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('abdullah.khan@carbonteq.com', 'Nokia@12345');
    await loginPage.verifyUrlChanged('https://dev-app.firstclasshealthcare.com/apps');
  }

  static generateTimestamp(): string {
    return Date.now().toString();
  }

  static generateUniqueEmail(prefix: string = 'testuser'): string {
    const timestamp = Date.now();
    return `${prefix}${timestamp}@firstclasshealthcare.com`;
  }

  static generateUniqueName(prefix: string): string {
    const timestamp = Date.now();
    return `${prefix} ${timestamp}`;
  }

  static async waitForStability(page: Page, timeout: number = 2000): Promise<void> {
    await page.waitForTimeout(timeout);
  }
}