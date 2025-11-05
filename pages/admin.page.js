exports.AdminPage = class AdminPage {
  constructor(page) {
    this.page = page;

    // Locators for admin elements
    this.adminMenu = page.locator('a[href*="admin/viewAdminModule"]');
    this.addButton = page.locator('button:has-text("Add")');
    this.userRoleDropdown = page.locator('label:has-text("User Role") + div');
    this.employeeNameField = page.locator('input[placeholder="Type for hints..."]');
    this.statusDropdown = page.locator('label:has-text("Status") + div');
    this.usernameField = page.locator('input[autocomplete="off"]').nth(1);
    this.passwordField = page.locator('input[type="password"]').nth(0);
    this.confirmPasswordField = page.locator('input[type="password"]').nth(1);
    this.saveButton = page.locator('button:has-text("Save")');
    this.searchUsernameField = page.locator('div.oxd-input-group input');
    this.searchButton = page.locator('button:has-text("Search")');
  }

  async navigateToAdmin() {
    await this.adminMenu.waitFor({ state: 'visible', timeout: 15000 });
    await this.adminMenu.click();
    await this.page.waitForURL('**/admin/viewSystemUsers', { timeout: 15000 });
  }

  async addUser(empName, username, password) {
    await this.addButton.waitFor({ state: 'visible', timeout: 15000 });
    await this.addButton.click();

    await this.employeeNameField.fill(empName);
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.confirmPasswordField.fill(password);
    await this.saveButton.click();

    // Wait for page to reload or success message
    await this.page.waitForTimeout(3000);
  }

  async searchUser(username) {
    await this.searchUsernameField.waitFor({ state: 'visible', timeout: 15000 });
    await this.searchUsernameField.fill(username);
    await this.searchButton.click();
    await this.page.waitForTimeout(3000);
  }

  async deleteUser(username) {
    await this.searchUser(username);
    const checkbox = this.page.locator(`//div[text()='${username}']/ancestor::div[@role='row']//i[contains(@class,'checkbox')]`);
    await checkbox.click();
    const deleteBtn = this.page.locator('button:has-text("Delete Selected")');
    await deleteBtn.click();
    const confirmBtn = this.page.locator('button:has-text("Yes, Delete")');
    await confirmBtn.click();
    await this.page.waitForTimeout(2000);
  }
};
