import { test } from 'test-setup/base-test';

test('User should be able to log in successfully', async ({ loginPage }) => {
  await loginPage.navigate();
  await loginPage.login();
});

// test('User should see an error message for invalid login', async ({ loginPage }) => {
//   await loginPage.navigate();
//   await loginPage.login('invalid_user', 'wrong_password');

//   // Verify error message
//   const errorMessage = await loginPage.getErrorMessage();
//   expect(errorMessage).toContain('Invalid username or password');
// });

test('2nd User should be able to log in successfully', async ({ loginPage }) => {
  await loginPage.navigate();
  await loginPage.login();
});
