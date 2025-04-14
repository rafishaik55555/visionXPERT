import { test, expect } from '@test-setup/BaseTest';

test.describe('GEM-T44891', { tag: '@smoke' }, () => {
  test('Login > Validate user is unable to login with invalid credentials', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.fill_up_userName_textBox('invalidUser');
    await loginPage.click_signIn_button();
    await loginPage.fill_up_userName_textBox('invalidUser');
    await loginPage.fill_up_Password_textBox('invalidPass');
    await loginPage.click_signIn_button();
    // Verify error message
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid username or password.');
  });
});

test.describe('GEM-T44890', { tag: '@smoke' }, () => {
  test('Login > Verify user can successfully log into VisionX', async (
    {
      loginPage,
      headerPage,
      page
    }) => {
      await loginPage.navigate();
      await loginPage.login();
      const userFullName = await headerPage.get_userIconUsername_label();
      expect(userFullName).toContain('GeminiSITUser1'); //temporary hardcoded user firstname
      await expect(page).toHaveURL(/dashboard/);
  });
});