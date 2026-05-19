import { test, expect } from "@playwright/test";
import DashboardPage from '../pages/DashboardPage';

test.describe("Start Onboarding click launches the workflow from the New Onboarding page", () => {
  test("TC00002", async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.goto("https://digital-onboarding-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/");
    await dashboardPage.openNavigationLinkLink2();
    await dashboardPage.clickSubmitButtonButton();
  });
});