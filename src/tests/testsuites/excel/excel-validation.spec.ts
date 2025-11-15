import { ExcelDataFactory } from '../../../test-data/factories/ExcelDataFactory';
import { test, expect } from '@test-setup/BaseTest';

test.describe('Excel Data Factory Validation', { tag: '@excel-validation' }, () => {
  test('Validate Excel setup and data loading', async () => {
    await test.step('Configure Excel data source', async () => {
      ExcelDataFactory.configure({
        filePath: 'excel/test-data.xlsx',
        environment: 'UAT'
      });
    });

    await test.step('Validate Excel file exists and is readable', async () => {
      const validation = ExcelDataFactory.validateExcelFile();
      console.log('Validation result:', validation);
      expect(validation.isValid).toBe(true);
    });

    await test.step('Load patient data for claims scenario', async () => {
      const patientData = ExcelDataFactory.createPatientForScenario('claims');
      console.log('Patient data loaded:', {
        name: `${patientData.personalInfo.firstName} ${patientData.personalInfo.lastName}`,
        scenario: patientData.metadata.testId
      });

      expect(patientData.personalInfo.firstName).toBeTruthy();
      expect(patientData.personalInfo.lastName).toBeTruthy();
    });

    await test.step('Load insurance data', async () => {
      const insuranceData = ExcelDataFactory.getInsuranceCarrier('Primary');
      console.log('Insurance data loaded:', insuranceData.carrierName);
      expect(insuranceData.carrierName).toBeTruthy();
    });

    await test.step('Load service data', async () => {
      const services = ExcelDataFactory.getServices('professional');
      console.log('Services loaded:', services.length);
      expect(services.length).toBeGreaterThan(0);
    });

    await test.step('Load complete test data', async () => {
      const completeData = ExcelDataFactory.createCompleteTestData('claims');
      console.log('Complete test data structure:', {
        hasPatient: !!completeData.patient,
        hasInsurance: !!completeData.insurance,
        hasService: !!completeData.service
      });

      expect(completeData.patient).toBeTruthy();
      expect(completeData.insurance).toBeTruthy();
      expect(completeData.service).toBeTruthy();
    });
  });
});
