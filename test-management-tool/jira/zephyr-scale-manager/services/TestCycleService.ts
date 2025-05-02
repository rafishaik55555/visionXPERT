import { TestCycleResponseDto, TestCycleQueryDto } from '../dto/TestCycleDto';
import { TestCycleController } from '../controllers/TestCycleController';

export class TestCycleService {
  private readonly controller: TestCycleController;

  constructor(baseUrl: string, authToken: string) {
    this.controller = new TestCycleController(baseUrl, authToken);
  }

  async getTestCycleById(id: string): Promise<TestCycleResponseDto> {
    return this.controller.getTestCycle<TestCycleResponseDto>(`/testcycles/${id}`);
  }

  async deleteTestCycle(id: string): Promise<void> {
    await this.controller.deleteTestCycle(`/testcycles/${id}`);
  }

  async getTestCycles(query: TestCycleQueryDto): Promise<TestCycleResponseDto[]> {
    return this.controller.getTestCycle<TestCycleResponseDto[]>('/testcycles', query);
  }
}
