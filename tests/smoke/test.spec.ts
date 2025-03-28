import { test } from 'test-setup/base-test';

test('1srt User should be able to log in successfully', async ({ loginPage, patientApiHelper }) => {
  await patientApiHelper.generateUser();
  await loginPage.navigate();
  await loginPage.login();
});

test('2nd User should be able to log in successfully', async ({ loginPage, patientApiHelper }) => {
  await patientApiHelper.generateUser();
  await loginPage.navigate();
  await loginPage.login();
});
