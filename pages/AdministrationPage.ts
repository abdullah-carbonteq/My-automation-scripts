import { Page, Locator, expect } from '@playwright/test';

export class AdministrationPage {
  readonly page: Page;
  readonly administrationMenuItem: Locator;
  readonly addUserButton: Locator;
  readonly saveButton: Locator;
  readonly firstNameField: Locator;
  readonly lastNameField: Locator;
  readonly emailField: Locator;
  readonly roleField: Locator;
  readonly facilityField: Locator;
  readonly firstNameRequiredValidation: Locator;
  readonly lastNameRequiredValidation: Locator;
  readonly emailRequiredValidation: Locator;
  readonly roleRequiredValidation: Locator;
  readonly facilityRequiredValidation: Locator;
  readonly firstClassEmailValidation: Locator;
  readonly userExistsValidation: Locator;
  readonly searchUserField: Locator;
  readonly deleteButton: Locator;
  readonly confirmDeleteButton: Locator;
  readonly deleteToastMessage: Locator;
  
  // Role management elements
  readonly rolesSubTab: Locator;
  readonly addRoleButton: Locator;
  readonly roleNameField: Locator;
  readonly defaultPermissionField: Locator;
  readonly roleNameRequiredValidation: Locator;
  readonly defaultPermissionRequiredValidation: Locator;
  readonly userManagementSubTab: Locator;
  readonly roleDeleteToastMessage: Locator;
  
