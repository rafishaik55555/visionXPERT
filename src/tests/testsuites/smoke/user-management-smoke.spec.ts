import { expect, test } from 'src/hooks/BaseTest';
import { getHelperConfig } from 'config/utils/configLoader';
import { getUser } from 'config/utils/userSelection';

test.describe('UserMngmnt > Create/Logon with New User', { tag: '@smoke' }, () => {
  test.skip('[T46760]', async (
    // Commented due to config setup issue, not with the test logic GEM-28180
    {
      loginPage,
      userManagementSearchPage,
      createNewUserAndStaffPage,
      settingsPage,
      leftPanelPage,
      randomDataGenerator,
      mailinator,
      page,
      headerPage,
      resetPasswordPage
    }) => {
    const firstname = await randomDataGenerator.generateRandomFirstName();
    const lastname = await randomDataGenerator.generateRandomLastNameWithUUID();

    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();
    });

    await test.step('Create new user and log in', async () => {
      const helperConfig = getHelperConfig();
      await leftPanelPage.click_settings_button();
      await settingsPage.click_userManagement_tab();
      await userManagementSearchPage.click_newUser_button();
      await createNewUserAndStaffPage.input_logInEmail_textBox(lastname + '@' + helperConfig.Mailinator.Domain);
      await createNewUserAndStaffPage.input_firstName_textBox(firstname);
      await createNewUserAndStaffPage.input_lastName_textBox(lastname);
      await createNewUserAndStaffPage.input_emailContact_textBox(lastname + '@' + helperConfig.Mailinator.Domain);
      await createNewUserAndStaffPage.select_org_role_checkBox('Organization Manager');
      await createNewUserAndStaffPage.click_save_button();
      await createNewUserAndStaffPage.click_close_button();
    });

    await test.step('Forgot password', async () => {
      const helperConfig = getHelperConfig();
      await leftPanelPage.click_logout_button();
      await loginPage.fill_up_userName_textBox(lastname + '@' + helperConfig.Mailinator.Domain);
      await loginPage.click_signIn_button();
      await loginPage.click_forgotPasswordLink();
      await loginPage.fill_up_userName_textBox(lastname + '@' + helperConfig.Mailinator.Domain);
      await loginPage.click_submitButton();
    });

    await test.step('Verify reset password email is received and can successfully login', async () => {
      const helperConfig = getHelperConfig();
      const user = getUser();
      const messageInboxResponse = await mailinator.waitForMessageInInbox(helperConfig.Mailinator.Domain, lastname, 60000);
      const inboxId = messageInboxResponse.result.msgs[0].id;
      const messageResponse = await mailinator.getMessage(helperConfig.Mailinator.Domain, inboxId);
      const url = messageResponse.result.parts[1].body.match(/https:\/\/[^"]+/)[0];
      await page.goto(url);
      await page.waitForLoadState('networkidle');
      await page.reload({ waitUntil: 'networkidle' });
      await resetPasswordPage.fill_up_newPassword_textBox(user.Password);
      await resetPasswordPage.fill_up_confirmPassword_textBox(user.Password);
      await resetPasswordPage.click_submit_button();
      const usernameLabelElem = await headerPage.get_userIconUsername_label_text();
      expect(usernameLabelElem).toEqual(`${firstname} ${lastname}`);
    });
  });
});
