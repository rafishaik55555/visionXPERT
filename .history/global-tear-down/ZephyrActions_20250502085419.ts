import { TestCycleController } from '../test-management-tool/jira/zephyr-scale-manager/controllers/TestCycleController';

async function sampleZephyrScaleUsage() {
    const baseUrl = 'https://your-zephyr-scale-instance.com/api/v2'; // Replace with your actual base URL
    const auth  =   'YOUR_AUTH_TOKEN'; // Replace with your actual auth token
    const zephyrClient = new TestCycleController(baseUrl, auth);
    const response = await zephyrClient.getTestCycle('/testcycles'); // Example for getting all test cycles
    // const response = await zephyrClient.getTestCycleById('test-cycle-id'); // Example for getting a test cycle by ID
    console.log('Test Cycles:', await response);
}

export default sampleZephyrScaleUsage;