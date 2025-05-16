import { ZephyrScaleClient } from "../clients/ZephyrScaleClient";
import { TestCaseDto } from "../dtos/TestCaseDto";

export class TestCaseService {
    private zephyrScaleClient: ZephyrScaleClient;

    constructor(apiToken: string) {
        this.zephyrScaleClient = new ZephyrScaleClient(apiToken);
    }

    async getTestCase(testCaseKey: string): Promise<TestCaseDto> {
        const response = await this.zephyrScaleClient.get<TestCaseDto>(`/testcycles/${testCaseKey}`);
        return response;
    }


}