import { exec } from 'child_process';
import { TestCyclesController } from '../test-management-tool/jira/zephyr-scale-manager/controllers/TestCyclesController';
import { ExecutionReportDto} from '../test-management-tool/jira/zephyr-scale-manager/dtos/report/ExecutionReportDto';
import { TestCycleDto } from 'test-management-tool/jira/zephyr-scale-manager/dtos/TestCycleDto';
import { TestCycleResultSummaryDto } from 'test-management-tool/jira/zephyr-scale-manager/dtos/report/TestCycleResultSummaryDto';

async function ZephyrScaleVisionx() {
    // const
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

        //console.log(JSON.stringify(executionReportDto, null, 2));
        console.log('Test cycle key:', testCycleDto.key);
        const results = await testCycleController.GetTestKeysAndResultsFromTestCycle(testCycleDto.key);
        //console.log('Test result:', results);

        //count  the result
        for (const testCaseKey of results.keys()) {
            //console.log('Test case key:', testCaseKey);
            const resultKey = results.get(testCaseKey);
            const resultCountMap = executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount = new Map<string, number>();
            if (resultKey !== undefined) {

                if (resultCountMap.has(resultKey)) {
                    resultCountMap.set(
                        resultKey,
                        resultCountMap.get(resultKey)! + 1
                    );
                } else {
                    resultCountMap.set(resultKey, 1);
                }
            } else {
                throw new Error(`Result key not found for test case key: ${testCaseKey}`);
            }
            // Print resultCountMap after each update
            console.log(
                `resultCountMap for testCycleKey ${testCycleDto.key}:`,
                Object.fromEntries(resultCountMap)
            );

            console.log(
                "executionReportDto:",
                JSON.stringify(executionReportDto.testCycleKeySummary.resultCount, null, 2)
            );
        }

    }
}
export default ZephyrScaleVisionx;
