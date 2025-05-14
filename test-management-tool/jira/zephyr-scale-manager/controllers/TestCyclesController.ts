import { TestExecutionService } from "../services/TestExecutionService";
import { TestCyclesService } from "../services/TestCyclesService";
import { TestExecutionsDto } from "../dtos/TestExecutionsDto";
import { TestExecutionDto } from "../dtos/TestExecutionDto";

export class TestCyclesController {
    private testCycleService: TestCyclesService; // Replace `any` with the actual type of your service
    private testExecutionService: TestExecutionService; // Replace `any` with the actual type of your service

    constructor(auth: any) {
        this.testCycleService = new TestCyclesService(auth); // Assuming you have a constructor that accepts auth token
        this.testExecutionService = new TestExecutionService(auth); // Assuming you have a constructor that accepts auth token
    }

    async getTestCyclesFromFolder(folderId: number, startAt: number,maxResults: number) {
        const response = await this.testCycleService.getTestCycles({
            folderId:folderId,
            startAt:startAt,
            maxResults:maxResults
        });
        const jsonString = JSON.stringify(response);
        const jsonResponse = JSON.parse(jsonString);

        return jsonResponse;
    }

    async GetTestKeysAndResultsFromTestCycle(testCycleKey: string): Promise<Record<string, string>> {
        const response = await this.testExecutionService.getTestExecutions({
            testCycle: testCycleKey,
            onlyLastExecutions: true,
            maxResults: 500,
            startAt: 0
        });

        const testIdsStatus: Map<string, string> = new Map<string, string>();
        const cachedStatus: Map<string, string> = new Map<string, string>();

        const jsonString = JSON.stringify(response);
        const testExecutions = JSON.parse(jsonString);
        testExecutions.values.forEach((value: TestExecutionDto) => {
        const statusId = value.testExecutionStatus[0].self.split('/').pop() ?? "";
        if (!cachedStatus.has(statusId)) {
            var status = ZephyrScaleClient.Execute<StatusDto>(value.testExecutionStatus[0].self);
            cachedStatus.set(statusId, status.Name);
        }
        });

        return testIdsStatus;
    }

}