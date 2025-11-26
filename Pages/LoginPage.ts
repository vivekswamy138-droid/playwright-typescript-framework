import { Locator, Page } from "@playwright/test";

export class LoginPage {

  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginbutton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.getByRole('textbox', { name: 'Username' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.loginbutton = page.getByRole('button', { name: 'Login' });
  }

  // Open URL
  async gotoOrangeHRM() {
    await this.page.goto(process.env.BASE_URL!);
  }

  // Login function
  async LoginOragneHRM(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginbutton.click();
  }
}