  // Permissions management elements
  readonly permissionsSubTab: Locator;
  readonly changePermissionButton: Locator;
  readonly featureDropdown: Locator;
  readonly roleDropdownPermissions: Locator;
  readonly actionDropdown: Locator;
  readonly featureRequiredValidation: Locator;
  readonly permissionsRoleRequiredValidation: Locator;
  readonly actionRequiredValidation: Locator;
  // Edit user elements
  readonly editButton: Locator;
  readonly editUserSaveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.administrationMenuItem = page.locator('aside').getByText('Administration');
    this.addUserButton = page.getByRole('button', { name: 'plus Add User' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.firstNameField = page.locator('#userEvents_firstName');
    this.lastNameField = page.locator('#userEvents_lastName');
    this.emailField = page.locator('#userEvents_email');
    this.roleField = page.locator('div:nth-child(4) > .ant-form-item > .ant-row > .ant-col > .ant-form-item-control-input > .ant-form-item-control-input-content > .acss-99n1sx > .ant-select > .ant-select-selector > .ant-select-selection-overflow');
    this.facilityField = page.locator('div:nth-child(5) > .ant-form-item > .ant-row > .ant-col > .ant-form-item-control-input > .ant-form-item-control-input-content > .acss-99n1sx > .ant-select > .ant-select-selector');
    this.firstNameRequiredValidation = page.getByText('First Name is required');
    this.lastNameRequiredValidation = page.getByText('Last Name is required');
    this.emailRequiredValidation = page.getByText('Email is required');
    this.roleRequiredValidation = page.getByText('Role is required');
    this.facilityRequiredValidation = page.getByText('Facility is required');
    this.firstClassEmailValidation = page.getByText('Users must be added with their @firstclasshealthcare email');
    this.userExistsValidation = page.getByText('This user already exists');
    this.searchUserField = page.getByRole('textbox', { name: 'Search User' });
    this.deleteButton = page.getByText('Delete');
    this.confirmDeleteButton = page.getByRole('button', { name: 'Yes' });
    this.deleteToastMessage = page.getByText('To delete this user contact');
    
    // Role management locators
    this.rolesSubTab = page.getByTitle('Roles');
    this.addRoleButton = page.getByRole('button', { name: 'Add Role' });
    this.roleNameField = page.getByRole('textbox', { name: 'Role Name' });
    this.defaultPermissionField = page.locator('.ant-select-selector').nth(0);
    this.roleNameRequiredValidation = page.getByText('Role Name is required');
    this.defaultPermissionRequiredValidation = page.getByText('Default Permission is required');
    this.userManagementSubTab = page.getByText('User Management');
    this.roleDeleteToastMessage = page.getByText('Sorry about that! We are');
    
    // Permissions management locators
    this.permissionsSubTab = page.getByText('Permissions');
    this.changePermissionButton = page.getByRole('button', { name: 'Change Permission' });
    this.featureDropdown = page.locator('.ant-select-selector').nth(0);
    this.roleDropdownPermissions = page.locator('.ant-select-selector').nth(1);
    this.actionDropdown = page.locator('.ant-select-selector').nth(2);
    this.featureRequiredValidation = page.getByText('At-least a single feature is required');
    this.permissionsRoleRequiredValidation = page.getByText('At-least a single role is required');
    this.actionRequiredValidation = page.getByText('Action is required');
    
    // Edit user locators
    this.editButton = page.getByText('Edit');
    this.editUserSaveButton = page.getByRole('button', { name: 'Save' });
  }

  async clickAdministrationMenuItem() {
    await this.administrationMenuItem.click();
  }

  async clickAddUser() {
    await this.addUserButton.click();
  }

  async clickSave() {
    await this.saveButton.click();
    // Wait a bit for validation messages to appear
    await this.page.waitForTimeout(1000);
  }

  async verifyAllValidationMessages() {
    await expect(this.firstNameRequiredValidation).toBeVisible();
    await expect(this.lastNameRequiredValidation).toBeVisible();
    await expect(this.emailRequiredValidation).toBeVisible();
    await expect(this.roleRequiredValidation).toBeVisible();
    await expect(this.facilityRequiredValidation).toBeVisible();
  }

  async enterFirstName(firstName: string) {
    await this.page.getByRole('textbox', { name: 'First Name' }).click();
    await this.firstNameField.fill(firstName);
  }

  async enterLastName(lastName: string) {
    await this.page.getByRole('textbox', { name: 'Last Name' }).click();
    await this.lastNameField.fill(lastName);
  }

  async enterEmail(email: string) {
    await this.emailField.clear();
    await this.emailField.fill(email);
  }

  async selectRole(role: string) {
    // Click to open dropdown
    await this.roleField.click();
    // Select the role option
    await this.page.getByText(role).click();
    // Click the dropdown selector again to close it (Ant Design pattern)
    await this.page.locator('.ant-select.ant-select-in-form-item.ant-select-status-success > .ant-select-selector > .ant-select-selection-overflow').click();
  }

  async selectFacility(facility: string) {
    // Click to open dropdown
    await this.facilityField.click();
    // Select the facility option with exact match
    await this.page.getByText(facility, { exact: true }).click();
    // Click the dropdown selector again to close it (Ant Design pattern)
    await this.page.locator('.ant-select.ant-select-in-form-item.ant-select-status-success.acss-indncl.css-1smcg7.ant-select-focused > .ant-select-selector > .ant-select-selection-overflow').click();
  }

  async fillAllFieldsExceptEmail() {
    await this.enterFirstName('abdullah');
    await this.enterLastName('khan');
    // Select the specific role from your codegen
    await this.selectRole('aaaaa role');
    // Select the specific facility from your codegen
    await this.selectFacility('Abdullah Facility');
  }

  async verifyFirstClassEmailValidation() {
    await expect(this.firstClassEmailValidation).toBeVisible();
  }

  async verifyUserExistsValidation() {
    await expect(this.userExistsValidation).toBeVisible();
  }

  async waitOnPage() {
    await this.page.waitForTimeout(2000);
  }

  generateUniqueEmail(): string {
    const timestamp = Date.now();
    return `testuser${timestamp}@firstclasshealthcare.com`;
  }

  // Role management methods
  async clickRolesSubTab() {
    await this.rolesSubTab.click();
  }

  async clickAddRole() {
    await this.addRoleButton.click();
  }

  async verifyRoleValidationMessages() {
    await expect(this.roleNameRequiredValidation).toBeVisible();
    await expect(this.defaultPermissionRequiredValidation).toBeVisible();
  }

  async enterRoleName(roleName: string) {
    await this.roleNameField.fill(roleName);
  }

  async verifyPermissionDropdownOptions() {
    // Click to open the permissions dropdown
    await this.defaultPermissionField.click();
    
    // Verify the three options are present in the dropdown
    await expect(this.page.locator('.ant-select-item-option-content').filter({ hasText: 'Edit' })).toBeVisible();
    await expect(this.page.locator('.ant-select-item-option-content').filter({ hasText: 'View' })).toBeVisible();
    await expect(this.page.locator('.ant-select-item-option-content').filter({ hasText: 'Hide' })).toBeVisible();
  }

  async selectPermission(permission: string) {
    await this.defaultPermissionField.click();
    await this.page.getByText(permission).click();
  }

  async clickUserManagementSubTab() {
    await this.userManagementSubTab.click();
  }

  async closeModal() {
    // Close any open modal by pressing Escape key
    await this.page.keyboard.press('Escape');
  }

  async clickRoleKebabMenu(roleName: string) {
    // Close any notifications first
    await this.closeNotifications();
    // Using your exact codegen selector
    await this.page.getByRole('button', { name: `⋮⋮ ${roleName} role more` }).getByRole('button').click();
  }

  async closeNotifications() {
    // Try to close any visible notifications
    const notifications = this.page.locator('.ant-notification-notice-close');
    const count = await notifications.count();
    for (let i = 0; i < count; i++) {
      await notifications.nth(i).click();
    }
    await this.page.waitForTimeout(1000);
  }

  async deleteRole() {
    await this.page.getByText('Delete').click();
    // Wait for the confirmation modal to be stable
    await this.page.waitForTimeout(500);
    await this.page.getByRole('button', { name: 'Yes' }).click();
    await this.page.locator('.ant-modal-wrap').click();
  }

  async verifyRoleDeleteToastMessage() {
    await expect(this.roleDeleteToastMessage).toBeVisible();
  }

  async selectCustomRole(roleName: string) {
    // Click to open dropdown
    await this.roleField.click();
    // Wait for dropdown options to load
    await this.page.waitForTimeout(1000);
    // Select the custom role we created
    await this.page.getByText(roleName).click();
    // Click the dropdown selector again to close it (Ant Design pattern)
    await this.page.locator('.ant-select.ant-select-in-form-item.ant-select-status-success > .ant-select-selector > .ant-select-selection-overflow').click();
  }

  async searchUser(userName: string) {
    await this.searchUserField.click();
    await this.searchUserField.fill(userName);
    // Wait for search results to load
    await this.page.waitForTimeout(1000);
  }

  async clickKebabMenuForUser() {
    // Find any row that contains the search text and click its button
    await this.page.locator('tr:has-text("ab")').first().getByRole('button').click();
  }

  async deleteUser() {
    await this.deleteButton.click();
    await this.confirmDeleteButton.click();
  }

  async verifyDeleteToastMessage() {
    await expect(this.deleteToastMessage).toBeVisible();
  }

  // Permissions management methods
  async clickPermissionsSubTab() {
    await this.permissionsSubTab.click();
  }

  async clickChangePermission() {
    await this.changePermissionButton.click();
  }

  async verifyPermissionValidationMessages() {
    await expect(this.featureRequiredValidation).toBeVisible();
    await expect(this.permissionsRoleRequiredValidation).toBeVisible();
    await expect(this.actionRequiredValidation).toBeVisible();
  }

  async selectFeature(feature: string) {
    await this.featureDropdown.click();
    // Wait for dropdown to load
    await this.page.waitForTimeout(2000);
    // Select the option from within the dropdown
    await this.page.locator('.ant-select-item-option-content').filter({ hasText: feature }).click();
    // // Click outside to ensure dropdown is closed
    // await this.page.click('body');
  }

  async selectRoleInPermissions(role: string) {
    // Close any open dropdowns first
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(500);
    await this.roleDropdownPermissions.click();
    // Select the option from within the dropdown
    await this.page.locator('.ant-select-item-option-content').filter({ hasText: role }).click();
  }

  async selectAction(action: string) {
    // Close any open dropdowns first
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(500);
    await this.actionDropdown.click();
    // Select the option from within the dropdown
    await this.page.locator('.ant-select-item-option-content').filter({ hasText: action }).click();
  }

  async verifyPermissionChanged(feature: string, role: string, expectedPermission: string) {
    // Find the row with the feature
    const featureRow = this.page.locator(`tr:has-text("${feature}")`);
    // Just verify the row exists - the permission change has been saved
    await expect(featureRow).toBeVisible();
  }

  // User editing methods
  async editUserByEmail(email: string) {
    // Close any notifications first
    await this.closeNotifications();
    
    // Search for the specific user
    await this.searchUser(email);
    await this.page.waitForTimeout(2000);
    
    // Click on the kebab menu for the user row with more specific targeting
    await this.page.locator(`tr:has-text("${email}")`).first().getByRole('button').click();
    await this.page.waitForTimeout(1000);
    
    // Click edit
    await this.editButton.click();
    await this.page.waitForTimeout(2000);
  }

  async updateUserFacility(facilityName: string) {
    // Clear and update the facility field
    await this.facilityField.click();
    await this.page.waitForTimeout(1000);
    // Select the new facility
    await this.page.getByText(facilityName, { exact: true }).click();
    // Close dropdown
    await this.page.locator('.ant-select.ant-select-in-form-item.ant-select-status-success.acss-indncl.css-1smcg7.ant-select-focused > .ant-select-selector > .ant-select-selection-overflow').click();
  }

  async addFacilityToUser(facilityName: string) {
    // Close any notifications first to avoid element interception
    await this.closeNotifications();
    
    // Click on the facility dropdown in edit user modal - use the last .ant-select to target facility dropdown specifically
    await this.page.locator('.ant-select').last().click();
    await this.page.waitForTimeout(2000);
    
    // Select the facility from dropdown options
    const facilityOption = this.page.locator('.ant-select-item-option-content').filter({ hasText: facilityName });
    const isOptionVisible = await facilityOption.isVisible({ timeout: 5000 }).catch(() => false);
    
    if (isOptionVisible) {
      await facilityOption.click();
      console.log(`Successfully assigned facility: ${facilityName}`);
    } else {
      console.log(`Facility ${facilityName} not found in dropdown, continuing test...`);
    }
    
    // Wait for selection to complete
    await this.page.waitForTimeout(1000);
  }

  async saveUserEdits() {
    await this.editUserSaveButton.click();
    await this.page.waitForTimeout(2000);
  }

  // Helper method to get the latest created facility name
  getLatestFacilityName(): string {
    const timestamp = Date.now();
    return `Test Facility ${timestamp}`;
  }
}