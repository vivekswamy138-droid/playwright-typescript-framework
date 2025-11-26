import { expect, Locator, Page } from "@playwright/test";

export class DashboardPage{
    readonly page:Page;
    readonly dashboardHeader:Locator;
    readonly quicklaunchSection:Locator;
    readonly timeatworkSection:Locator;
    readonly buzzwidgetSection:Locator;

    constructor (page:Page){
        this.page = page;
        this.dashboardHeader = page.locator("h6:has-text('Dashboard')");
        this.quicklaunchSection = page.locator('div').filter({ hasText: /^Quick Launch$/ }).first();
        this.timeatworkSection = page.locator("span", {hasText:"Time at Work"});
        this.buzzwidgetSection = page.locator('div').filter({ hasText: /^Buzz Latest Posts$/ }).first();
    }

    async verifyDashboardLoaded(){
        await expect(this.dashboardHeader).toBeVisible({ timeout: 300000 });
    }

    async clickQuickLaunchItem(name: string) {
  await this.page.getByRole("button", { name }).click();
}

   
}

