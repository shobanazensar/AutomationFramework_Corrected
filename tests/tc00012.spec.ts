import { test, expect } from "@playwright/test";
import path from "path";
import DashboardPage from "../pages/DashboardPage";

test.describe("PNG upload updates extracted fields when processing completes within two minutes", () => {
  test("TC00012", async ({ page }) => {
    test.setTimeout(180000); // 3 min to allow 1 min processing + upload + navigation

    const dashboardPage = new DashboardPage(page);
    const documentPath = path.resolve(__dirname, "../test-data/ID Sample.png");

    // Step 1: Land on Dashboard page
    await dashboardPage.goto();
    await dashboardPage.expectHeadingVisible();

    // Step 2: Click New Onboarding menu link
    await dashboardPage.openNavigationLinkLink2();
    await expect(page.getByRole('heading', { name: 'New Onboarding' })).toBeVisible();

    // Step 3: Click Start Onboarding on the New Onboarding screen
    await dashboardPage.clickStartOnboardingButton();

    // Step 4: On the KYC upload screen, upload test document
    await dashboardPage.uploadKycDocument(documentPath);

    // Wait 1 minute for processing, then verify extracted fields are populated
    await page.waitForTimeout(60000);
    await dashboardPage.expectExtractedFieldsVisible();
  });
});