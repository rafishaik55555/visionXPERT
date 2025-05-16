// clients/ZephyrScaleClient.ts
import axios, { AxiosInstance } from "axios";

export class ZephyrScaleClient {
    private apiClient: AxiosInstance;

    constructor(apiToken: string) {
        this.apiClient = axios.create({
            baseURL: "https://api.zephyrscale.smartbear.com/v2",
            headers: {
                'Authorization': `Bearer ${apiToken}`,
                'Content-Type': "application/json",
            },
        });

        //Add request interceptor to log the final URL with query parameters
        // this.apiClient.interceptors.request.use((config) => {
        //     const queryParams = config.params ? `?${new URLSearchParams(config.params).toString()}` : '';
        //     const finalUrl = `${config.baseURL}${config.url}${queryParams}`;
        //     console.log("Final URL:", finalUrl);
        //     return config;
        // });
    }

    async get<T>(path: string, params?: Record<string, any>): Promise<T> {
        const response = await this.apiClient.get(path, { params });
        if (await response.data === undefined) {
            throw new Error("Response is undefined");
        }
        return await response.data;
    }

    async post<T>(path: string,bodyData: String, params?: Record<string, any>): Promise<T> {
        const response = await this.apiClient.post(path, bodyData, { params });
        return response.data;
    }

    async delete(url: string): Promise<void> {
        await this.apiClient.delete(url);
    }
}