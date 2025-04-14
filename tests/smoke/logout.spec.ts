import { test, expect } from '@test-setup/BaseTest';

test.describe('GEM-T44881', { tag: '@smoke' }, () => {
  test('Logout > Verify if user can logout successfuly', async ({
    loginPage,
    leftPanelPage }) => {
    await loginPage.navigate();
    await loginPage.login();
    await leftPanelPage.click_settings_button();
    // Verify error message
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid username or password.');
  });
});