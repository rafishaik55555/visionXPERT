import { test, expect } from 'src/hooks/BaseTest';
import { APPCONFIG } from 'environments/env';

test.describe('Verify Home/My Dashboard Page loads as expected', { tag: '@smoke' }, () => {
  test('[T42616]', async (
    {
      loginPage,
      dashBoardPage
    }) => {
    await loginPage.navigate();
    await loginPage.login();

    const elements = APPCONFIG.Pp1.VisionX.App.Module.Dashboard.widgets;
    const widgetNames = Object.values(elements);
    for (const widgetName of widgetNames) {
      const widgetElem = await dashBoardPage.widgetElement(widgetName);
      await expect(widgetElem).toBeVisible();
    }
  });
});
