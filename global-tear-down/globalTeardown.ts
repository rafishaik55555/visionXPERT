import { DashBoardClient } from '../test-management-tool/jira/jira-manager/clients/DashBoardClient';

// this global teardown is for is for testing purposes only. will be removed this in the future
async function globalTeardown() {
  const jiraUrl = 'https://vision-web.atlassian.net';
  const username = 'ibrahim.reyes@essilor.com';
  const password = 'ATATT3xFfGF0IIUqYxrbcBf0T-Dgbqq3ZHoTAv7MR8ZJ4uQd3fSK6XsiZk3yYW0X5qBJZDSA9oi-O9U72CKA8yy-eeYtxvIV-ImNFv95UkPTZIFTZKqToMUBLOlrv4Th1RU4pMbyE9qzp7vjo-vz0Et0Xn7-u331k5-skw7yeV1NCEY8cvcBGvQ=0B034DCC';
  const dashboardName = 'VisionX Test Automation Dashboard';
  const gadgetTitle = 'Zephyr - Test Execution - Test execution results by test cycle'; // Replace with the actual title of the gadget you want to capture

  const client = new DashBoardClient(jiraUrl, username, password, dashboardName, gadgetTitle);
  await client.captureGadgetImage();
}

export default globalTeardown;
