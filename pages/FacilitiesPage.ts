import { Page, Locator, expect } from '@playwright/test';

export class FacilitiesPage {
  readonly page: Page;
  readonly facilitiesMenuItem: Locator;
  readonly addFacilityButton: Locator;
  readonly saveButton: Locator;
  readonly facilityNameField: Locator;
  readonly addressField: Locator;
  readonly populationField: Locator;
  readonly launchDateField: Locator;
  readonly facilityRequiredValidation: Locator;
  readonly addressRequiredValidation: Locator;

  constructor(page: Page) {
    this.page = page;
    this.facilitiesMenuItem = page.getByText('Facilities');
    this.addFacilityButton = page.getByRole('button', { name: 'plus Add Facility' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.facilityNameField = page.getByRole('textbox', { name: 'Facility', exact: true });
    this.addressField = page.getByRole('textbox', { name: 'Address' });
    this.populationField = page.getByRole('spinbutton');
    this.launchDateField = page.getByRole('textbox', { name: 'Launch Date' });
    this.facilityRequiredValidation = page.getByText('Facility is required');
    this.addressRequiredValidation = page.getByText('Address is required');
  }

  async clickFacilitiesMenuItem() {
    await this.facilitiesMenuItem.click();
  }

  async clickAddFacility() {
    await this.addFacilityButton.click();
  }

  async clickSave() {
    await this.saveButton.click();
    // Wait a bit for validation messages to appear
    await this.page.waitForTimeout(1000);
  }

  async verifyValidationMessages() {
    await expect(this.facilityRequiredValidation).toBeVisible();
    await expect(this.addressRequiredValidation).toBeVisible();
  }

  async enterFacilityName(facilityName: string) {
    await this.facilityNameField.fill(facilityName);
  }

  async enterAddress(address: string) {
    await this.addressField.fill(address);
  }

  async enterPopulation(population: string) {
    await this.populationField.fill(population);
  }

  async selectLaunchDate(date: string) {
    // Click on the date field to open the date picker
    await this.launchDateField.click();
    // Select today's date directly using option
    await this.page.getByRole('option', { name: new RegExp('Choose.*day.*') }).first().click();
  }

  async waitForSave() {
    await this.page.waitForTimeout(5000);
  }

  generateUniqueFacilityName(): string {
    const timestamp = Date.now();
    return `Test Facility ${timestamp}`;
  }
}