import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ChecklistPage } from '../pages/ChecklistPage';

test.describe('Warning Icons Test', () => {
  test('should hover over warning icons and verify tooltip text', async ({ page }) => {
    test.setTimeout(120000);
    
    const loginPage = new LoginPage(page);
    const checklistPage = new ChecklistPage(page);

    // Login
    await loginPage.goto();
    await loginPage.login('abdullah.khan@carbonteq.com', 'Nokia@12345');
    await loginPage.verifyUrlChanged('https://dev-app.firstclasshealthcare.com/apps');

    // Navigate to Checklists
    await checklistPage.clickChecklistMenuItem();
    await checklistPage.verifyPageLoaded();

    // Test External Facility ID warning icon
    console.log('Testing External Facility ID warning icon...');
    await checklistPage.hoverOverExternalFacilityIdWarningIcon();
    await checklistPage.verifyTooltipText('Please enter the required information in order to launch all app features for this facility');
    
    // Move mouse away to hide tooltip
    await page.mouse.move(0, 0);
    await page.waitForTimeout(1000);
    
    console.log('External Facility ID warning icon test passed!');
  });

  test('should fill External Facility ID form', async ({ page }) => {
    test.setTimeout(120000);
    
    const loginPage = new LoginPage(page);
    const checklistPage = new ChecklistPage(page);

    // Login
    await loginPage.goto();
    await loginPage.login('abdullah.khan@carbonteq.com', 'Nokia@12345');
    await loginPage.verifyUrlChanged('https://dev-app.firstclasshealthcare.com/apps');

    // Navigate to Checklists
    await checklistPage.clickChecklistMenuItem();
    await checklistPage.verifyPageLoaded();

    // Test External Facility ID form filling
    console.log('Testing External Facility ID form filling...');
    await checklistPage.clickAndFillExternalFacilityIdTab('TEST-FACILITY-001');
    
    console.log('External Facility ID form filling test passed!');
  });
});