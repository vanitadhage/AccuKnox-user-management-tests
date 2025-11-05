const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { AdminPage } = require('../pages/admin.page');

test('Add a new user', async ({ page }) => {
  const login = new LoginPage(page);
  const admin = new AdminPage(page);

  console.log('Opening login page...');
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { waitUntil: 'networkidle' });

  // Wait for username field to appear
  await expect(page.locator('input[name="username"]')).toBeVisible({ timeout: 30000 });

  console.log('Logging in...');
  await login.login('Admin', 'admin123');

  // Wait for dashboard URL
  await page.waitForURL('**/dashboard', { timeout: 30000 });
  console.log('Login successful!');

  // Navigate to Admin page
  await admin.navigateToAdmin();
  console.log('Navigated to Admin module.');

  // Add user
  await admin.addUser('Linda Anderson', 'test_user_js', 'Test@1234');
  console.log('User added.');

  // Verify user
  await admin.searchUser('test_user_js');
  await expect(page.locator('text=test_user_js')).toBeVisible();
  console.log('User verified.');
});

