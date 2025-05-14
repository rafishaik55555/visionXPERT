import { TestCyclesController } from '../test-management-tool/jira/zephyr-scale-manager/controllers/TestCyclesController';
import { ExecutionReportDto} from '../test-management-tool/jira/zephyr-scale-manager/dtos/report/ExecutionReportDto';
import { TestCycleDto } from 'test-management-tool/jira/zephyr-scale-manager/dtos/TestCycleDto';
import { TestCycleResultSummaryDto } from 'test-management-tool/jira/zephyr-scale-manager/dtos/report/TestCycleResultSummaryDto';

async function ZephyrScaleVisionx() {
    // const
    const auth = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjb250ZXh0Ijp7ImJhc2VVcmwiOiJodHRwczovL3Zpc2lvbi13ZWIuYXRsYXNzaWFuLm5ldCIsInVzZXIiOnsiYWNjb3VudElkIjoiNWRkZDkzZGQzMzg0NzIwZDE4NzkzOWYxIiwidG9rZW5JZCI6IjM3NTdlN2EyLTc0MzItNGM5MC05ZTRhLWI1YWExNjdhM2UyNCJ9fSwiaXNzIjoiY29tLmthbm9haC50ZXN0LW1hbmFnZXIiLCJzdWIiOiI2N2UzZjliMS04OGM1LTMxYTctOTdmNC03NDIwN2ZkNmQ5ZjUiLCJleHAiOjE3NzEwNzQ0MDUsImlhdCI6MTczOTUzODQwNX0.T3xFidfZ_EdGRIM4E2M1bySC4Crk3lgix7KsE4r5YZY'; // Replace with your actual auth token
    const testCycleController = new TestCyclesController(auth);

    const response = await testCycleController.getTestCyclesFromFolder(13704643, 1, 2);
    //console.log('Fetched Test Cycles:', JSON.stringify(response, null, 2));
    const startAt = response.total > 2 ? response.total - 2 : 0;
    const testCycles = await testCycleController.getTestCyclesFromFolder(13704643, startAt,2);

    let executionReportDto: ExecutionReportDto = {
        headers: [],
        testCaseKeyResults: {},
        testCycleKeySummary: {}
    };

    // Iterate over the test cycle
    testCycles.values.forEach((testCycle: TestCycleDto) => {
        executionReportDto.headers.push(testCycle.key, testCycle.plannedStartDate, testCycle.description);
        executionReportDto.testCycleKeySummary[testCycle.key] = {} as TestCycleResultSummaryDto;
        executionReportDto.testCycleKeySummary[testCycle.key].testCycleKey = testCycle.key;
        executionReportDto.testCycleKeySummary[testCycle.key].testCycleDate = testCycle.plannedStartDate;
        executionReportDto.testCycleKeySummary[testCycle.key].testCycleDescription = testCycle.description;
        console.log(executionReportDto);
        var result = testCycleController.GetTestKeysAndResultsFromTestCycle(testCycle.key);
        //result.k
    });
}
export default ZephyrScaleVisionx;
