import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ChecklistPage } from '../pages/ChecklistPage';

test.describe('Checklist Management', () => {

  test('should verify all checklist functionality: elements, configurations, warning icons, tooltips, and forms', async ({ page }) => {
    // Set test timeout for comprehensive testing
    test.setTimeout(180000);
    
    const loginPage = new LoginPage(page);
    const checklistPage = new ChecklistPage(page);

    // Step 1: Login
    await loginPage.goto();
    await loginPage.login('abdullah.khan@carbonteq.com', 'Nokia@12345');
    await loginPage.verifyUrlChanged('https://dev-app.firstclasshealthcare.com/apps');

    // Step 2: Navigate to Checklists
    await checklistPage.clickChecklistMenuItem();
    await checklistPage.verifyPageLoaded();

    // Step 3: Verify all tabs are present
    console.log('Phase 1: Verifying all checklist elements are present...');
    await checklistPage.verifyAllTabsPresent();

    // Step 4: Test Bridge Therapy configuration with both options
    console.log('Phase 2: Testing Bridge Therapy configurations...');
    await checklistPage.configureBridgeTherapy('7');
    await checklistPage.configureBridgeTherapy('30');
    
    // Reset to default (7 days)
    await checklistPage.configureBridgeTherapy('7');

    // Step 5: Test scope functionality
    console.log('Phase 3: Testing scope functionality...');
    await checklistPage.selectFacilityScope();
    await checklistPage.verifyFacilityScopeSelected();
    
    await checklistPage.selectGlobalScope();
    await checklistPage.verifyGlobalScopeSelected();
    
    // Reset to facility scope
    await checklistPage.selectFacilityScope();

    // Step 6: Test warning icons and tooltips
    console.log('Phase 4: Testing warning icons and tooltips...');
    const expectedTooltipText = "Please enter the required information in order to launch all app features for this facility";
    
    // Test External Facility ID tab - hover icon and verify tooltip
    console.log('Testing External Facility ID warning icon and tooltip...');
    await checklistPage.hoverOverExternalFacilityIdWarningIcon();
    await checklistPage.verifyTooltipText(expectedTooltipText);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(1000);
    
    // Test SAFE & Issue Report Investigation tab - hover icon and verify tooltip
    console.log('Testing SAFE & Issue Report Investigation warning icon and tooltip...');
    await checklistPage.hoverOverSafeIssueReportWarningIcon();
    await checklistPage.verifyTooltipText(expectedTooltipText);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(1000);
    
    // Test HIPAA Incident Report Investigation tab - hover icon and verify tooltip
    console.log('Testing HIPAA Incident Report Investigation warning icon and tooltip...');
    await checklistPage.hoverOverHipaaIncidentWarningIcon();
    await checklistPage.verifyTooltipText(expectedTooltipText);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(1000);
    
    // Test Dosimetry Badge Cycle tab - hover icon and verify tooltip
    console.log('Testing Dosimetry Badge Cycle warning icon and tooltip...');
    await checklistPage.hoverOverDosimetryBadgeWarningIcon();
    await checklistPage.verifyTooltipText(expectedTooltipText);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(1000);

    // Step 7: Test form interactions
    console.log('Phase 5: Testing form interactions...');
    await checklistPage.testAllFormInteractions();
    
    console.log('Successfully completed all checklist functionality tests!');
  });

  test('should fill and save all checklist forms with detailed interactions', async ({ page }) => {
    // Set test timeout for comprehensive testing
    test.setTimeout(180000);
    
    const loginPage = new LoginPage(page);
    const checklistPage = new ChecklistPage(page);

    // Step 1: Login
    await loginPage.goto();
    await loginPage.login('abdullah.khan@carbonteq.com', 'Nokia@12345');
    await loginPage.verifyUrlChanged('https://dev-app.firstclasshealthcare.com/apps');

    // Step 2: Navigate to Checklists
    console.log('Navigating to Checklists...');
    await page.getByText('Checklists').click();
    await checklistPage.verifyPageLoaded();

    // Step 3: Fill External Facility ID form
    console.log('Step 1: Filling External Facility ID form...');
    await page.getByText('External Facility ID').click();
    await page.locator('#externalFacilityId').click();
    await page.locator('#externalFacilityId').fill('test id');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForTimeout(2000);

    // Step 4: Fill SAFE & Issue Report Investigation form
    console.log('Step 2: Filling SAFE & Issue Report Investigation form...');
    await page.getByText('SAFE & Issue Report Investigation').click();
    await page.waitForTimeout(2000);
    
    // Fill MEDICATION dropdown
    await page.locator('#MEDICATION').click();
    await page.locator('.ant-select-item-option-content').first().click();
    
    // Fill MENTAL_HEALTH dropdown
    await page.locator('#MENTAL_HEALTH').click();
    await page.locator('div:nth-child(12) > .ant-select-dropdown > div > .rc-virtual-list > .rc-virtual-list-holder > div > .rc-virtual-list-holder-inner > .ant-select-item.ant-select-item-option.ant-select-item-option-active > .ant-select-item-option-content').click();
    
    // Fill EMPLOYEE_SAFETY dropdown
    await page.locator('#EMPLOYEE_SAFETY').click();
    await page.locator('.ant-select-dropdown.css-1smcg7.ant-select-dropdown-placement-topLeft > div > .rc-virtual-list > .rc-virtual-list-holder > div > .rc-virtual-list-holder-inner > .ant-select-item.ant-select-item-option.ant-select-item-option-active > .ant-select-item-option-content').click();
    
    // Fill ENVIRONMENTAL dropdown
    await page.locator('#ENVIRONMENTAL').click();
    await page.locator('div:nth-child(14) > .ant-select-dropdown > div > .rc-virtual-list > .rc-virtual-list-holder > div > .rc-virtual-list-holder-inner > .ant-select-item.ant-select-item-option.ant-select-item-option-active > .ant-select-item-option-content').click();
    
    // Fill EQUIPMENT_MALFUNCTION dropdown
    await page.locator('#EQUIPMENT_MALFUNCTION').click();
    await page.locator('div:nth-child(15) > .ant-select-dropdown > div > .rc-virtual-list > .rc-virtual-list-holder > div > .rc-virtual-list-holder-inner > div > .ant-select-item-option-content').first().click();
    
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForTimeout(2000);

    // Step 5: Fill HIPAA Incident Report form
    console.log('Step 3: Filling HIPAA Incident Report form...');
    await page.getByText('HIPAA Incident Report').click();
    await page.waitForTimeout(2000);
    
    await page.locator('form span').nth(1).click();
    await page.locator('.ant-select-item.ant-select-item-option.ant-select-item-option-active > .ant-select-item-option-content').click();
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForTimeout(2000);

    // Step 6: Fill Dosimetry Badge Cycle form
    console.log('Step 4: Filling Dosimetry Badge Cycle form...');
    await page.getByText('Dosimetry Badge Cycle').click();
    await page.waitForTimeout(2000);
    
    await page.getByRole('button', { name: 'Increase Value' }).click();
    await page.getByRole('button', { name: 'Decrease Value' }).click();
    await page.getByRole('button', { name: 'Decrease Value' }).click();
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForTimeout(2000);

    console.log('Successfully completed all checklist form interactions!');
  });

});