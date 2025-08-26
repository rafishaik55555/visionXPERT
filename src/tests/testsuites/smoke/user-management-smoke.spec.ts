import { expect, test } from 'src/hooks/BaseTest';
// import { APPCONFIG, HELPERCONFIG } from 'environments/env-pp1';

test.describe('UserMngmnt > Create/Logon with New User', { tag: '@smoke' }, () => {
  test('[T46760]', async (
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
      await leftPanelPage.click_settings_button();
      await settingsPage.click_userManagement_tab();
      await userManagementSearchPage.click_newUser_button();
      await createNewUserAndStaffPage.input_logInEmail_textBox(lastname + '@' + HELPERCONFIG.Mailinator.Domain);
      await createNewUserAndStaffPage.input_firstName_textBox(firstname);
      await createNewUserAndStaffPage.input_lastName_textBox(lastname);
      await createNewUserAndStaffPage.input_emailContact_textBox(lastname + '@' + HELPERCONFIG.Mailinator.Domain);
      await createNewUserAndStaffPage.select_org_role_checkBox('Organization Manager');
      await createNewUserAndStaffPage.click_save_button();
      await createNewUserAndStaffPage.click_close_button();
    });

    await test.step('Forgot password', async () => {
      await leftPanelPage.click_logout_button();
      await loginPage.fill_up_userName_textBox(lastname + '@' + HELPERCONFIG.Mailinator.Domain);
      await loginPage.click_signIn_button();
      await loginPage.click_forgotPasswordLink();
      await loginPage.fill_up_userName_textBox(lastname + '@' + HELPERCONFIG.Mailinator.Domain);
      await loginPage.click_submitButton();
    });

    await test.step('Verify reset password email is received and can successfully login', async () => {
      const messageInboxResponse = await mailinator.waitForMessageInInbox(HELPERCONFIG.Mailinator.Domain, lastname, 60000);
      const inboxId = messageInboxResponse.result.msgs[0].id;
      const messageResponse = await mailinator.getMessage(HELPERCONFIG.Mailinator.Domain, inboxId);
      const url = messageResponse.result.parts[1].body.match(/https:\/\/[^"]+/)[0];
      await page.goto(url);
      await page.waitForLoadState('networkidle');
      await page.reload({ waitUntil: 'networkidle' });
      await resetPasswordPage.fill_up_newPassword_textBox(APPCONFIG.Pp1.VisionX.App.Users.OrgManager.Password);
      await resetPasswordPage.fill_up_confirmPassword_textBox(APPCONFIG.Pp1.VisionX.App.Users.OrgManager.Password);
      await resetPasswordPage.click_submit_button();
      const usernameLabelElem = await headerPage.get_userIconUsername_label_text();
      expect(usernameLabelElem).toEqual(`${firstname} ${lastname}`);
    });
  });
});
