import { ZephyrScaleClient } from '../test-management-tool/jira/zephyr-scale-manager/clients/ZephyrScaleClient.js';

async function sampleZephyrScaleUsage(): Promise<void> {
    const baseUrl = 'https://your-zephyr-scale-instance.com/api/v2'; // Replace with your actual base URL
    const auth  =   'YOUR_AUTH_TOKEN'; // Replace with your actual auth token
    const zephyrClient = new ZephyrScaleClient(baseUrl, auth);
    const response = await zephyrClient.get('/test-cycles');
    console.log('Test Cycles:', response);
}

export default sampleZephyrScaleUsage;