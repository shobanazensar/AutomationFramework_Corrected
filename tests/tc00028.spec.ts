import { test, expect } from "@playwright/test";
import path from "path";
import DashboardPage from "../pages/DashboardPage";

test.describe("Accepting terms and entering nominee details advances from onboarding declarations step", () => {
  test("TC00028", async ({ page }) => {
    test.setTimeout(300000); // 5 min to allow upload processing + multi-step chat flow

    const dashboardPage = new DashboardPage(page);
    const documentPath = path.resolve(__dirname, "../test-data/ID Sample.png");

    // Step 1: Open the application URL
    await page.goto("https://digital-onboarding-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/onboard?journey=retail");

    // Step 2: Click New Onboarding menu link
    await dashboardPage.openNavigationLinkLink2();
    await expect(page.getByRole('heading', { name: 'New Onboarding' })).toBeVisible();

    // Step 3: Click Start Onboarding button
    await dashboardPage.clickStartOnboardingButton();

    // Step 4: Click "Driver's License, Passport, or State ID" option
    await dashboardPage.clickIdTypeOption();

    // Step 5: Upload ID file and wait for Extracted status
    await dashboardPage.uploadKycDocument(documentPath);
    await expect(page.getByText('fields extracted', { exact: false })).toBeVisible({ timeout: 120000 });

    // Step 6: Click Submit & Continue to KYC
    await dashboardPage.clickSubmitContinueToKyc();

    // Step 7: Click "I want to open a personal checking account."
    await dashboardPage.clickChatOption("I want to open a personal checking account");

    // Step 8: Click "I understand the process, please proceed."
    await dashboardPage.clickChatOption("I understand the process, please proceed");

    // Step 9: Click employment/income option
    await dashboardPage.clickChatOption("I am salaried at Goldman Sachs as Software Engineer, annual income $120,000");

    // Step 10: Click SSN / citizenship option
    await dashboardPage.clickChatOption("My SSN is 000-00-0000, I am a US citizen");

    // Step 11: Click terms, privacy policy and nominee option
    await dashboardPage.clickChatOption("I accept terms and privacy policy, nominee is Sarah Jackson");

    // Verify final state — declarations step reached
    await expect(page.getByText('Sarah Jackson', { exact: false })).toBeVisible({ timeout: 15000 });
  });
});