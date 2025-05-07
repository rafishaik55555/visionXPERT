import { ZephyrScaleClient } from "../clients/ZephyrScaleClient";
import { TestCycleQueryDto, TestCyclesResponseDto } from "../dtos/TestCyclesDto";

export class TestCyclesService {
    private zephyrScaleClient: ZephyrScaleClient;

    constructor(apiToken: string) {
        this.zephyrScaleClient = new ZephyrScaleClient(apiToken);
    }

    async getTestCycles(query: TestCycleQueryDto): Promise<TestCyclesResponseDto[]> {
        const response = await this.zephyrScaleClient.get<TestCyclesResponseDto[]>('/testcycles', query);
        // if (!response) {
        //     throw new Error('No test cycles found or invalid response received from the server');
        // }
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