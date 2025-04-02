import { test } from '@test-setup/BaseTest';

test('1st User should be able to log in successfully', async ({ loginPage, patientApiHelper }) => {
  await loginPage.navigate();
  await loginPage.login();
  const patient1 = await patientApiHelper.generateUser();
  console.log('User 1:', patient1);
});

test('2nd User should be able to log in successfully', async ({ loginPage, patientApiHelper }) => {
  await loginPage.navigate();
  await loginPage.login();
  const patient2 =  await patientApiHelper.generateUser();
  console.log('User 2:', patient2);
});
