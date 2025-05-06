import { TestCycleService } from '../test-management-tool/jira/zephyr-scale-manager/services/TestCycleService';

async function sampleZephyrScaleUsage() {
    //const baseUrl = 'https://api.zephyrscale.smartbear.com/v2'; // Replace with your actual base URL
    const auth  =   'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjb250ZXh0Ijp7ImJhc2VVcmwiOiJodHRwczovL3Zpc2lvbi13ZWIuYXRsYXNzaWFuLm5ldCIsInVzZXIiOnsiYWNjb3VudElkIjoiNWRkZDkzZGQzMzg0NzIwZDE4NzkzOWYxIiwidG9rZW5JZCI6IjM3NTdlN2EyLTc0MzItNGM5MC05ZTRhLWI1YWExNjdhM2UyNCJ9fSwiaXNzIjoiY29tLmthbm9haC50ZXN0LW1hbmFnZXIiLCJzdWIiOiI2N2UzZjliMS04OGM1LTMxYTctOTdmNC03NDIwN2ZkNmQ5ZjUiLCJleHAiOjE3NzEwNzQ0MDUsImlhdCI6MTczOTUzODQwNX0.T3xFidfZ_EdGRIM4E2M1bySC4Crk3lgix7KsE4r5YZY'; // Replace with your actual auth token
    const testCycleService = new TestCycleService(auth);
    const response = await testCycleService.getTestCycles({
        projectKey: 'GEM',
        folderId: 13704643,
        startAt: 0,
        maxResults: 10
    });

    // const response = await zephyrClient.getTestCycleById('test-cycle-id'); // Example for getting a test cycle by ID
    console.log('Test Cycles:', JSON.stringify(response, null, 2)); // Pretty print the response
    //const startAt = response.total > response,maxResults ? response.total - response.maxResults : 0;
}

export default sampleZephyrScaleUsage;