import { test, expect } from '@test-setup/BaseTest';
import { APPCONFIG } from 'config/env';

test.describe('UserMngmnt > Create/Logon with New User', { tag: '@smoke' }, () => {
  test('[T46760]', async (
    {
      loginPage,
      userManagementSearchPage,
      createNewUserAndStaffPage,
      settingsPage,
      leftPanelPage,
      randomDataGenerator
    }) => {

    const firstname = await randomDataGenerator.generateRandomFirstName();
    const lastname = await randomDataGenerator.generateRandomLastNameWithUUID();

    await loginPage.navigate();
    await loginPage.login();
    await leftPanelPage.click_settings_button();
    await settingsPage.click_userManagement_tab();
    await userManagementSearchPage.click_newUser_button();
    await createNewUserAndStaffPage.input_logInEmail_textBox(lastname+'@team506446.testinator.com');
    await createNewUserAndStaffPage.input_firstName_textBox(firstname);
    await createNewUserAndStaffPage.input_lastName_textBox(lastname);
    await createNewUserAndStaffPage.input_emailContact_textBox(lastname+'@team506446.testinator.com');
    await createNewUserAndStaffPage.click_organization_checkBox(APPCONFIG.Pp1.VisionX.App.Users.OrgManager.Organization);
    await createNewUserAndStaffPage.select_org_role_checkBox("Organization Manager");
    await createNewUserAndStaffPage.click_save_button();
  });
});
