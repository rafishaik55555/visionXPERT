// clients/ZephyrScaleClient.ts
import axios, { AxiosInstance } from "axios";

export class JiraClient {
    private apiClient: AxiosInstance;
    private readonly userName: string;
    private readonly userAuthKey: string;

    constructor(usernName: string, userAuthKey: string) {
        this.userName = usernName;
        this.userAuthKey = userAuthKey;
        const authToken = Buffer.from(`${this.userName}:${this.userAuthKey}`).toString('base64');;
        this.apiClient = axios.create({
            baseURL: "https://vision-web.atlassian.net",
            headers: {
                'Authorization': `Bearer ${authToken}`,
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