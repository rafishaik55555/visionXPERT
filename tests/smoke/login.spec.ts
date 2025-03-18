import { LoginPage } from '../../pages/login/LoginPage';
import { test, expect } from '@playwright/test';

test('User should be able to log in successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.keycloakLogin();
  await loginPage.login();

  await expect(page).toHaveURL(/dashboard/);
});

test('User should see an error message for invalid login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.keycloakLogin('invalid_user');
  await loginPage.login('invalid_user', 'wrong_password');

  // Verify error message
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).toContain('Invalid username or password');
});
