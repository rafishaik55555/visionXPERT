import { TestExecutionService } from '../services/TestExecutionService';
import { TestCyclesService } from '../services/TestCyclesService';
import { TestExecutionDto } from '../dtos/TestExecutionDto';
import { TestStatusService } from '../services/TestStatusService';
import { TestCyclesDto } from '../dtos/TestCyclesDto';
import { Logger } from '@utilities/logger-utils/Logger';

export class TestCyclesController {
  private testCycleService: TestCyclesService;
  private testExecutionService: TestExecutionService;
  private testStatusService: TestStatusService;
  private logger = new Logger();

  constructor(url: string, auth: any) {
    this.testCycleService = new TestCyclesService(url, auth);
    this.testExecutionService = new TestExecutionService(url, auth);
    this.testStatusService = new TestStatusService(url, auth);
  }

  async getTestCyclesFromFolder(folderId: number, startAt?: number, maxResults?: number): Promise<TestCyclesDto> {
    const response = await this.testCycleService.getTestCycles({
      folderId: folderId,
      startAt: startAt,
      maxResults: maxResults
    });

    return response;
  }

  async GetTestKeysAndResultsFromTestCycle(testCycleKey: string): Promise<Record<string, string>> {
    const response = await this.testExecutionService.getTestExecutions({
      testCycle: testCycleKey,
      onlyLastExecutions: true,
      maxResults: 500,
      startAt: 0
    });

    if (response.total === 0) {
      this.logger.info(`****** No test executions found for test cycle: ${testCycleKey} ******`);
      return {};
    }

    const testIdsStatus: Record<string, string> = {};
    const cachedStatus: Record<string, string> = {};

    for (const value of response.values as TestExecutionDto[]) {
      const statusId = value.testExecutionStatus.self.split('/').pop() ?? '';
      if (!cachedStatus[statusId]) {
        const status = await this.testStatusService.getStatus(value.testExecutionStatus.self);
        this.logger.info(`****** CACHED: ${statusId} - ${status.name} ******`);
        cachedStatus[statusId] = status.name;
      }

      const regex = /testcases\/([\w\d-]*)\//;
      const match = value.testCase.self.match(regex);
      const tcKey = match ? match[1] : '';
      this.logger.info(`****** TEST CASE: ${tcKey} - ${cachedStatus[statusId]} ******`);

      if (!testIdsStatus[tcKey]) {
        testIdsStatus[tcKey] = cachedStatus[statusId] ?? '';
      } else {
        this.logger.info(`****** IGNORING: Result for this test case is duplicated: ${tcKey} - ${cachedStatus[statusId]} ******`);
      }
    }

    return testIdsStatus;
  }
}
