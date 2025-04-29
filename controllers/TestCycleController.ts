import { TestCycleService } from '../services/TestCycleService';

export class TestCycleController {
  private readonly testCycleService: TestCycleService;

  constructor(baseUrl: string, authToken: string) {
    this.testCycleService = new TestCycleService(baseUrl, authToken);
  }

  async createTestCycle(name: string, projectKey: string, description?: string) {
    try {
      const testCycle = await this.testCycleService.createTestCycle({ name, projectKey, description });
      console.log('Test Cycle Created:', testCycle);
      return testCycle;
    } catch (error) {
      console.error('Error creating test cycle:', error);
      throw error;
    }
  }

  async getTestCycleById(id: string) {
    try {
      const testCycle = await this.testCycleService.getTestCycleById(id);
      console.log('Test Cycle Details:', testCycle);
      return testCycle;
    } catch (error) {
      console.error('Error fetching test cycle:', error);
      throw error;
    }
  }

  async deleteTestCycle(id: string) {
    try {
      await this.testCycleService.deleteTestCycle(id);
      console.log('Test Cycle Deleted:', id);
    } catch (error) {
      console.error('Error deleting test cycle:', error);
      throw error;
    }
  }
}
