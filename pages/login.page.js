exports.LoginPage = class LoginPage {
  constructor(page) {
    this.page = page;
    // Selectors for login page elements
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
  }

  async login(username, password) {
    console.log("🔐 Logging into OrangeHRM...");
    await this.page.waitForLoadState('domcontentloaded');

    // Fill username
    await this.username.waitFor({ state: 'visible', timeout: 15000 });
    await this.username.fill(username);

    // Fill password
    await this.password.waitFor({ state: 'visible', timeout: 15000 });
    await this.password.fill(password);

    // Click login
    await this.loginButton.waitFor({ state: 'visible', timeout: 15000 });
    await this.loginButton.click();

    // Wait until Dashboard is loaded
   await this.page.waitForURL('**/dashboard/**', { timeout: 30000 });

    console.log("✅ Login successful!");
  }
};
