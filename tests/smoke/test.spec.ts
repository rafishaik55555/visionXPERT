import { test } from '@test-setup/BaseTest';

test('1srt User should be able to log in successfully', async ({ loginPage, patientApiHelper }) => {
  const test = await patientApiHelper.generateUser();
  console.log(test);
  await loginPage.navigate();
  await loginPage.login();
});

test('2nd User should be able to log in successfully', async ({ loginPage, patientApiHelper }) => {
  const test = await patientApiHelper.generateUser();
  console.log(test);
  await loginPage.navigate();
  await loginPage.login();
});
