import { ZephyrScaleClient } from "../clients/ZephyrScaleClient";
import { TestCyclesQueryDto, TestCyclesDto } from "../dtos/TestCyclesDto";

export class TestCyclesService {
    private zephyrScaleClient: ZephyrScaleClient;

    constructor(apiToken: string) {
        this.zephyrScaleClient = new ZephyrScaleClient(apiToken);
    }

    async getTestCycles(query: TestCyclesQueryDto): Promise<TestCyclesDto[]> {
        const response = await this.zephyrScaleClient.get<TestCyclesDto[]>('/testcycles', query);
        return response;
    }

    // async getTestCycleById(id: string): Promise<TestCycleResponseDto> {
    //     const response = await this.client.get<TestCycleResponseDto>(`/testcycles/${id}`);
    //     return response;
    // }

    // async createTestCycle(testCycle: TestCycleQueryDto): Promise<TestCycleResponseDto> {
    //     const response = await this.client.post<TestCycleResponseDto>('/testcycles', testCycle);
    //     return response;
    // }

    // async deleteTestCycle(id: string): Promise<void> {
    //     await this.client.delete(`/testcycles/${id}`);
    // }
}