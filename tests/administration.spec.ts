import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AdministrationPage } from '../pages/AdministrationPage';
import { FacilitiesPage } from '../pages/FacilitiesPage';
import { ChecklistPage } from '../pages/ChecklistPage';

test.describe('Administration User Management', () => {
  test('should create role and manage user creation with validations in sequence', async ({ page }) => {
    // Set timeout to 90 seconds for this complex test
    test.setTimeout(180000);
    const loginPage = new LoginPage(page);
    const administrationPage = new AdministrationPage(page);
    const facilitiesPage = new FacilitiesPage(page);
    const checklistPage = new ChecklistPage(page);
    
    // Store the facility name for later use
    let createdFacilityName: string;

    // First, login to the application
    await loginPage.goto();
    await loginPage.login('abdullah.khan@carbonteq.com', 'Nokia@12345');
    await loginPage.verifyUrlChanged('https://dev-app.firstclasshealthcare.com/apps');

    // STEP 1: CREATE A NEW FACILITY
    console.log('Step 1: Creating a new facility...');
    await facilitiesPage.clickFacilitiesMenuItem();
    await facilitiesPage.clickAddFacility();
    
    // Generate unique facility name and store it
    createdFacilityName = facilitiesPage.generateUniqueFacilityName();
    await facilitiesPage.enterFacilityName(createdFacilityName);
    await facilitiesPage.enterAddress('123 Test Administration Street, Test City');
    await facilitiesPage.enterPopulation('200');
    await facilitiesPage.selectLaunchDate('Today');
    await facilitiesPage.clickSave();
    await facilitiesPage.waitForSave();
    
    console.log(`Created facility: ${createdFacilityName}`);

    // Navigate to Administration
    await administrationPage.clickAdministrationMenuItem();

    // ROLE CREATION PREREQUISITES
    // Step 1: Click on the roles sub tab
    await administrationPage.clickRolesSubTab();

    // Step 2: Click on add role
    await administrationPage.clickAddRole();

    // Step 3: Click save before entering any value
    await administrationPage.clickSave();

    // Step 4: Verify role validations
    await administrationPage.verifyRoleValidationMessages();

    // Step 5: Enter role name as "aaaaa role"
    await administrationPage.enterRoleName('aaaaa role');

    // Step 6: Verify that the permissions dropdown has three values 'Edit, View, Hide'
    await administrationPage.verifyPermissionDropdownOptions();

    // Step 7: Select edit
    await administrationPage.selectPermission('Hide');

    // Step 8: Click save
    await administrationPage.clickSave();
    
    // Wait for the role to be created and close any open modal
    await page.waitForTimeout(1000);
    await administrationPage.closeModal();

    // Step 9: Find the 'User Management' sub tab and click on it
    await administrationPage.clickUserManagementSubTab();
    
    // Wait for the page to load
    await page.waitForTimeout(1000);

    // USER MANAGEMENT TESTS (existing functionality)
    // Step 10: Add a user with the custom role
    await administrationPage.clickAddUser();

    // Test required field validations
    await administrationPage.clickSave();
    await administrationPage.verifyAllValidationMessages();

    // Fill all fields except email
    await administrationPage.enterFirstName('abdullah');
    await administrationPage.enterLastName('khan');
    // Use the existing working role selection pattern instead of custom role
    await administrationPage.selectRole('aaaaa role');
    // Select facility
    await administrationPage.selectFacility('Abdullah Facility');

    // Test non-firstclasshealthcare email validation
    await administrationPage.enterEmail('abdullahkhan.ob1999@gmail.com');
    await administrationPage.clickSave();
    await administrationPage.verifyFirstClassEmailValidation();

    // Test existing user email validation
    await administrationPage.enterEmail('abdullah.khan@carbonteq.com');
    await administrationPage.clickSave();
    await administrationPage.verifyUserExistsValidation();

    // Create user with unique email
    const uniqueEmail = administrationPage.generateUniqueEmail();
    await administrationPage.enterEmail(uniqueEmail);
    await administrationPage.clickSave();

    // Search and delete the created user
    await administrationPage.searchUser('ab');
    await administrationPage.clickKebabMenuForUser();
    await administrationPage.deleteUser();
    await administrationPage.verifyDeleteToastMessage();

     await administrationPage.clickPermissionsSubTab();

    // Click Change Permission
    await administrationPage.clickChangePermission();

    // Click save before entering anything to verify validations
    await administrationPage.clickSave();
    await administrationPage.verifyPermissionValidationMessages();

    // Select feature "Amend (Facility Playbook)"
    await administrationPage.selectFeature('Amend (Facility Playbook)');

    // Select role "aaaaa role"
    await administrationPage.selectRoleInPermissions('aaaaa role');

    // Select action "Edit"
    await administrationPage.selectAction('Edit');

    // Save the permission change
    await administrationPage.clickSave();

    // Wait for the change to be applied
    await page.waitForTimeout(1000);

    // Verify the permission has changed from Hide to Edit for the feature and role
    await administrationPage.verifyPermissionChanged('Amend (Facility Playbook)', 'aaaaa role', 'Edit');

    // await administrationPage.featureDropdown.click();

    // Close any open modals before proceeding
    // await administrationPage.closeModal();
    await page.waitForTimeout(1000);

    // Go back to roles sub tab to delete the created role
    await administrationPage.clickRolesSubTab();

    // Find and delete the aaaaa role
    await administrationPage.clickRoleKebabMenu('aaaaa');
    await administrationPage.deleteRole();
    await administrationPage.verifyRoleDeleteToastMessage();
    
    // STEP 2: ASSIGN CREATED FACILITY TO USER
    console.log('Step 2: Assigning created facility to user...');
    
    // Go to User Management sub tab
    await administrationPage.clickUserManagementSubTab();
    await page.waitForTimeout(2000);
    
    // Search for abdullah.khan@carbonteq.com
    await administrationPage.searchUser('abdullah.khan@carbonteq.com');
    
    // Edit the user
    await administrationPage.editUserByEmail('abdullah.khan@carbonteq.com');
    
    // Add the created facility to the user
    await administrationPage.addFacilityToUser(createdFacilityName);
    
    // Save the user edits
    await administrationPage.saveUserEdits();
    
    console.log(`Assigned facility '${createdFacilityName}' to user abdullah.khan@carbonteq.com`);
    
    // STEP 3: VERIFY CHECKLIST FUNCTIONALITY WITH NEW FACILITY
    console.log('Step 3: Testing checklist functionality with assigned facility...');
    
    // Navigate to Checklists
    await checklistPage.clickChecklistMenuItem();
    await checklistPage.verifyPageLoaded();
    
    // Select the created facility from header dropdown
    await checklistPage.selectFacilityInHeader(createdFacilityName);
    await checklistPage.verifyFacilitySelected(createdFacilityName);
    
    // Run all checklist tests with the new facility
    console.log('Phase 1: Verifying all checklist elements are present...');
    await checklistPage.verifyAllTabsPresent();

    console.log('Phase 2: Testing Bridge Therapy configurations...');
    await checklistPage.configureBridgeTherapy('7');
    await checklistPage.configureBridgeTherapy('30');
    await checklistPage.configureBridgeTherapy('7'); // Reset to default

    console.log('Phase 3: Testing scope functionality...');
    await checklistPage.selectFacilityScope();
    await checklistPage.verifyFacilityScopeSelected();
    await checklistPage.selectGlobalScope();
    await checklistPage.verifyGlobalScopeSelected();
    await checklistPage.selectFacilityScope(); // Reset to facility scope

    console.log('Phase 4: Testing warning icons and tooltips...');
    const expectedTooltipText = "Please enter the required information in order to launch all app features for this facility";
    
    // Test warning icons and tooltips for all tabs
    await checklistPage.hoverOverExternalFacilityIdWarningIcon();
    await checklistPage.verifyTooltipText(expectedTooltipText);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(1000);
    
    await checklistPage.hoverOverSafeIssueReportWarningIcon();
    await checklistPage.verifyTooltipText(expectedTooltipText);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(1000);
    
    await checklistPage.hoverOverHipaaIncidentWarningIcon();
    await checklistPage.verifyTooltipText(expectedTooltipText);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(1000);
    
    await checklistPage.hoverOverDosimetryBadgeWarningIcon();
    await checklistPage.verifyTooltipText(expectedTooltipText);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(1000);

    console.log('Phase 5: Testing form interactions...');
    await checklistPage.testAllFormInteractions();
    
    console.log(`Successfully completed all tests with facility '${createdFacilityName}'!`);
  });

});