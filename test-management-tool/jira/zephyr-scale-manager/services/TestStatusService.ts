//https://api.zephyrscale.smartbear.com/v2/statuses/{statusId}

import { ZephyrScaleClient } from "../clients/ZephyrScaleClient";
import { StatusDto } from "../dtos/StatusDto";

export class TestStatusService {
    private zephyrScaleClient: ZephyrScaleClient;

    constructor(apiToken: string) {
        this.zephyrScaleClient = new ZephyrScaleClient(apiToken);
    }

    async getStatus(path: string): Promise<StatusDto> {
        const response = await this.zephyrScaleClient.getRequest<StatusDto>(path);
        return response;
    }
}