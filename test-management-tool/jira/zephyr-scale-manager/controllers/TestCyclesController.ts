import { TestExecutionService } from "../services/TestExecutionService";
import { TestCyclesService } from "../services/TestCyclesService";
import { TestExecutionDto } from "../dtos/TestExecutionDto";
import { TestStatusService} from "../services/TestStatusService";
import { StatusDto } from "../dtos/StatusDto";
import { TestExecutionsDto } from "../dtos/TestExecutionsDto";
import { TestCyclesDto } from "../dtos/TestCyclesDto";
import { T } from "node_modules/@faker-js/faker/dist/airline-CBNP41sR";

export class TestCyclesController {
    private testCycleService: TestCyclesService; // Replace `any` with the actual type of your service
    private testExecutionService: TestExecutionService; // Replace `any` with the actual type of your service
    private testStatusService: TestStatusService; // Add this line to declare the property

    constructor(auth: any) {
        this.testCycleService = new TestCyclesService(auth); // Assuming you have a constructor that accepts auth token
        this.testExecutionService = new TestExecutionService(auth); // Assuming you have a constructor that accepts auth token
        this.testStatusService = new TestStatusService(auth); // Assuming you have a constructor that accepts auth token
    }

    async getTestCyclesFromFolder(folderId: number, startAt: number,maxResults: number): Promise<TestCyclesDto> {
        const response = await this.testCycleService.getTestCycles({
            folderId:folderId,
            startAt:startAt,
            maxResults:maxResults
        });
        // const jsonString = JSON.stringify(response);
        // const jsonResponse = JSON.parse(jsonString);

        return response;
    }

    async GetTestKeysAndResultsFromTestCycle(testCycleKey: string): Promise<Map<string, string>> {
        const response = await this.testExecutionService.getTestExecutions({
            testCycle: testCycleKey,
            onlyLastExecutions: true,
            maxResults: 500,
            startAt: 0
        });


        if(response.total === 0) {
            console.log(`****** No test executions found for test cycle: ${testCycleKey} ******`);
            return new Map<string, string>();
        }

        const testIdsStatus: Map<string, string> = new Map<string, string>();
        const cachedStatus: Map<string, string> = new Map<string, string>();

        for (const value of response.values as TestExecutionDto[]) {
            const statusId = value.testExecutionStatus.self.split('/').pop() ?? "";
            if (!cachedStatus.has(statusId)) {
                const status = await this.testStatusService.getStatus(value.testExecutionStatus.self);

                console.log(`****** CACHED: ${statusId} - ${status.name} ******`);
                cachedStatus.set(statusId, status.name);
                console.log(cachedStatus);
            }

            const regex = /testcases\/([\w\d-]*)\//;
            const match = value.testCase.self.match(regex);
            const tcKey = match ? match[1] : "";
            console.log(`****** TEST CASE: ${tcKey} - ${cachedStatus.get(statusId)} ******`);

            if (!testIdsStatus.has(tcKey)) {
                testIdsStatus.set(tcKey, cachedStatus.get(statusId) ?? "");
            } else {
                console.log(`****** IGNORING: Result for this test case is duplicated: ${tcKey} - ${cachedStatus.get(statusId)} ******`);
            }
        }

        return testIdsStatus ;
    }

}