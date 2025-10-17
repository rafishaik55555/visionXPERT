import { test, expect } from 'src/hooks/BaseTest';

test.describe('Logout > Verify if user can logout successfuly', { tag: '@smoke' }, () => {
  test('[T44881]', async ({
    loginPage,
    page
  }) => {
    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();
    });

    await test.step('Logout from application', async () => {
      // const signInButton = await loginPage.extract_text_in_signIn_button();
      await loginPage.click_logoutButton();
      await page.context().clearCookies(); // Clear cookies
      await page.reload({ waitUntil: 'networkidle' });
      const browserTitle = await page.title();
      expect(browserTitle).toBe('Welcome back');
      // expect(signInButton).toEqual('Sign in');
    });
  });
});
