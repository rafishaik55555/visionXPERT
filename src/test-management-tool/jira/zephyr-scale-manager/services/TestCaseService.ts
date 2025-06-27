import { ZephyrScaleClient } from '../clients/ZephyrScaleClient';
import { TestCaseDto } from '../dtos/TestCaseDto';

export class TestCaseService {
  private zephyrScaleClient: ZephyrScaleClient;

  constructor(url: string, apiToken: string) {
    this.zephyrScaleClient = new ZephyrScaleClient(url, apiToken);
  }

  async getTestCase(testCaseKey: string): Promise<TestCaseDto> {
    const response = await this.zephyrScaleClient.get<TestCaseDto>(`/testcases/${testCaseKey}`);
    return response;
  }
}
