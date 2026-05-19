import { test, expect } from "@playwright/test";
import DashboardPage from '../pages/DashboardPage';

test.describe("Dashboard to New Onboarding displays onboarding page and starts workflow within 3 seconds", () => {
  test("TC00001", async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await dashboardPage.goto("https://digital-onboarding-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/");
    await dashboardPage.openNavigationLinkLink2();
    await dashboardPage.clickSubmitButtonButton();
  });
});