// import { TestCyclesController } from '../../test-management-tool/jira/zephyr-scale-manager/controllers/TestCyclesController';
// import { ExecutionReportDto } from '../../test-management-tool/jira/zephyr-scale-manager/dtos/report/ExecutionReportDto';
// import { TESTMNGTCONFIG } from '../../../environments/env-pp1';
// import { TestCycleResultSummaryDto } from 'src/test-management-tool/jira/zephyr-scale-manager/dtos/report/TestCycleResultSummaryDto';
// import { TestCaseResultDto } from 'src/test-management-tool/jira/zephyr-scale-manager/dtos/report/TestCaseResultDto';
// import { TestCaseService } from 'src/test-management-tool/jira/zephyr-scale-manager/services/TestCaseService';
// import { UserService } from 'src/test-management-tool/jira/jira-manager/services/UserService';
// import { Logger } from '@utilities/logger-utils/Logger';
// import fileSystem from 'fs';

// async function ZephyrScaleVisionx() {
//   const jiraUrl = TESTMNGTCONFIG.Jira.URL;
//   const jiraUsername = TESTMNGTCONFIG.Jira.Credentials.JiraUser;
//   const jiraUserToken = TESTMNGTCONFIG.Jira.Credentials.JiraToken;
//   const userService = new UserService(jiraUrl, jiraUsername, jiraUserToken);
//   const zephyrAuth = TESTMNGTCONFIG.ZephyrScale.Credentials.ZephyrAuth;
//   const zephyrUrl = TESTMNGTCONFIG.ZephyrScale.URL;
//   const testCycleController = new TestCyclesController(zephyrUrl, zephyrAuth);
//   const testCaseService = new TestCaseService(zephyrUrl, zephyrAuth);

//   const response = await testCycleController.getTestCyclesFromFolder(13704643);
//   const startAt = response.total > 10 ? response.total - 10 : 0;
//   const testCycles = await testCycleController.getTestCyclesFromFolder(13704643, startAt, response.total);

//   let executionReportDto: ExecutionReportDto = {
//     headers: ['Test Case ID', 'Description', 'Owner'],
//     testCaseKeyResults: {},
//     testCycleKeySummary: {}
//   };

//   // Iterate over the test cycle
//   for (const testCycleDto of testCycles.values) {
//     // Add test cycle key, date, and description to the headers
//     executionReportDto.headers.push(`${testCycleDto.key}|${testCycleDto.plannedStartDate}|${testCycleDto.description}`);
//     // Add test cycle key summary
//     executionReportDto.testCycleKeySummary[testCycleDto.key] = {} as TestCycleResultSummaryDto;
//     executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleKey = testCycleDto.key;
//     executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleDate = testCycleDto.plannedStartDate;
//     executionReportDto.testCycleKeySummary[testCycleDto.key].testCycleDescription = testCycleDto.description;

//     const result = await testCycleController.GetTestKeysAndResultsFromTestCycle(testCycleDto.key);
//     // Add test cycle result summary
//     for (const testCaseKey of Object.keys(result)) {
//       const resultKey = result[testCaseKey];
//       const resultCountMap = executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount = executionReportDto.testCycleKeySummary[testCycleDto.key].resultCount || {};
//       if (resultKey !== undefined) {
//         if (resultCountMap[resultKey]) {
//           resultCountMap[resultKey] += 1;
//         } else {
//           resultCountMap[resultKey] = 1;
//         }
//       } else {
//         throw new Error(`Result key not found for test case key: ${testCaseKey}`);
//       }
//       // Add value in testCycKeyresult
//       executionReportDto.testCaseKeyResults = executionReportDto.testCaseKeyResults || {};
//       if (testCaseKey in executionReportDto.testCaseKeyResults) {
//         executionReportDto.testCaseKeyResults[testCaseKey].testCycleKeyResult = executionReportDto.testCaseKeyResults[testCaseKey].testCycleKeyResult || {};
//         if (!executionReportDto.testCaseKeyResults[testCaseKey].testCycleKeyResult[testCycleDto.key]) {
//           executionReportDto.testCaseKeyResults[testCaseKey].testCycleKeyResult[testCycleDto.key] = result[testCaseKey];
//         }
//       } else {
//         // Assigning test case key to testCaseKey property
//         const testCaseResultDto = {} as TestCaseResultDto;
//         testCaseResultDto.testCaseKey = testCaseKey;

//         // TC description
//         testCaseResultDto.testCycleKeyResult = {};
//         const testCase = await testCaseService.getTestCase(testCaseKey);
//         testCaseResultDto.testCaseDescription = testCase.name.length > 100 ? testCase.name.substring(0, 100) + '...' : testCase.name;
//         testCaseResultDto.testCycleKeyResult[testCycleDto.key] = resultKey;

//         // TC owner
//         if (testCase.owner.accountId !== undefined) {
//           const user = await userService.getUser({ accountId: testCase.owner.accountId });
//           testCaseResultDto.testCasesOwner = user.displayName;
//         } else {
//           testCaseResultDto.testCasesOwner = 'Unassigned';
//         }
//         executionReportDto.testCaseKeyResults[testCaseKey] = testCaseResultDto;
//       }
//     }
//   }
//   // for chart report
//   fileSystem.writeFileSync('chartreport.html', generateChart(executionReportDto), 'utf8');
//   // for summary test report
//   fileSystem.writeFileSync('report.html', generateReportHTML(executionReportDto), 'utf8');
// }
// export default ZephyrScaleVisionx;

