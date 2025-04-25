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
        'Content-Type': 'application/json',
      },
    });
  }

  async getDashboardId(dashboardName: string): Promise<string> {
    try {
      const response = await this.apiClient.get(`/rest/api/3/dashboard/search`);
      const dasboardId = await response.data.values.find((dashboard: any) => dashboard.name === dashboardName)?.id;
      return dasboardId;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('Error fetching dashboard:', error.response?.data || error.message);
      } else {
        console.error('Error fetching dashboard:', error);
      }
      throw error;
    }
  }

  async getDashboardLink(dashboardId: string): Promise<string> {
    try {
      const response = await this.apiClient.get(`/rest/api/3/dashboard/${dashboardId}`);
      const dashboardLink = await response.data.view;
      return dashboardLink;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('Error fetching dashboard link:', error.response?.data || error.message);
      } else {
        console.error('Error fetching dashboard link:', error);
      }
      throw error;
    }
  }

  async getGadgetId(dashboardId: string, gadgetTitle: string): Promise<Number> {
    try {
      const response = await this.apiClient.get(`/rest/api/3/dashboard/${dashboardId}/gadget`);
      const gadgetId = await response.data.gadgets.find((gadget: any) => gadget.title === gadgetTitle)?.id;
      return gadgetId;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('Error fetching gadget details:', error.response?.data || error.message);
      } else {
        console.error('Error fetching gadget details:', error);
      }
      throw error;
    }
  }

}
