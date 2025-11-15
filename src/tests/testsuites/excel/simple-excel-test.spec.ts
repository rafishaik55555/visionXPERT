import { test, expect } from '@test-setup/BaseTest';

test.describe('Simple Excel Test', { tag: '@excel-test' }, () => {
  test('Basic XLSX library test', async () => {
    await test.step('Test XLSX import', async () => {
      try {
        const XLSX = await import('xlsx');
        console.log('XLSX imported successfully');
        console.log('XLSX version:', XLSX.version);

        // Test basic functionality
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.json_to_sheet([{ name: 'test', value: 1 }]);
        XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

        console.log('XLSX basic functionality works');
        expect(true).toBe(true);
      } catch (error) {
        console.error('XLSX import failed:', error);
        throw error;
      }
    });
  });
});
