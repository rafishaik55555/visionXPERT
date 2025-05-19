import { test, expect } from '@test-setup/BaseTest';

test.describe('Logout > Verify if user can logout successfuly', { tag: '@smoke' }, () => {
  test('[T44881]', async ({
    loginPage,
    leftPanelPage,
    page
  }) => {
    await loginPage.navigate();
    // await loginPage.login();
    // await leftPanelPage.click_logout_button();
    // const signInButton = await loginPage.extract_text_in_signIn_button();
    // expect(signInButton).toEqual('Sign in');
    // await page.context().clearCookies(); // Clear cookies
    // await page.reload({ waitUntil: 'networkidle' });
    // const browserTitle = await page.title();
    // expect(browserTitle).toBe('Welcome back');
  });
});
