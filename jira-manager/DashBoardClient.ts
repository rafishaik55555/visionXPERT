import { DashBoardController } from './controllers/DashBoardController';
import { chromium } from 'playwright';

export class DashBoardClient {
  private readonly jiraUrl: string;
  private readonly username: string;
  private readonly password: string;
  private readonly dashboardName: string;
  private readonly gagetTitle: string;

  constructor(jiraUrl: string, username: string, password: string, dashboardName: string, gagetTitle: string) {
    this.jiraUrl = jiraUrl;
    this.username = username;
    this.password = password;
    this.dashboardName = dashboardName;
    this.gagetTitle = gagetTitle;
    //will open dasboard type here in the future
  }

  async captureGadgetImage(): Promise<void> {
    const dashBoardController = new DashBoardController(this.jiraUrl, this.username, this.password);
    const dashboardId = await dashBoardController.retrieveGadgetLink(this.dashboardName);
    const gadgetId = await dashBoardController.retrieveGadgetId(this.dashboardName, this.gagetTitle);
    const dashboardUrl = `${this.jiraUrl}/jira/dashboards/${dashboardId}?maximized=${gadgetId}`;
    // Use Playwright to navigate and take a screenshot
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
      await page.goto(dashboardUrl);
      await page.screenshot({ path: `dashboard_${dashboardId}_gadget_${gadgetId}.png`, fullPage: true });
      console.log(`Screenshot saved: dashboard_${dashboardId}_gadget_${gadgetId}.png`);
    } catch (error) {
      console.error('Error taking screenshot:', error);
    } finally {
      await browser.close();
    }
  }
}
