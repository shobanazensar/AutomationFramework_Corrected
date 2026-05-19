import { Page, Locator, expect } from '@playwright/test';

export default class DashboardPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(): Promise<void> {
    await this.page.goto('https://digital-onboarding-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/');
  }

  get formFieldInput(): Locator {
    return this.page.getByPlaceholder('Search applications…');
  }

  async enterFormField(value: string): Promise<void> {
    await this.formFieldInput.fill(value);
  }

  get submitButtonButton(): Locator {
    return this.page.getByRole('button', { name: '3' });
  }

  async clickSubmitButtonButton(): Promise<void> {
    await this.submitButtonButton.click();
  }

  get submitButtonButton2(): Locator {
    return this.page.locator('button').nth(1);
  }

  async clickSubmitButtonButton2Button(): Promise<void> {
    await this.submitButtonButton2.click();
  }

  get submitButtonButton3(): Locator {
    return this.page.getByRole('button', { name: 'New Retail' });
  }

  async clickSubmitButtonButton3Button(): Promise<void> {
    await this.submitButtonButton3.click();
  }

  get submitButtonButton4(): Locator {
    return this.page.getByRole('button', { name: 'Review Queue' });
  }

  async clickSubmitButtonButton4Button(): Promise<void> {
    await this.submitButtonButton4.click();
  }

  get submitButtonButton5(): Locator {
    return this.page.getByRole('button', { name: 'Batch Upload' });
  }

  async clickSubmitButtonButton5Button(): Promise<void> {
    await this.submitButtonButton5.click();
  }

  get submitButtonButton6(): Locator {
    return this.page.getByRole('button', { name: 'View all' });
  }

  async clickSubmitButtonButton6Button(): Promise<void> {
    await this.submitButtonButton6.click();
  }

  get navigationLinkLink(): Locator {
    return this.page.getByRole('link', { name: 'Dashboard' });
  }

  async openNavigationLink(): Promise<void> {
    await this.navigationLinkLink.click();
  }

  get navigationLinkLink2(): Locator {
    return this.page.getByRole('link', { name: 'New Onboarding' });
  }

  async openNavigationLinkLink2(): Promise<void> {
    await this.navigationLinkLink2.click();
  }

  get navigationLinkLink3(): Locator {
    return this.page.locator('a').nth(2);
  }

  async openNavigationLinkLink3(): Promise<void> {
    await this.navigationLinkLink3.click();
  }

  get navigationLinkLink4(): Locator {
    return this.page.getByRole('link', { name: 'Batch Upload' });
  }

  async openNavigationLinkLink4(): Promise<void> {
    await this.navigationLinkLink4.click();
  }

  get navigationLinkLink5(): Locator {
    return this.page.getByRole('link', { name: 'Applications' });
  }

  async openNavigationLinkLink5(): Promise<void> {
    await this.navigationLinkLink5.click();
  }

  get navigationLinkLink6(): Locator {
    return this.page.getByRole('link', { name: 'Audit Trail' });
  }

  async openNavigationLinkLink6(): Promise<void> {
    await this.navigationLinkLink6.click();
  }

  get navigationLinkLink7(): Locator {
    return this.page.getByRole('link', { name: 'Agents' });
  }

  async openNavigationLinkLink7(): Promise<void> {
    await this.navigationLinkLink7.click();
  }

  get navigationLinkLink8(): Locator {
    return this.page.locator('a').nth(7);
  }

  async openNavigationLinkLink8(): Promise<void> {
    await this.navigationLinkLink8.click();
  }

  get navigationLinkLink9(): Locator {
    return this.page.getByRole('link', { name: 'Activity' });
  }

  async openNavigationLinkLink9(): Promise<void> {
    await this.navigationLinkLink9.click();
  }

  get navigationLinkLink10(): Locator {
    return this.page.getByRole('link', { name: 'Settings' });
  }

  async openNavigationLinkLink10(): Promise<void> {
    await this.navigationLinkLink10.click();
  }

  get startOnboardingButton(): Locator {
    return this.page.getByRole('button', { name: 'Start Onboarding' });
  }

  async clickStartOnboardingButton(): Promise<void> {
    await this.startOnboardingButton.click();
  }

  async clickIdTypeOption(): Promise<void> {
    await this.page.getByRole('button', { name: "Driver's License, Passport, or State ID" }).click();
  }

  async clickSubmitContinueToKyc(): Promise<void> {
    await this.page.getByRole('button', { name: 'Submit & Continue to KYC' }).click();
  }

  async clickChatOption(text: string): Promise<void> {
    await this.page.getByText(text, { exact: false }).click();
  }

  async uploadKycDocument(filePath: string): Promise<void> {
    const fileInput = this.page.locator('input[type="file"]');
    await fileInput.waitFor({ state: 'attached' });
    await fileInput.setInputFiles(filePath);
  }

  get extractedFieldsSection(): Locator {
    return this.page.getByText('fields extracted', { exact: false });
  }

  async expectExtractedFieldsVisible(): Promise<void> {
    await expect(this.extractedFieldsSection).toBeVisible({ timeout: 120000 });
  }

  get headingHeading(): Locator {
    return this.page.getByText('Dashboard').nth(0);
  }

  async expectHeadingVisible(): Promise<void> {
    await expect(this.headingHeading).toBeVisible();
  }

  get headingHeading2(): Locator {
    return this.page.getByText('ZenLabs AgentFoundry');
  }

  async expectHeadingHeading2Visible(): Promise<void> {
    await expect(this.headingHeading2).toBeVisible();
  }
}