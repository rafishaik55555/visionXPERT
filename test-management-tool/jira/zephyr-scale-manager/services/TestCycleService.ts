import { ZephyrScaleClient } from "../clients/ZephyrScaleClient";
import { TestCycleQueryDto, TestCycleResponseDto } from "../dtos/TestCycleDto";

export class TestCycleService {
    private client: ZephyrScaleClient;

    constructor(apiToken: string) {
        this.client = new ZephyrScaleClient(apiToken);
    }

    async getTestCycles(query: TestCycleQueryDto): Promise<TestCycleResponseDto[]> {
        const response = await this.client.get<TestCycleResponseDto[]>('/testcycles', { params: query });
        return response;
    }

    async getTestCycleById(id: string): Promise<TestCycleResponseDto> {
        const response = await this.client.get<TestCycleResponseDto>(`/testcycles/${id}`);
        return response;
    }

    async createTestCycle(testCycle: TestCycleQueryDto): Promise<TestCycleResponseDto> {
        const response = await this.client.post<TestCycleResponseDto>('/testcycles', testCycle);
        return response;
    }

    async deleteTestCycle(id: string): Promise<void> {
        await this.client.delete(`/testcycles/${id}`);
    }
}