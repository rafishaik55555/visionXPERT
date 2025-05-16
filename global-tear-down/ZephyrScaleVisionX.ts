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


        console.log(JSON.stringify(executionReportDto, null, 2));
        const results = await testCycleController.GetTestKeysAndResultsFromTestCycle(testCycleDto.key);
        console.log('Test result:', results);

        for (const testCaseKey of results.keys()) {
             console.log('Test case key:', testCaseKey);
            if (!executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount.has(testCaseKey)) {
                executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount.set(testCaseKey, 1);
            }
        }

        // Object.keys(results).forEach(testCaseKey => {
        //      console.log('Test case key:', JSON.stringify(executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount.get(testCaseKey), null, 2));
        // });

        // Object.keys(result).forEach(testCaseKey => {
        //     if (executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount.has(testCaseKey)) {
        //         executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount.set(
        //             testCaseKey,
        //             executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount.get(testCaseKey)! + 1
        //         );
        //     }
        // });
        console.log(JSON.stringify(executionReportDto, null, 2));
    }
    // testCycles.values.forEach(async (testCycleDto: TestCycleDto) => {

    //     executionReportDto.headers.push(testCycleDto.key, testCycleDto.plannedStartDate, testCycleDto.description);
    //     executionReportDto.testCycleKeySummary[testCycleDto.key] = {} as TestCycleResultSummaryDto;
    //     executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleKey = testCycleDto.key;
    //     executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleDate = testCycleDto.plannedStartDate;
    //     executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleDescription = testCycleDto.description;

    //     console.log(JSON.stringify(executionReportDto, null, 2));
    //     const result =  await testCycleController.GetTestKeysAndResultsFromTestCycle(testCycleDto.key);
    //     console.log('Test result:', JSON.stringify(result, null, 2));

    //     Object.keys(result).forEach(testCaseKey => {
    //         if(executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount.has(testCaseKey)) {
    //            executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount.set(testCaseKey, executionReportDto.testCycleKeySummary[testCaseKey].resultCount.get(testCaseKey)! + 1);
    //         }
    //     });
    //     console.log(JSON.stringify(result, null, 2));
    //     console.log(JSON.stringify(executionReportDto, null, 2));
    // });
}
export default ZephyrScaleVisionx;
