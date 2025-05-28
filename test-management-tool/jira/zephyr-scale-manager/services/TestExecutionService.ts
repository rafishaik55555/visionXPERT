import { ZephyrScaleClient } from '../clients/ZephyrScaleClient';
import { TestExecutionsQueryDto, TestExecutionsDto } from '../dtos/TestExecutionsDto';

export class TestExecutionService {
  private zephyrScaleClient: ZephyrScaleClient;

  constructor(url: string, apiToken: string) {
    this.zephyrScaleClient = new ZephyrScaleClient(url, apiToken);
  }

  async getTestExecutions(query: TestExecutionsQueryDto): Promise<TestExecutionsDto> {
    const response = await this.zephyrScaleClient.get<TestExecutionsDto>('/testexecutions', query);
    return response;
  }
}
