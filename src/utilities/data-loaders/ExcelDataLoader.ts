import * as XLSX from 'xlsx';
import * as path from 'path';
import * as fs from 'fs';

export interface ExcelDataLoaderConfig {
  filePath: string;
  environment?: string;
}

export interface PatientExcelData {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  sex: 'Male' | 'Female' | 'Other';
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  email: string;
  scenario: string;
  insuranceCarrier?: string;
  insuranceId?: string;
  testCaseId?: string;
  notes?: string;
}

export interface InsuranceExcelData {
  carrierName: string;
  carrierType: 'Primary' | 'Secondary';
  environment: string;
  active: boolean;
  memberId?: string;
  groupNumber?: string;
  notes?: string;
}

export interface ServiceExcelData {
  serviceCode: string;
  serviceName: string;
  provider: string;
  price: number;
  category: string;
  environment: string;
  active: boolean;
}

export class ExcelDataLoader {
  private static cache: Map<string, any> = new Map();

  /**
   * Load patient data from Excel file
   * @param config Configuration for Excel file path
   * @param sheetName Name of the sheet containing patient data
   * @returns Array of patient data
   */
  static loadPatientData(config: ExcelDataLoaderConfig, sheetName: string = 'Patients'): PatientExcelData[] {
    const cacheKey = `${config.filePath}_${sheetName}`;

    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      const fullPath = this.resolveFilePath(config.filePath);
      const workbook = XLSX.readFile(fullPath);

      if (!workbook.SheetNames.includes(sheetName)) {
        throw new Error(`Sheet "${sheetName}" not found in Excel file. Available sheets: ${workbook.SheetNames.join(', ')}`);
      }

      const worksheet = workbook.Sheets[sheetName];
      const rawData = XLSX.utils.sheet_to_json(worksheet) as any[];

      const patientData = rawData.map(row => this.mapToPatientData(row));

      // Filter by environment if specified
      const filteredData = config.environment
        ? patientData.filter(patient => !patient.testCaseId || patient.testCaseId.includes(config.environment!))
        : patientData;

      this.cache.set(cacheKey, filteredData);
      return filteredData;
    } catch (error) {
      throw new Error(`Failed to load patient data from Excel: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Load insurance carrier data from Excel file
   * @param config Configuration for Excel file path
   * @param sheetName Name of the sheet containing insurance data
   * @returns Array of insurance data
   */
  static loadInsuranceData(config: ExcelDataLoaderConfig, sheetName: string = 'Insurance'): InsuranceExcelData[] {
    const cacheKey = `${config.filePath}_${sheetName}`;

    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      const fullPath = this.resolveFilePath(config.filePath);
      const workbook = XLSX.readFile(fullPath);

      if (!workbook.SheetNames.includes(sheetName)) {
        throw new Error(`Sheet "${sheetName}" not found in Excel file. Available sheets: ${workbook.SheetNames.join(', ')}`);
      }

      const worksheet = workbook.Sheets[sheetName];
      const rawData = XLSX.utils.sheet_to_json(worksheet) as any[];

      const insuranceData = rawData.map(row => this.mapToInsuranceData(row));

      // Filter by environment and active status
      const filteredData = insuranceData.filter(insurance =>
        insurance.active
        && (!config.environment || insurance.environment === config.environment || insurance.environment === 'ALL')
      );

      this.cache.set(cacheKey, filteredData);
      return filteredData;
    } catch (error) {
      throw new Error(`Failed to load insurance data from Excel: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Load service/procedure data from Excel file
   * @param config Configuration for Excel file path
   * @param sheetName Name of the sheet containing service data
   * @returns Array of service data
   */
  static loadServiceData(config: ExcelDataLoaderConfig, sheetName: string = 'Services'): ServiceExcelData[] {
    const cacheKey = `${config.filePath}_${sheetName}`;

    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      const fullPath = this.resolveFilePath(config.filePath);
      const workbook = XLSX.readFile(fullPath);

      if (!workbook.SheetNames.includes(sheetName)) {
        throw new Error(`Sheet "${sheetName}" not found in Excel file. Available sheets: ${workbook.SheetNames.join(', ')}`);
      }

      const worksheet = workbook.Sheets[sheetName];
      const rawData = XLSX.utils.sheet_to_json(worksheet) as any[];

      const serviceData = rawData.map(row => this.mapToServiceData(row));

      // Filter by environment and active status
      const filteredData = serviceData.filter(service =>
        service.active
        && (!config.environment || service.environment === config.environment || service.environment === 'ALL')
      );

      this.cache.set(cacheKey, filteredData);
      return filteredData;
    } catch (error) {
      throw new Error(`Failed to load service data from Excel: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get patient data for specific scenario
   * @param config Excel configuration
   * @param scenario Test scenario (e.g., 'insurance', 'selfpay', 'claims')
   * @param sheetName Sheet name containing patient data
   * @returns Single patient data matching the scenario
   */
  static getPatientForScenario(config: ExcelDataLoaderConfig, scenario: string, sheetName: string = 'Patients'): PatientExcelData | null {
    const patients = this.loadPatientData(config, sheetName);
    return patients.find(patient => patient.scenario.toLowerCase() === scenario.toLowerCase()) || null;
  }

  /**
   * Get insurance carrier by type
   * @param config Excel configuration
   * @param carrierType Primary or Secondary
   * @param sheetName Sheet name containing insurance data
   * @returns Insurance carrier data
   */
  static getInsuranceByType(config: ExcelDataLoaderConfig, carrierType: 'Primary' | 'Secondary', sheetName: string = 'Insurance'): InsuranceExcelData | null {
    const insurances = this.loadInsuranceData(config, sheetName);
    return insurances.find(insurance => insurance.carrierType === carrierType) || null;
  }

  /**
   * Clear cache for specific file or all files
   * @param filePath Optional specific file path to clear from cache
   */
  static clearCache(filePath?: string): void {
    if (filePath) {
      const keysToDelete = Array.from(this.cache.keys()).filter(key => key.startsWith(filePath));
      keysToDelete.forEach(key => this.cache.delete(key));
    } else {
      this.cache.clear();
    }
  }

  private static resolveFilePath(filePath: string): string {
    if (path.isAbsolute(filePath)) {
      return filePath;
    }

    // Try relative to project root
    const projectRoot = process.cwd();
    let fullPath = path.join(projectRoot, filePath);

    if (fs.existsSync(fullPath)) {
      return fullPath;
    }

    // Try relative to test-data folder
    fullPath = path.join(projectRoot, 'src', 'test-data', filePath);

    if (fs.existsSync(fullPath)) {
      return fullPath;
    }

    throw new Error(`Excel file not found: ${filePath}`);
  }

  private static mapToPatientData(row: any): PatientExcelData {
    return {
      firstName: row['First Name'] || row['firstName'] || '',
      lastName: row['Last Name'] || row['lastName'] || '',
      dateOfBirth: row['Date of Birth'] || row['dateOfBirth'] || row['DOB'] || '',
      sex: row['Sex'] || row['Gender'] || row['sex'] || 'Other',
      street: row['Street'] || row['Address'] || row['street'] || '',
      city: row['City'] || row['city'] || '',
      state: row['State'] || row['state'] || '',
      zipCode: row['Zip Code'] || row['zipCode'] || row['ZIP'] || '',
      phone: row['Phone'] || row['phone'] || '',
      email: row['Email'] || row['email'] || '',
      scenario: row['Scenario'] || row['scenario'] || row['Test Scenario'] || '',
      insuranceCarrier: row['Insurance Carrier'] || row['insuranceCarrier'] || '',
      insuranceId: row['Insurance ID'] || row['insuranceId'] || '',
      testCaseId: row['Test Case ID'] || row['testCaseId'] || '',
      notes: row['Notes'] || row['notes'] || ''
    };
  }

  private static mapToInsuranceData(row: any): InsuranceExcelData {
    return {
      carrierName: row['Carrier Name'] || row['carrierName'] || '',
      carrierType: row['Carrier Type'] || row['carrierType'] || 'Primary',
      environment: row['Environment'] || row['environment'] || 'ALL',
      active: this.parseBoolean(row['Active'] || row['active'] || true),
      memberId: row['Member ID'] || row['memberId'] || '',
      groupNumber: row['Group Number'] || row['groupNumber'] || '',
      notes: row['Notes'] || row['notes'] || ''
    };
  }

  private static mapToServiceData(row: any): ServiceExcelData {
    return {
      serviceCode: row['Service Code'] || row['serviceCode'] || '',
      serviceName: row['Service Name'] || row['serviceName'] || '',
      provider: row['Provider'] || row['provider'] || '',
      price: parseFloat(row['Price'] || row['price'] || '0'),
      category: row['Category'] || row['category'] || '',
      environment: row['Environment'] || row['environment'] || 'ALL',
      active: this.parseBoolean(row['Active'] || row['active'] || true)
    };
  }

  private static parseBoolean(value: any): boolean {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
      return value.toLowerCase() === 'true' || value.toLowerCase() === 'yes' || value === '1';
    }
    return Boolean(value);
  }
}
