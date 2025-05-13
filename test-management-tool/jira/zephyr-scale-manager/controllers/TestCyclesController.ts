import { TestCyclesDto } from "../dtos/TestCyclesDto";
import { TestCyclesService } from "../services/TestCyclesService";

export class TestCyclesController {
    private testCycleService: TestCyclesService; // Replace `any` with the actual type of your service

    constructor(auth: any) {
        this.testCycleService = new TestCyclesService(auth); // Assuming you have a constructor that accepts auth token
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
}