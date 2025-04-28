import { DashBoardController } from './controllers/DashBoardController';
import { chromium } from 'playwright';

export class DashBoardClient {
  private readonly jiraUrl: string;
  private readonly username: string;
  private readonly password: string;
  private readonly dashboardName: string;
  private readonly gagetTitle: string;
  private readonly dashBoardController: DashBoardController;

  constructor(jiraUrl: string, username: string, password: string, dashboardName: string, gagetTitle: string) {
    this.jiraUrl = jiraUrl;
    this.username = username;
    this.password = password;
    this.dashboardName = dashboardName;
    this.gagetTitle = gagetTitle;
    this.dashBoardController = new DashBoardController(this.jiraUrl, this.username, this.password);
    //will open dasboard type here in the future
  }

  async captureGadgetImage(): Promise<void> {
    const dashboardId = await this.dashBoardController.retrieveGadgetLink(this.dashboardName);
    const gadgetId = await this.dashBoardController.retrieveGadget(this.dashboardName, this.gagetTitle);
    const dashboardUrl = `${this.jiraUrl}/jira/dashboards/${dashboardId}?maximized=${gadgetId}`;
    console.log(`Navigating to dashboard URL: ${dashboardUrl}`);
  }
}
