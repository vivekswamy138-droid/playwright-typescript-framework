import {test as baseTest} from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { DashboardPage } from '../Pages/DashboardPage';


type PomFixturesType ={
    loginPage: LoginPage;
dashboardPage: DashboardPage;
//loginpage - Camel casing 
//PomFixturesType - Pascal casing 
}
export const test = baseTest.extend<PomFixturesType>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => { 
await use(new DashboardPage(page)); 
  }
});

/*import { test as baseTest } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";

type PomFixturesType = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
};

export const test = baseTest.extend<PomFixturesType>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
});

 /*inside this we are going to create object of this class (LoginPage) and then we are going to pass 
         that object to the use 
         */

        //const loginPageObj = new LoginPage(page);
        //await use(loginPageObj);

        /* instead we can also write it in single line
         const loginPageObj = new LoginPage(page);
        await use(loginPageObj);

        
       */