import { TestCyclesController } from '../test-management-tool/jira/zephyr-scale-manager/controllers/TestCyclesController';
import { ExecutionReportDto} from '../test-management-tool/jira/zephyr-scale-manager/dtos/report/ExecutionReportDto';
import { TestCycleResultSummaryDto } from 'test-management-tool/jira/zephyr-scale-manager/dtos/report/TestCycleResultSummaryDto';
import { TestCaseResultDto } from 'test-management-tool/jira/zephyr-scale-manager/dtos/report/TestCaseResultDto';

async function ZephyrScaleVisionx() {

    const auth = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjb250ZXh0Ijp7ImJhc2VVcmwiOiJodHRwczovL3Zpc2lvbi13ZWIuYXRsYXNzaWFuLm5ldCIsInVzZXIiOnsiYWNjb3VudElkIjoiNWRkZDkzZGQzMzg0NzIwZDE4NzkzOWYxIiwidG9rZW5JZCI6IjM3NTdlN2EyLTc0MzItNGM5MC05ZTRhLWI1YWExNjdhM2UyNCJ9fSwiaXNzIjoiY29tLmthbm9haC50ZXN0LW1hbmFnZXIiLCJzdWIiOiI2N2UzZjliMS04OGM1LTMxYTctOTdmNC03NDIwN2ZkNmQ5ZjUiLCJleHAiOjE3NzEwNzQ0MDUsImlhdCI6MTczOTUzODQwNX0.T3xFidfZ_EdGRIM4E2M1bySC4Crk3lgix7KsE4r5YZY'; // Replace with your actual auth token
    const testCycleController = new TestCyclesController(auth);

    const response = await testCycleController.getTestCyclesFromFolder(13704643, 1, 2);
    const startAt =  response.total > 2 ? response.total - 2 : 0;
    const testCycles = await testCycleController.getTestCyclesFromFolder(13704643, startAt,2);

    let executionReportDto: ExecutionReportDto = {
        headers: [],
        testCaseKeyResults: {},
        testCycleKeySummary: {}
    };

    // Iterate over the test cycle
    for (const testCycleDto of testCycles.values) {
        executionReportDto.headers.push(testCycleDto.key, testCycleDto.plannedStartDate, testCycleDto.description);
        executionReportDto.testCycleKeySummary[testCycleDto.key] = {} as TestCycleResultSummaryDto;
        executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleKey = testCycleDto.key;
        executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleDate = testCycleDto.plannedStartDate;
        executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleDescription = testCycleDto.description;

        const result = await testCycleController.GetTestKeysAndResultsFromTestCycle(testCycleDto.key);

        for (const testCaseKey of Object.keys(result)) {
            //console.log('Test case key:', testCaseKey);
            const resultKey = result[testCaseKey];
            const resultCountMap = executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount = executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount || {};
            if (resultKey !== undefined) {

                if (resultCountMap[resultKey]) {
                    resultCountMap[resultKey] += 1;
                } else {
                    resultCountMap[resultKey] = 1;
                }
            } else {
                throw new Error(`Result key not found for test case key: ${testCaseKey}`);
            }
            //Add results
            if(executionReportDto.testCaseKeyResults[testCaseKey]) {
                executionReportDto.testCaseKeyResults[testCaseKey].testCycleKeyResult[testCycleDto.key] = resultKey;
            }else {
                const tcResult = {} as TestCaseResultDto;
                tcResult.testCaseKey = testCaseKey;

                const testCase = 
            }

            console.log(
                "executionReportDto:",
                JSON.stringify(executionReportDto, null, 2)
            );
        }
    }
}
export default ZephyrScaleVisionx;
