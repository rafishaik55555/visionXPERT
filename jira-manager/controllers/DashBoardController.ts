import { DashboardService } from '../services/DashboardService';

export class DashBoardController {
  private dashboardService: DashboardService;

  constructor(jiraUrl: string, username: string, password: string) {
    this.dashboardService = new DashboardService(jiraUrl, username, password);
  }

  async retrieveGadgetLink(dashboardName: string): Promise<String> {
    const dashboardId = await this.dashboardService.getDashboardId(dashboardName);
    const dashboardLink = await this.dashboardService.getDashboardLink(dashboardId);
    const veiwId = dashboardLink.split('/').pop(); // Extract the last segment
    return veiwId || ''; // Return the last segment or an empty string if not found
  }

  async retrieveGadgetId(dashboardName: string, gadgetTitle: string): Promise<Number> {
    const dashboardId = await this.dashboardService.getDashboardId(dashboardName);
    const gadgetId = await this.dashboardService.getGadgetId(dashboardId, gadgetTitle);
    return gadgetId;
  }

}

