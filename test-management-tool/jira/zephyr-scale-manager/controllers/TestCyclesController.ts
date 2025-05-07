import { TestCyclesService } from "../services/TestCyclesService";

export class TestCyclesController {
    private testCycleService: TestCyclesService; // Replace `any` with the actual type of your service

    constructor(auth: any) {
        this.testCycleService = new TestCyclesService(auth); // Assuming you have a constructor that accepts auth token
    }

    async getTestCycles(folderId: number, startAt: number,maxResults: number) {
            const testCycles = await this.testCycleService.getTestCycles({
                projectKey: "GEM",
                folderId:folderId,
                startAt:startAt,
                maxResults:maxResults
            });

            //add buisness logic here
        return testCycles;
    }
}