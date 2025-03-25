import { test } from 'test-setup/base-test';

test('1srt User should be able to log in successfully', async ({ loginPage,patientApiHelper }) => {
  const patinetId = await patientApiHelper.generateUser();
  console.log(patinetId);
  await loginPage.navigate();
  await loginPage.login();
});


test('2nd User should be able to log in successfully', async ({ loginPage,patientApiHelper}) => {
  const patinetId = await patientApiHelper.generateUser();
  console.log(patinetId);
  await loginPage.navigate();
  await loginPage.login();
});
