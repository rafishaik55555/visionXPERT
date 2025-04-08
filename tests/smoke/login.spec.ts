import { test, expect } from '@test-setup/BaseTest';

test('User should be able to log in successfully', async ({ page, loginPage }) => {
  await loginPage.navigate();
  await loginPage.login();
  await expect(page).toHaveURL(/dashboard/);
});

test('User should see an error message for invalid login', async ({ loginPage }) => {
  await loginPage.navigate();
  await loginPage.userName_field.fill('invalidUser');
  await loginPage.signIn_button.click();
  await loginPage.userName_field.fill('invalidUser');
  await loginPage.password_field.fill('invalidPass');
  await loginPage.signIn_button.click();
  // Verify error message
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).toContain('Invalid username or password.');
});

test('User should see an error message for invalid login', async ({ loginPage }) => {
  await loginPage.navigate();
  await loginPage.userName_field.fill('invalidUser');
  await loginPage.signIn_button.click();
  await loginPage.userName_field.fill('invalidUser');
  await loginPage.password_field.fill('invalidPass');
  await loginPage.signIn_button.click();
  // Verify error message
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).toContain('Invalid username or password.');
});
