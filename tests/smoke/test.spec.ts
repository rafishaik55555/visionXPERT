import { test } from '@test-setup/BaseTest';

test('1st User should be able to log in successfully', async ({ loginPage, patientApiHelper }) => {
  await loginPage.navigate();
  await loginPage.login();
  await patientApiHelper.generateUser();
});

test('2nd User should be able to log in successfully', async ({ loginPage, patientApiHelper }) => {
  await loginPage.navigate();
  await loginPage.login();
  await patientApiHelper.generateUser();
});
