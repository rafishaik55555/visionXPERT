import { test, expect } from 'src/hooks/BaseTest';
// import { APPCONFIG } from 'environments/env-pp1'; // Remove this line
// ***This Test needs refactor***
test.describe('Verify Home/My Dashboard Page loads as expected', { tag: '@smoke' }, () => {
  test.skip('[T42616]', async (
    {
      loginPage,
      dashBoardPage
    }) => {
    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();
    });

    // await test.step('Verify Home/My Dashboard Page loads as expected', async () => {
    //   const elements = APPCONFIG.Pp1.VisionX.App.Module.Dashboard.widgets;
    //   const widgetNames = Object.values(elements);
    //   for (const widgetName of widgetNames) {
    //     const widgetElem = await dashBoardPage.widgetElement(widgetName);
    //     await expect(widgetElem).toBeVisible();
    //   }
    // });
  });
});
