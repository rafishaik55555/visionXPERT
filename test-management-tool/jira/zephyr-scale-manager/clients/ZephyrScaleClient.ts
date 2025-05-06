// clients/ZephyrScaleClient.ts
import axios, { AxiosInstance } from "axios";

export class ZephyrScaleClient {
    private apiClient: AxiosInstance;

    constructor(apiToken: string) {
        this.apiClient = axios.create({
            baseURL: "https://api.zephyrscale.smartbear.com/v2",
            // Removed invalid 'urls' property
            headers: {
                'Authorization': `Bearer ${apiToken}`,
                'Content-Type': "application/json",
            },
        });
    }

    async get<T>(url: string, params?: Record<string, any>): Promise<T> {
        const response = await this.apiClient.get(url, { params });
        return response.data;
    }

    // async post<T>(url: string, data: any): Promise<T> {
    //     const response = await this.apiClient.post(url, data);
    //     return response.data;
    // }

    // async delete(url: string): Promise<void> {
    //     await this.apiClient.delete(url);
    // }
}