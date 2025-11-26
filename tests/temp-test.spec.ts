import { test } from "../fixtures/pom-fixtures";
import { expect } from "@playwright/test";


test("Login test", async ({ page, loginPage }) => {
  await loginPage.gotoOrangeHRM();
  await loginPage.LoginOragneHRM(process.env.USER_NAME!, process.env.PASSWORD!);
  await expect(page.getByRole('heading', {name:'Dashboard'})).toBeVisible();
  console.log("USERNAME:", process.env.USER_NAME);
console.log("PASSWORD:", process.env.PASSWORD);
})

test("Dashboard test", async ({ page, loginPage, dashboardPage }) => {
  await loginPage.gotoOrangeHRM();
  await loginPage.LoginOragneHRM(process.env.USER_NAME!, process.env.PASSWORD!);
  await dashboardPage.verifyDashboardLoaded();
  await dashboardPage.clickQuickLaunchItem("Assign Leave");
 
});

  //await expect(await dashboardPage.isWidgetVisible("Buzz")).toBe(true);

