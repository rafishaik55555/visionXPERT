import { test, expect } from 'src/hooks/BaseTest';
import { APPCONFIG } from 'environments/env-pp1';

test.describe('Login > Validate user is unable to login with invalid credentials', { tag: '@smoke' }, () => {
  test('[T44891]', async ({ loginPage }) => {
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

test.describe('Login > Verify user can successfully log into VisionX', { tag: '@smoke' }, () => {
  test('[T44890]', async (
    {
      loginPage,
      headerPage,
      page
    }) => {
    await loginPage.navigate();
    await loginPage.login();
    const userFullName = await headerPage.get_userIconUsername_label_text();
    expect(userFullName).toContain(APPCONFIG.Pp1.VisionX.App.Users.OrgManager.FirstName);
    await expect(page).toHaveURL(/dashboard/);
  });
});
