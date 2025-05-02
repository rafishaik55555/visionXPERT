import axios, { AxiosInstance } from 'axios';

export class TestCycleController {
  private readonly apiClient: AxiosInstance;

  constructor(private readonly baseUrl: string, private readonly authToken: string) {
    this.apiClient = axios.create({
      baseURL: this.baseUrl,
      headers: {
        Authorization: `Bearer ${this.authToken}`,
        'Content-Type': 'application/json',
      },
    });
  }

  async getTestCycle<T>(url: string, params?: Record<string, any>): Promise<T> {
    const response = await this.apiClient.get<T>(url, { params });
    return response.data;
  }

  async getTestCycleById<T>(url: string): Promise<string, any> {
    const response = await this.apiClient.get<T>(url);
    return response.data;
  }
  // async post<T>(url: string, data: any): Promise<T> {
  //   const response = await this.apiClient.post<T>(url, data);
  //   return response.data;
  // }

  async deleteTestCycle(url: string): Promise<void> {
    await this.apiClient.delete(url);
  }
}
