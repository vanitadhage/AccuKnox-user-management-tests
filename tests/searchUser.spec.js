const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { AdminPage } = require('../pages/admin.page');

test('Search existing user', async ({ page }) => {
  const login = new LoginPage(page);
  const admin = new AdminPage(page);

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await login.login('Admin', 'admin123');
  await admin.navigateToAdmin();
  await admin.searchUser('test_user_js');
  await expect(page.locator('text=test_user_js')).toBeVisible();
});
