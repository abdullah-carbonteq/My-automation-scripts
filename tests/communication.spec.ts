import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CommunicationPage } from '../pages/CommunicationPage';

test.describe('Communication Management', () => {


  test('should perform detailed communication workflow with individual steps', async ({ page }) => {
    // Set test timeout
    test.setTimeout(120000);
    
    const loginPage = new LoginPage(page);
    const communicationPage = new CommunicationPage(page);

    // Login
    await loginPage.goto();
    await loginPage.login('abdullah.khan@carbonteq.com', 'Nokia@12345');
    await loginPage.verifyUrlChanged('https://dev-app.firstclasshealthcare.com/apps');

    // Navigate to Communication
    await communicationPage.clickCommunicationMenuItem();
    await communicationPage.waitForPageLoad();

    // Following the exact codegen flow step by step
    console.log('Step 1: Adding new contact...');
    await communicationPage.clickAddContact();
    
    console.log('Step 2: Entering contact name...');
    await communicationPage.enterContactName('khan');
    
    console.log('Step 3: Selecting contact type...');
    await communicationPage.selectContactType();
    
    console.log('Step 4: Selecting category...');
    await communicationPage.selectCategory('SAFE Awareness');
    
    console.log('Step 5: Selecting facility...');
    await communicationPage.selectFacility('Abdullah Facility');
    
    console.log('Step 6: Saving contact...');
    await communicationPage.clickSave();
    
    console.log('Step 7: Editing contact...');
    await communicationPage.clickContactKebabMenu('Khan, Abdullah');
    await communicationPage.clickEdit();
    
    console.log('Step 8: Updating categories...');
    await communicationPage.updateCategories();
    await communicationPage.clickSave();
    
    console.log('Step 9: Deleting contact...');
    await communicationPage.clickContactKebabMenu('Khan, Abdullah');
    await communicationPage.clickDelete();
    await communicationPage.confirmDelete();

    console.log('Successfully completed detailed communication workflow!');





    console.log('Step 1: Navigating to External Contacts tab...');
    await communicationPage.clickExternalContactsTab();
    
    console.log('Step 2: Adding new external contact...');
    await communicationPage.clickAddContact();
    
    console.log('Step 3: Entering contact details...');
    await communicationPage.enterFirstName('abdullah');
    await communicationPage.enterLastName('khan');
    await communicationPage.enterEmail('abdullah.khan@carbonteq.com');
    
    console.log('Step 4: Selecting category...');
    await communicationPage.selectExternalContactCategory('SAFE Awareness');
    
    console.log('Step 5: Selecting facility...');
    await communicationPage.selectExternalContactFacility('Abdullah Facility');
    
    console.log('Step 6: Saving external contact...');
    await communicationPage.clickSave();
    
    console.log('Step 7: Editing external contact...');
    await communicationPage.clickContactKebabMenu('Khan, Abdullah');
    await communicationPage.clickEdit();
    
    console.log('Step 8: Updating categories...');
    await communicationPage.updateExternalContactCategories();
    
    console.log('Step 9: Updating facility...');
    await communicationPage.updateExternalContactFacility('Abdullah Facility 322');
    
    console.log('Step 10: Saving changes...');
    await communicationPage.clickSave();
    
    console.log('Step 11: Deleting external contact...');
    await communicationPage.clickContactKebabMenu('Khan, Abdullah');
    await communicationPage.clickDelete();
    await communicationPage.confirmDelete();

    console.log('Successfully completed external contacts workflow!');





     // Navigate to Reports sub tab
    console.log('Step 1: Navigating to Reports sub tab...');
    await communicationPage.clickReportsTab();
    await communicationPage.waitForPageLoad();

    // Verify Reports sub tab elements are visible
    console.log('Step 2: Verifying Reports elements visibility...');
    await communicationPage.verifyReportsElementsVisible();

    console.log('Successfully verified all Reports elements visibility!');
  });


});