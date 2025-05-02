import { TestCycleController } from '../test-management-tool/jira/zephyr-scale-manager/clients/TestCycleClient.js';

async function sampleZephyrScaleUsage() {
    const baseUrl = 'https://your-zephyr-scale-instance.com/api/v2'; // Replace with your actual base URL
    const auth  =   'YOUR_AUTH_TOKEN'; // Replace with your actual auth token
    const zephyrClient = new TestCycleController(baseUrl, auth);
    const response = await zephyrClient.getTestCycle('/test-cycles');
    console.log('Test Cycles:', response);
}

export default sampleZephyrScaleUsage;