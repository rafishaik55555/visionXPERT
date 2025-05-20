import { TestCyclesController } from '../test-management-tool/jira/zephyr-scale-manager/controllers/TestCyclesController';
import { ExecutionReportDto } from '../test-management-tool/jira/zephyr-scale-manager/dtos/report/ExecutionReportDto';
import { TestCycleResultSummaryDto } from 'test-management-tool/jira/zephyr-scale-manager/dtos/report/TestCycleResultSummaryDto';
import { TestCaseResultDto } from 'test-management-tool/jira/zephyr-scale-manager/dtos/report/TestCaseResultDto';
import { TestCaseService } from 'test-management-tool/jira/zephyr-scale-manager/services/TestCaseService';
import { UserService } from 'test-management-tool/jira/jira-manager/services/UserService';

async function ZephyrScaleVisionx() {
  const jiraUsername = 'ibrahim.reyes@essilor.com';
  const jiraUserToken = 'ATATT3xFfGF0IIUqYxrbcBf0T-Dgbqq3ZHoTAv7MR8ZJ4uQd3fSK6XsiZk3yYW0X5qBJZDSA9oi-O9U72CKA8yy-eeYtxvIV-ImNFv95UkPTZIFTZKqToMUBLOlrv4Th1RU4pMbyE9qzp7vjo-vz0Et0Xn7-u331k5-skw7yeV1NCEY8cvcBGvQ=0B034DCC';
  const userService = new UserService(jiraUsername, jiraUserToken);
  const zephyrAuth = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjb250ZXh0Ijp7ImJhc2VVcmwiOiJodHRwczovL3Zpc2lvbi13ZWIuYXRsYXNzaWFuLm5ldCIsInVzZXIiOnsiYWNjb3VudElkIjoiNWRkZDkzZGQzMzg0NzIwZDE4NzkzOWYxIiwidG9rZW5JZCI6IjM3NTdlN2EyLTc0MzItNGM5MC05ZTRhLWI1YWExNjdhM2UyNCJ9fSwiaXNzIjoiY29tLmthbm9haC50ZXN0LW1hbmFnZXIiLCJzdWIiOiI2N2UzZjliMS04OGM1LTMxYTctOTdmNC03NDIwN2ZkNmQ5ZjUiLCJleHAiOjE3NzEwNzQ0MDUsImlhdCI6MTczOTUzODQwNX0.T3xFidfZ_EdGRIM4E2M1bySC4Crk3lgix7KsE4r5YZY'; // Replace with your actual auth token
  const testCycleController = new TestCyclesController(zephyrAuth);
  const testCaseService = new TestCaseService(zephyrAuth);

  const response = await testCycleController.getTestCyclesFromFolder(13704643, 1, 2);
  const startAt = response.total > 2 ? response.total - 2 : 0;
  const testCycles = await testCycleController.getTestCyclesFromFolder(13704643, startAt, 2);

  let executionReportDto: ExecutionReportDto = {
    headers: [],
    testCaseKeyResults: {},
    testCycleKeySummary: {}
  };

  // Iterate over the test cycle
  for (const testCycleDto of testCycles.values) {
    // Add test cycle key, date, and description to the headers
    executionReportDto.headers.push(testCycleDto.key, testCycleDto.plannedStartDate, testCycleDto.description);
    // Add test cycle key summary
    executionReportDto.testCycleKeySummary[testCycleDto.key] = {} as TestCycleResultSummaryDto;
    executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleKey = testCycleDto.key;
    executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleDate = testCycleDto.plannedStartDate;
    executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleDescription = testCycleDto.description;

    const result = await testCycleController.GetTestKeysAndResultsFromTestCycle(testCycleDto.key);
    // Add test cycle result summary
    for (const testCaseKey of Object.keys(result)) {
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
      // Add value in testCycKeyresult
      executionReportDto.testCaseKeyResults = executionReportDto.testCaseKeyResults || {};
      if (testCaseKey in executionReportDto.testCaseKeyResults) {
        executionReportDto.testCaseKeyResults[testCaseKey].testCycleKeyResult = executionReportDto.testCaseKeyResults[testCaseKey].testCycleKeyResult || {};
        if (!executionReportDto.testCaseKeyResults[testCaseKey].testCycleKeyResult[testCycleDto.key]) {
          executionReportDto.testCaseKeyResults[testCaseKey].testCycleKeyResult[testCycleDto.key] = result[testCaseKey];
        }
      } else {
        // Assigning test case key to testCaseKey property
        const testCaseResultDto = {} as TestCaseResultDto;
        testCaseResultDto.testCaseKey = testCaseKey;

        // TC description
        testCaseResultDto.testCycleKeyResult = {};
        const testCase = await testCaseService.getTestCase(testCaseKey);
        testCaseResultDto.testCaseDescription = testCase.name.length > 100 ? testCase.name.substring(0, 100) + '...' : testCase.name;
        testCaseResultDto.testCycleKeyResult[testCycleDto.key] = resultKey;

        // TC owner
        if (testCase.owner.accountId !== undefined) {
          const user = await userService.getUser({ accountId: testCase.owner.accountId });
          testCaseResultDto.testCasesOwner = user.displayName;
        } else {
          testCaseResultDto.testCasesOwner = 'Unassigned';
        }
        executionReportDto.testCaseKeyResults[testCaseKey] = testCaseResultDto;
      }
    }
  }
  generateChart(executionReportDto);
}
export default ZephyrScaleVisionx;

function generateChart(executionReport: ExecutionReportDto): string {
  const chartUrl = 'https://image-charts.com/chart?';
  let pass: string[] = [];
  let fail: string[] = [];
  let testCycleLabel: string[] = [];

  // Get all test cycle summaries as an array
  const summaries = Object.values(executionReport.testCycleKeySummary);
  const last = summaries[summaries.length - 1];

  summaries.forEach((testCycleResult) => {
    // Get pass and fail counts (default to 0 if not present)
    const passCount = testCycleResult.resultCount['Pass'] || 0;
    const failCount = testCycleResult.resultCount['Fail'] || 0;
    pass.push(passCount.toString());
    fail.push(failCount.toString());

    try {
      const ymd = testCycleResult.testCycleDate.split('T')[0].split('-');
      testCycleLabel.push(`|${ymd[1]}/${ymd[2]}`);
    } catch {
      testCycleLabel.push('|error');
    }
    if (testCycleResult === last) {
      testCycleLabel.push('|');
    }
  });
  return `<img src="${chartUrl}cht=bvg&chco=00FF00,FF0000&chs=800x250&chbh=25,1,25&chd=a:${pass.join(',')}|${fail.join(',')}&chxt=x,y&chxl=0:${testCycleLabel.join('')}&chdl=Pass%7CFail&chm=N,00FF00,0,0,15,,e|N,FF0000,1,0,15,,e">`;
}
