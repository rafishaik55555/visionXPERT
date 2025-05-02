import { TestCycleResponseDto, TestCycleQueryDto } from '../dto/TestCycleDto';
import { ZephyrScaleClient } from '../clients/ZephyrScaleClient';

export class TestCycleController {
  private readonly client: ZephyrScaleClient;

  constructor(baseUrl: string, authToken: string) {
    this.client = new ZephyrScaleClient(baseUrl, authToken);
  }

  async getTestCycleById(id: string): Promise<TestCycleResponseDto> {
    return this.client.getTestCycle<TestCycleResponseDto>(`/testcycles/${id}`);
  }

  async deleteTestCycle(id: string): Promise<void> {
    await this.client.delete(`/testcycles/${id}`);
  }

  async getTestCycles(query: TestCycleQueryDto): Promise<TestCycleResponseDto[]> {
    return this.client.get<TestCycleResponseDto[]>('/testcycles', query);
  }
}
