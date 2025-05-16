import { ZephyrScaleClient } from "../clients/ZephyrScaleClient";
import { TestExecutionsQueryDto, TestExecutionsDto } from "../dtos/TestExecutionsDto";

export class TestExecutionService {
    private zephyrScaleClient: ZephyrScaleClient;

    constructor(apiToken: string) {
        this.zephyrScaleClient = new ZephyrScaleClient(apiToken);
    }

    async getTestExecutions(query: TestExecutionsQueryDto): Promise<TestExecutionsDto> {
        const response = await this.zephyrScaleClient.get<TestExecutionsDto>('/testexecutions', query);
        return response;
    }
}