import axios, { AxiosInstance } from 'axios';

export class DashboardService {
  private readonly apiClient: AxiosInstance;
  private readonly baseUrl: string;
  private readonly username: string;
  private readonly password: string;

  constructor(baseUrl: string, username: string, password: string) {
    this.baseUrl = baseUrl;
    this.username = username;
    this.password = password;
    const authToken = Buffer.from(`${this.username}:${this.password}`).toString('base64');
    this.apiClient = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'Authorization': `Basic ${authToken}`,
        'Content-Type': 'application/json'
      }
    });
  }

  async getDashboardId(dashboardName: string): Promise<string> {
    const response = await this.apiClient.get(`/rest/api/3/dashboard/search`);
    const dashboardId = response.data.values.find((dashboard: any) => dashboard.name === dashboardName)?.id;
    if (response.status < 200) {
      throw new Error(`Failed to fetch dashboard ID. Status: ${response.status}`);
    } else {
      return dashboardId;
    }
  }

  async getDashboardLink(dashboardId: string): Promise<string> {
    const response = await this.apiClient.get(`/rest/api/3/dashboard/${dashboardId}`);
    const dashboardLink = await response.data.view;
    if (response.status < 200) {
      throw new Error(`Failed to fetch dashboard link. Status: ${response.status}`);
    } else {
      return dashboardLink;
    }
  }

  async getGadgetId(dashboardId: string, gadgetTitle: string): Promise<number> {
    const response = await this.apiClient.get(`/rest/api/3/dashboard/${dashboardId}/gadget`);
    const gadgetId = await response.data.gadgets.find((gadget: any) => gadget.title === gadgetTitle)?.id;
    if (response.status < 200) {
      throw new Error(`Failed to fetch gadget ID. Status: ${response.status}`);
    } else {
      return gadgetId;
    }
  }
}