// function generateChart(executionReport: ExecutionReportDto): string {
//   const chartUrl = 'https://image-charts.com/chart?';
//   let pass: string[] = [];
//   let fail: string[] = [];
//   let testCycleLabel: string[] = [];

//   // Get all test cycle summaries as an array
//   const summaries = Object.values(executionReport.testCycleKeySummary);
//   const last = summaries[summaries.length - 1];

//   summaries.forEach((testCycleResult) => {
//     // Get pass and fail counts (default to 0 if not present)
//     const passCount = testCycleResult.resultCount['Pass'] || 0;
//     const failCount = testCycleResult.resultCount['Fail'] || 0;
//     pass.push(passCount.toString());
//     fail.push(failCount.toString());

//     try {
//       const ymd = testCycleResult.testCycleDate.split('T')[0].split('-');
//       testCycleLabel.push(`|${ymd[1]}/${ymd[2]}`);
//     } catch {
//       testCycleLabel.push('|error');
//     }
//     if (testCycleResult === last) {
//       testCycleLabel.push('|');
//     }
//   });
//   return `<img src="${chartUrl}cht=bvg&chco=00FF00,FF0000&chs=800x250&chbh=25,1,25&chd=a:${pass.join(',')}|${fail.join(',')}&chxt=x,y&chxl=0:${testCycleLabel.join('')}&chdl=Pass%7CFail&chm=N,00FF00,0,0,15,,e|N,FF0000,1,0,15,,e">`;
// }

// export function generateReportHTML(executionReport: ExecutionReportDto): string {
//   const html: string[] = [];
//   const logger = new Logger();

//   // Print
//   html.push(
//     `<html><head><style>table, th, td { border: 1px solid black; border-collapse: collapse } </style></head><body><h1>Regression Tests</h1>`
//   );
//   // Chart
//   html.push(generateChart(executionReport));
//   html.push('</br><table>');

//   // Summary
//   const statusList = ['Pass', 'Fail', 'Blocked'];
//   statusList.forEach((status) => {
//     html.push('<tr><td></td><td></td>');
//     html.push(`<td align='right'>${status}</td>`);
//     Object.values(executionReport.testCycleKeySummary).forEach((testCycleResultSummary) => {
//       try {
//         html.push(`<td align='center'>${testCycleResultSummary.resultCount[status] || 0}</td>`);
//       } catch {
//         html.push('<td align=\'center\'>0</td>');
//         logger.error('Status does not exist!');
//       }
//     });
//     html.push('</tr>');
//   });

//   // Total
//   html.push('<tr style=\'font-weight: bold;\'><td></td><td></td><td align=\'right\'>Total</td>');
//   Object.keys(executionReport.testCycleKeySummary).forEach((testCycleKey) => {
//     const total = Object.values(executionReport.testCycleKeySummary[testCycleKey].resultCount).reduce(
//       (sum, count) => sum + count,
//       0
//     );
//     html.push(`<td align='center'>${total}</td>`);
//   });

//   // Header
//   html.push('<tr style=\'background-color:lightgrey\'>');
//   executionReport.headers.forEach((header) => {
//     if (header.includes('|')) {
//       const keyDateUrl = header.split('|');
//       html.push(
//         `<th><a href="${keyDateUrl[2]}">${keyDateUrl[0]}</br>${keyDateUrl[1].split('T')[0]}</a></th>`
//       );
//     } else {
//       html.push(`<th>${header}</th>`);
//     }
//   });
//   html.push('</tr>');

//   const JIRA_TC_URL
//     = 'https://vision-web.atlassian.net/projects/GEM?selectedItem=com.atlassian.plugins.atlassian-connect-plugin:com.kanoah.test-manager__main-project-page#!/testCase/';

//   // Results
//   Object.keys(executionReport.testCaseKeyResults).forEach((testKey) => {
//     // TC Key
//     html.push(`<tr><td><a href='${JIRA_TC_URL}${testKey}'>${testKey}</a></td>`);
//     // TC Description
//     html.push(`<td>${executionReport.testCaseKeyResults[testKey].testCaseDescription}</td>`);
//     // TC Owner
//     html.push(`<td>${executionReport.testCaseKeyResults[testKey].testCasesOwner}</td>`);
//     // Results
//     Object.keys(executionReport.testCycleKeySummary).forEach((testCycleKey) => {
//       const result = executionReport.testCaseKeyResults[testKey].testCycleKeyResult[testCycleKey];
//       if (result) {
//         if (result === 'Pass') {
//           html.push(`<td align='center' style='background-color:#00FF00'>${result}</td>`);
//         } else if (result === 'Fail') {
//           html.push(`<td align='center' style='background-color:#FF0000'>${result}</td>`);
//         } else {
//           html.push(`<td>${result}</td>`);
//         }
//       } else {
//         html.push('<td>Not Run</td>');
//       }
//     });
//   });
//   html.push('</table></body></html>');

//   return html.join('');
// }
