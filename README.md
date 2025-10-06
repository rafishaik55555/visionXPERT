# VisionX UI Test Automation Framework

[![Playwright](https://img.shields.io/badge/Playwright-1.55.0-green.svg)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-brightgreen.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-ISC-yellow.svg)](LICENSE)

A comprehensive end-to-end test automation framework for VisionX application built with Playwright and TypeScript, following the Page Object Model (POM) design pattern with advanced features including Allure reporting, Zephyr Scale integration, and CI/CD pipeline support.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Test Suites](#test-suites)
- [Reporting](#reporting)
- [CI/CD Integration](#cicd-integration)
- [Framework Architecture](#framework-architecture)
- [Coding Standards](#coding-standards)
- [Troubleshooting](#troubleshooting)
- [Best Practices](#best-practices)
- [Contributing](#contributing)

---

## 🎯 Overview

The VisionX UI Test Automation Framework is an enterprise-grade testing solution designed to ensure the quality and reliability of the VisionX healthcare management application. It provides comprehensive test coverage across multiple modules including patient management, invoicing, claims processing, appointments, and more.

### Purpose
- Automate regression testing for VisionX application
- Ensure consistent quality across releases
- Reduce manual testing effort
- Provide fast feedback on code changes
- Support continuous integration and deployment

---

## ✨ Key Features

### 🏗️ Architecture
- **Page Object Model (POM)**: Clean separation of test logic and page interactions
- **Fixture-based Design**: Reusable test fixtures for pages, helpers, and data
- **Base Test Framework**: Centralized test setup and teardown
- **Component-based Structure**: Modular components for reusable UI elements

### 🔧 Testing Capabilities
- **Multi-browser Support**: Chrome, Edge, Firefox, and WebKit
- **Parallel Execution**: Optimized worker allocation (75% of CPU cores)
- **API Testing**: Integrated API helpers for data setup
- **Visual Testing**: Screenshot capture on failures
- **Video Recording**: Automatic video recording for failed tests
- **Trace Collection**: Detailed execution traces for debugging

### 📊 Reporting & Integration
- **Allure Reports**: Rich, interactive test reports
- **JUnit XML**: Standard test result format
- **Zephyr Scale Integration**: Test management tool integration
- **Custom Metrics**: Test execution metrics collection
- **Step Logging**: Detailed step-by-step execution logs

### 🔄 CI/CD
- **GitHub Actions**: Automated test execution
- **Self-hosted Runners**: Dedicated QA infrastructure
- **ESLint Integration**: Code quality checks
- **Artifact Management**: Test results and reports storage

---

## 🛠️ Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Playwright** | 1.55.0 | Browser automation framework |
| **TypeScript** | 5.8.2 | Type-safe programming language |
| **Node.js** | 20.x | JavaScript runtime |
| **Allure** | 3.2.0 | Test reporting |
| **ESLint** | 9.21.0 | Code linting |
| **Faker.js** | 9.6.0 | Test data generation |
| **Winston** | 3.17.0 | Logging framework |
| **Dotenv** | 16.4.7 | Environment configuration |
| **Mailinator** | 1.0.6 | Email testing |

---

## 📁 Project Structure

### Detailed Folder Descriptions

#### `.github/workflows/`
Contains GitHub Actions workflow definitions for CI/CD automation.
- **eslint.yml**: Runs ESLint code quality checks on push and pull requests
- **test.yml**: Executes E2E tests on self-hosted runners
- **test-suite.yml**: Allows manual execution of specific test suites

#### `config/`
Environment-specific configuration files using dotenv pattern.
- Stores environment variables for different deployment environments
- Contains sensitive data (should be in .gitignore)
- Used to configure BASE_URL, credentials, and environment-specific settings

#### `environments/`
TypeScript configuration files for environment-specific settings.
- Contains structured configuration objects
- Includes API endpoints, user credentials, and module-specific settings
- Currently commented out in favor of environment variables

#### `src/components/`
Reusable UI component classes following component-based architecture.
- **BaseComponent.ts**: Base class for all components with common functionality
- **forms/**: Form-specific components like PatientFormComponent

#### `src/config/`
Configuration management classes for the framework.
- **ConfigManager.ts**: Centralized configuration management
- **PlatformConfig.ts**: Platform-specific configuration handling

#### `src/fixtures/`
Playwright test fixtures for dependency injection.
- **fixture.ts**: Main fixture file merging page, helper, and config fixtures
- **types/**: TypeScript type definitions for fixtures
  - **PageType.ts**: Type definitions for page object fixtures
  - **HelperType.ts**: Type definitions for helper fixtures
  - **patient.ts**: Patient data type definitions
  - **patientOptions.ts**: Patient options type definitions

#### `src/globals/`
Global setup and teardown scripts.
- **global-teardown/ZephyrScaleVisionX.ts**: Zephyr Scale test cycle management

#### `src/helpers/`
Helper utilities for common operations.
- **api/**: API helper classes for backend operations
  - **PatientApiHelper.ts**: Patient-related API operations
  - **types/CreatePatientObj.ts**: Patient creation object types
- **random-data-generator/RandomDataGenerator.ts**: Generates random test data using Faker.js

#### `src/hooks/`
Test hooks for setup and teardown.
- **BaseTest.ts**: Base test class extending Playwright fixtures with custom hooks
  - Sets default timeouts (60s for actions, 120s for navigation)
  - Manages browser context and page lifecycle
  - Provides expect assertions

#### `src/pages/`
Page Object Model (POM) classes organized by application modules.

**Structure**:
- Each page class represents a specific page or component
- Uses private readonly locators with descriptive names
- Implements async methods for page interactions
- Follows naming convention: `action_element_type` (e.g., `click_signIn_button`)

**Modules**:
- **claims/**: Claims processing pages (tracking, summary, remittance)
- **common/**: Shared components (header, navigation, dropdowns, modals)
- **home/dashboard/**: Dashboard and home pages
- **login/**: Authentication pages (login, password reset)
- **order/**: Order management pages (eyeglasses, contacts, frames)
- **patient/**: Patient management pages (search, view, appointments, invoices)
- **recall/**: Recall management pages
- **report/**: Reporting and analytics pages
- **settings/**: Application settings pages (organization, users, ordering)

#### `src/reporting/`
Custom reporting and metrics collection.
- **TestMetricsCollector.ts**: Collects and aggregates test execution metrics

#### `src/test-data/`
Test data management and factories.
- **factories/PatientDataFactory.ts**: Factory pattern for creating patient test data

#### `src/test-management-tool/`
Integration with test management tools.
- **jira/jira-manager/**: Jira API integration
  - **clients/JiraClient.ts**: Jira REST API client
  - **dtos/UserDto.ts**: Data transfer objects
  - **services/UserService.ts**: User management services
- **jira/zephyr-scale-manager/**: Zephyr Scale integration
  - **clients/ZephyrScaleClient.ts**: Zephyr Scale API client
  - **controllers/TestCyclesController.ts**: Test cycle management
  - **dtos/LinkDto.ts**: Link data transfer objects

#### `src/tests/`
Test specifications organized by type and module.

- **base/BaseE2ETest.ts**: Base class for E2E tests
- **resources/test-data/**: JSON test data files
  - **dashboard/**: Dashboard test data
  - **invoice/**: Invoice test data
  - **rx-order/**: Prescription order test data
- **shared-steps/PatientUiHelper.ts**: Reusable patient-related test steps
- **testsuites/**: Test suite organization
  - **claims/**: Claims module tests (5 test files)
  - **discount/**: Discount tests (2 test files)
  - **end-to-end/**: E2E workflow tests (12 test files)
  - **invoice/**: Invoice tests (17 test files)
  - **payments/**: Payment tests (10 test files)
  - **smoke/**: Smoke tests (7 test files)

#### `src/utilities/`
Utility functions and helpers.
- **ActionUtils.ts**: Common UI actions (click, type, wait, etc.)
- **constants.ts**: Application-wide constants
- **LocatorBuilder.ts**: Dynamic locator construction
- **SmartRetryHandler.ts**: Intelligent retry logic for flaky tests
- **VisualTestingHelper.ts**: Visual regression testing utilities
- **email-utils/Mailinator.ts**: Email testing with Mailinator API
- **logger-utils/**: Logging infrastructure
  - **Logger.ts**: Winston-based logging utility
  - **steps-logger/StepLoggerReporter.ts**: Step-by-step test logging
- **reader-utils/JsonReader.ts**: JSON file reading utility

#### Generated Directories
- **allure-results/**: Allure test results (auto-generated)
- **test-results/**: Playwright test results (auto-generated)
- **xml-reports/**: JUnit XML reports (auto-generated)

---

## 📋 Prerequisites

### System Requirements
- **Operating System**: Windows 10/11, macOS 10.15+, or Linux
- **RAM**: Minimum 8GB (16GB recommended)
- **Disk Space**: 5GB free space
- **Internet**: Stable internet connection

### Software Requirements
- **Node.js**: Version 20.x or higher
- **npm**: Version 9.x or higher (comes with Node.js)
- **Git**: Latest version
- **Visual Studio Code**: Recommended IDE

### Browser Requirements
The framework automatically installs the following browsers:
- Chromium (Chrome)
- Microsoft Edge
- Firefox
- WebKit (Safari)

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/VisionWebEng/visionx-ui-test-automation.git
cd visionx-ui-test-automation
```

### 2. Install Dependencies

```bash
npm install
```

This command installs all required packages including:
- Playwright and browser drivers
- TypeScript compiler
- Testing utilities
- Reporting tools
- Linting tools

### 3. Install Playwright Browsers

```bash
npx playwright install --with-deps
```

This installs all supported browsers and their system dependencies.

### 4. Verify Installation

```bash
npx playwright --version
```

Expected output: `Version 1.55.0`

---

## ⚙️ Configuration

### Environment Variables

The framework uses environment-specific configuration files located in the `config/` directory.

#### Create Environment Files

1. **Staging Environment** (`.env.staging`):
```env
BASE_URL=https://stg.visionx.solutions/
BROWSER_MODE=headless
TEST_ENV=staging
```

2. **Production Environment** (`.env.production`):
```env
BASE_URL=https://visionx.solutions/
BROWSER_MODE=headless
TEST_ENV=production
```

3. **Development Environment** (`.env.development`):
```env
BASE_URL=http://localhost:3000/
BROWSER_MODE=headed
TEST_ENV=development
```

#### Environment Variables Reference

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `BASE_URL` | Application base URL | - | Yes |
| `BROWSER_MODE` | Browser mode (headed/headless) | headless | No |
| `TEST_ENV` | Environment name | staging | No |
| `CI` | CI environment flag | false | No |
| `JSON_PATH` | Test data JSON path | undefined | No |
| `ZEPHYR_TESTCYCLE_NAME` | Zephyr test cycle name | Auto-generated | No |
| `ZEPYHR_TESTCYCLE_FOLDER_ID` | Zephyr folder ID | 22639031 | No |
| `ZEPHYR_TESTCYCLE_DESCRIPTION` | Test cycle description | - | No |

### Playwright Configuration

The main configuration is in `playwright.config.ts`:

#### Key Configuration Options

```typescript
{
  testDir: './src/tests/',           // Test directory
  fullyParallel: true,               // Parallel execution
  retries: 0,                        // Retry failed tests
  workers: 75% of CPU cores,         // Parallel workers
  timeout: 60000,                    // Action timeout (60s)
  navigationTimeout: 120000,         // Navigation timeout (120s)
  use: {
    baseURL: process.env.BASE_URL,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure'
  }
}
```

### Suite-Specific Configurations

The framework includes multiple configuration files for different test suites:

1. **playwright.smoke.config.js** - Smoke tests
2. **playwright.e2e.config.js** - End-to-end tests
3. **playwright.claims.config.js** - Claims module tests
4. **playwright.discount.config.js** - Discount tests
5. **playwright.invoice.config.js** - Invoice tests

### TypeScript Path Aliases

Configured in `tsconfig.json` for cleaner imports:

```typescript
{
  "@pages/*": ["src/pages/*"],
  "@fixtures/*": ["src/fixtures/*"],
  "@utilities/*": ["src/utilities/*"],
  "@helpers/*": ["src/helpers/*"],
  "@types/*": ["src/fixtures/types/*"],
  "@config/*": ["config/*"]
}
```

Usage example:
```typescript
import { LoginPage } from '@pages/login/LoginPage';
import { PatientApiHelper } from '@helpers/api/PatientApiHelper';
```

---

## 🏃 Running Tests

### Basic Commands

#### Run All Tests
```bash
npx playwright test
```

#### Run Specific Test Suite
```bash
# Smoke tests
npm run test:smoke

# E2E tests
npm run test:e2e

# Claims tests
npm run test:claims

# Discount tests
npm run test:discount

# Invoice tests
npm run test:invoice
```

#### Run Specific Test File
```bash
npx playwright test src/tests/testsuites/smoke/login-smoke.spec.ts
```

#### Run Tests with Specific Tag
```bash
npx playwright test --grep @smoke
```

#### Run Tests in Headed Mode
```bash
BROWSER_MODE=headed npx playwright test
```

#### Run Tests on Specific Browser
```bash
npx playwright test --project=chrome
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project=edge
```

#### Run Tests in Debug Mode
```bash
npx playwright test --debug
```

#### Run Tests with UI Mode
```bash
npx playwright test --ui
```

### Advanced Options

#### Run with Custom Workers
```bash
npx playwright test --workers=4
```

#### Run with Retries
```bash
npx playwright test --retries=2
```

#### Run Specific Test by Name
```bash
npx playwright test -g "should login successfully"
```

#### Run Tests and Update Snapshots
```bash
npx playwright test --update-snapshots
```

#### Run Tests with Trace
```bash
npx playwright test --trace on
```

---

## 📊 Test Suites

### 1. Smoke Test Suite (`smoke/`)

**Purpose**: Quick validation of critical functionality

**Test Files**:
- `appointment-smoke.spec.ts` - Appointment creation and management
- `dashboard-smoke.spec.ts` - Dashboard loading and widgets
- `login-smoke.spec.ts` - User authentication
- `logout-smoke.spec.ts` - User logout
- `patient-smoke.spec.ts` - Patient search and creation
- `rx-order-smoke.spec.ts` - Prescription order creation
- `user-management-smoke.spec.ts` - User management operations

**Execution Time**: ~5-10 minutes

**Run Command**:
```bash
npm run test:smoke
```

### 2. End-to-End Test Suite (`end-to-end/`)

**Purpose**: Complete business workflow validation

**Test Files**:
- `e2e-test-invoice.spec.ts` - Complete invoice workflow
- `e2e-test-payment.spec.ts` - Payment processing workflow
- `e2e-t55304-test-prepayment.spec.ts` - Pre-payment workflow
- `T45316-Adjustments.spec.ts` - Invoice adjustments
- `T45538-orders.spec.ts` - Order management workflow
- `T46537-e2e-invoice.spec.ts` - Extended invoice scenarios
- Transfer balance tests (T55429, T55455-T55459)

**Execution Time**: ~30-45 minutes

**Run Command**:
```bash
npm run test:e2e
```

### 3. Claims Test Suite (`claims/`)

**Purpose**: Claims processing and submission validation

**Test Files**:
- `claims-checkbalance-postremit-T55306.spec.ts`
- `claims-checklocation-T55371.spec.ts`
- `claims-CreateSecondaryClaimSubmit-T55487.spec.ts`
- `claims-SubmitElectronically-AfterEditing-T55430.spec.ts`
- `claims-SubmitElectronically-DropToPaper-T55476.spec.ts`

**Execution Time**: ~15-20 minutes

**Run Command**:
```bash
npm run test:claims
```

### 4. Invoice Test Suite (`invoice/`)

**Purpose**: Invoice creation, payment, and write-off validation

**Test Files**:
- Invoice creation tests (billed to insurance, patient, private pay)
- Write-off tests (full, partial, combined)
- Return and refund tests
- Payment application tests
- Responsibility transfer tests

**Execution Time**: ~25-35 minutes

**Run Command**:
```bash
npm run test:invoice
```

### 5. Payment Test Suite (`payments/`)

**Purpose**: Payment method and processing validation

**Test Files**:
- Cash payments (full and partial)
- Check payments (full and partial)
- Credit card payments (full and partial)
- Other payment methods
- Multiple payment methods
- Patient credit payments

**Execution Time**: ~15-20 minutes

### 6. Discount Test Suite (`discount/`)

**Purpose**: Discount application validation

**Test Files**:
- `discount-full-T55279.spec.ts` - Full discount application
- `discount-partial-T55281.spec.ts` - Partial discount application

**Execution Time**: ~5-10 minutes

**Run Command**:
```bash
npm run test:discount
```

---

## 📈 Reporting

### Allure Reports

#### Generate Allure Report

```bash
# Generate report from results
npx allure generate allure-results --clean

# Open report in browser
npx allure open allure-report
```

#### Allure Report Features
- Test execution timeline
- Test case details with steps
- Screenshots and videos
- Error stack traces
- Test history trends
- Categories and tags
- Environment information

### JUnit XML Reports

JUnit reports are automatically generated in `xml-reports/junit-results.xml`

#### View JUnit Report
```bash
cat xml-reports/junit-results.xml
```

### HTML Reports

Playwright generates HTML reports automatically:

```bash
npx playwright show-report
```

### Custom Metrics

The framework includes `TestMetricsCollector.ts` for custom metrics:
- Test execution time
- Pass/fail rates
- Browser-specific metrics
- Module-wise statistics

---

## 🔄 CI/CD Integration

### GitHub Actions Workflows

#### 1. ESLint Workflow (`.github/workflows/eslint.yml`)

**Purpose**: Code quality checks

**Triggers**:
- Push to main/develop branches
- Pull requests

**Steps**:
1. Checkout code
2. Setup Node.js
3. Install dependencies
4. Run ESLint

#### 2. Test Workflow (`.github/workflows/test.yml`)

**Purpose**: E2E test execution

**Triggers**:
- Manual workflow dispatch

**Configuration**:
- Runs on self-hosted QA runners
- Linux x64 architecture
- 60-minute timeout

**Steps**:
1. Checkout code
2. Setup Node.js 20
3. Install dependencies
4. Install Playwright browsers
5. Run E2E tests
6. Upload test artifacts

#### 3. Test Suite Workflow (`.github/workflows/test-suite.yml`)

**Purpose**: Specific test suite execution

**Features**:
- Configurable test suite selection
- Browser selection
- Environment selection
- Parallel execution

### Self-Hosted Runners

The framework uses self-hosted GitHub Actions runners with the label `qa`:

**Requirements**:
- Linux OS
- x64 architecture
- Docker support
- Sufficient resources (8GB RAM, 4 CPU cores)

### Artifact Management

Test artifacts are automatically uploaded after each test run:
- **playwright-report/**: HTML test reports
- **test-results/**: Test execution results
- **allure-results/**: Allure report data
- **blob-report/**: Binary report data

---

## 🏛️ Framework Architecture

### Design Patterns

#### 1. Page Object Model (POM)

The framework follows the Page Object Model pattern for better maintainability and reusability.

**Structure**:
```typescript
// Example: LoginPage.ts
export class LoginPage {
  private readonly page: Page;
  
  // Locators - descriptive names with action prefix
  private readonly input_username = "//input[@id='username']";
  private readonly input_password = "//input[@id='password']";
  private readonly click_signIn_button = "//button[text()='Sign In']";
  
  constructor(page: Page) {
    this.page = page;
  }
  
  // Actions - async methods with Promise<void> return type
  async enterUsername(username: string): Promise<void> {
    await this.page.locator(this.input_username).fill(username);
  }
  
  async enterPassword(password: string): Promise<void> {
    await this.page.locator(this.input_password).fill(password);
  }
  
  async clickSignIn(): Promise<void> {
    await this.page.locator(this.click_signIn_button).click();
  }
  
  // Composite actions
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickSignIn();
  }
  
  // Getters - for text extraction
  async getErrorMessage(): Promise<string> {
    return await this.page.locator("//div[@class='error']").textContent() || '';
  }
}
```

**Benefits**:
- Separation of test logic and page interactions
- Reusable page methods
- Easy maintenance when UI changes
- Better code organization
- Type safety with TypeScript

#### 2. Fixture Pattern

The framework uses Playwright's fixture pattern for dependency injection.

**Fixture Types**:

1. **Page Fixtures** (`src/fixtures/fixture.ts`):
```typescript
const pageFixtures = base.extend<PageType>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashBoardPage: async ({ page }, use) => {
    await use(new DashBoardPage(page));
  },
  patientSearchPage: async ({ page }, use) => {
    await use(new PatientSearchPage(page));
  }
});
```

2. **Helper Fixtures**:
```typescript
const testDataFixtures = base.extend<HelperType>({
  patientApiHelper: async ({ request }, use) => {
    await use(new PatientApiHelper(request));
  },
  randomDataGenerator: async ({}, use) => {
    await use(new RandomDataGenerator());
  },
  mailinator: async ({}, use) => {
    await use(new Mailinator());
  }
});
```

3. **Config Fixtures**:
```typescript
const configFixtures = base.extend<HelperType>({
  config: async ({}, use) => {
    const jsonPath = process.env.JSON_PATH || 'undefined';
    await use({ jsonPath });
  },
  jsonReader: async ({ config }, use) => {
    await use(new JsonReader(`${config.jsonPath}`));
  }
});
```

**Usage in Tests**:
```typescript
import { test, expect } from '@test-setup/BaseTest';

test.describe('Login Tests', { tag: '@smoke' }, () => {
  test('[T12345] Should login successfully', async ({ loginPage, dashBoardPage }) => {
    await test.step('Navigate to login page', async () => {
      await loginPage.navigate();
    });
    
    await test.step('Enter credentials and login', async () => {
      await loginPage.login('user@example.com', 'password');
    });
    
    await test.step('Verify dashboard is displayed', async () => {
      await expect(dashBoardPage.isVisible()).toBeTruthy();
    });
  });
});
```

#### 3. Base Test Pattern

**BaseTest.ts** provides centralized configuration:

```typescript
import { test as baseTest } from 'src/fixtures/fixture';
import { BrowserContext, Page, expect } from '@playwright/test';

type HookFixture = {
  context: BrowserContext;
  page: Page;
};

export const test = baseTest.extend<HookFixture>({
  context: async ({ browser }, use) => {
    const context = await browser.newContext();
    await use(context);
    await context.close();
  },

  page: async ({ context }, use) => {
    test.setTimeout(0); // No timeout for test
    const page = await context.newPage();
    page.setDefaultTimeout(60000); // 60s for actions
    page.setDefaultNavigationTimeout(120000); // 120s for navigation
    await use(page);
    await page.close();
  }
});

export { expect };
```

**Benefits**:
- Consistent timeout configuration
- Automatic browser context management
- Centralized page lifecycle management
- Easy to extend with custom hooks

#### 4. Factory Pattern

Used for test data generation:

```typescript
// PatientDataFactory.ts
export class PatientDataFactory {
  static createPatient(options?: Partial<Patient>): Patient {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      dateOfBirth: faker.date.past({ years: 50 }),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      ...options
    };
  }
  
  static createMultiplePatients(count: number): Patient[] {
    return Array.from({ length: count }, () => this.createPatient());
  }
}
```

### Component Architecture

#### Base Component

```typescript
// BaseComponent.ts
export class BaseComponent {
  protected readonly page: Page;
  
  constructor(page: Page) {
    this.page = page;
  }
  
  protected async waitForElement(locator: string, timeout = 30000): Promise<void> {
    await this.page.waitForSelector(locator, { timeout });
  }
  
  protected async clickElement(locator: string): Promise<void> {
    await this.page.locator(locator).click();
  }
  
  protected async fillElement(locator: string, value: string): Promise<void> {
    await this.page.locator(locator).fill(value);
  }
}
```

#### Reusable Components

```typescript
// PatientFormComponent.ts
export class PatientFormComponent extends BaseComponent {
  private readonly input_firstName = "//input[@name='firstName']";
  private readonly input_lastName = "//input[@name='lastName']";
  private readonly click_save_button = "//button[text()='Save']";
  
  async fillPatientForm(patient: Patient): Promise<void> {
    await this.fillElement(this.input_firstName, patient.firstName);
    await this.fillElement(this.input_lastName, patient.lastName);
    // ... more fields
  }
  
  async saveForm(): Promise<void> {
    await this.clickElement(this.click_save_button);
  }
}
```

### Test Organization

#### Test Structure

```typescript
import { test, expect } from '@test-setup/BaseTest';

test.describe('Feature Name', { tag: '@smoke' }, () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
  });
  
  test('[T12345] Test description', async ({ loginPage, patientSearchPage }) => {
    await test.step('Step 1: Description', async () => {
      // Test logic
    });
    
    await test.step('Step 2: Description', async () => {
      // Test logic
    });
    
    await test.step('Step 3: Verify result', async () => {
      // Assertions
    });
  });
  
  test.afterEach(async ({ page }) => {
    // Cleanup after each test
  });
});
```

---

## 📝 Coding Standards

### VisionX Automation Framework Standards

The framework follows specific coding standards defined in `.postqode/rules/playwright-visionx-automation-framework-standards.yaml`:

#### 1. Page Object Model Structure

**✅ DO:**
```typescript
export class PatientSearchPage {
  private readonly page: Page;
  
  // Locators with descriptive names
  private readonly input_firstName = "//input[@id='firstName']";
  private readonly click_search_button = "//button[text()='Search']";
  
  constructor(page: Page) {
    this.page = page;
  }
  
  // Async methods with Promise<void>
  async searchByFirstName(name: string): Promise<void> {
    await this.page.locator(this.input_firstName).fill(name);
    await this.page.locator(this.click_search_button).click();
  }
  
  // Text extraction with Promise<string>
  async getPatientName(): Promise<string> {
    return await this.page.locator("//div[@class='patient-name']").textContent() || '';
  }
}
```

**❌ DON'T:**
```typescript
// Don't use public locators
export class PatientSearchPage {
  public firstName = "//input[@id='firstName']"; // ❌
  
  // Don't use sync methods
  searchPatient(name: string) { // ❌ Missing async and Promise<void>
    this.page.locator(this.firstName).fill(name);
  }
}
```

#### 2. Locator Naming Convention

**Format**: `action_element_type`

**Examples**:
- `click_signIn_button`
- `input_username_field`
- `select_country_dropdown`
- `check_terms_checkbox`
- `get_errorMessage_text`

#### 3. Test Structure

**✅ DO:**
```typescript
import { test, expect } from '@test-setup/BaseTest';

test.describe('Patient Search', { tag: '@smoke' }, () => {
  test('[T12345] Should search patient by name', async ({ 
    loginPage, 
    patientSearchPage 
  }) => {
    await test.step('Login to application', async () => {
      await loginPage.login('user@example.com', 'password');
    });
    
    await test.step('Search for patient', async () => {
      await patientSearchPage.searchByFirstName('John');
    });
    
    await test.step('Verify search results', async () => {
      const patientName = await patientSearchPage.getPatientName();
      expect(patientName).toContain('John');
    });
  });
});
```

#### 4. Import Statements

**✅ DO:**
```typescript
import { test, expect } from '@test-setup/BaseTest';
import { LoginPage } from '@pages/login/LoginPage';
import { PatientApiHelper } from '@helpers/api/PatientApiHelper';
```

#### 5. XPath Selectors

**✅ DO:**
```typescript
private readonly click_signIn_button = "//button[text()='Sign In']";
private readonly input_username = "//input[@id='username']";
private readonly select_country = "//select[@name='country']";
```

**Prefer descriptive text matching over IDs when possible for better readability.**

#### 6. Error Handling

**✅ DO:**
```typescript
async searchPatient(name: string): Promise<void> {
  try {
    await this.page.locator(this.input_search).fill(name);
    await this.page.locator(this.click_search_button).click();
    await this.page.waitForSelector(this.get_results_table, { timeout: 10000 });
  } catch (error) {
    throw new Error(`Failed to search patient: ${error.message}`);
  }
}
```

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### 1. Installation Issues

**Problem**: `npm install` fails with dependency errors

**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install
```

**Problem**: Playwright browser installation fails

**Solutions**:
```bash
# Install with dependencies
npx playwright install --with-deps

# If still failing, install browsers individually
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

#### 2. Test Execution Issues

**Problem**: Tests timeout frequently

**Solutions**:
- Increase timeout in `playwright.config.ts`:
```typescript
use: {
  actionTimeout: 90000,  // Increase from 60000
  navigationTimeout: 180000  // Increase from 120000
}
```

- Or in specific tests:
```typescript
test.setTimeout(120000); // 2 minutes
```

**Problem**: Tests fail with "Element not found" errors

**Solutions**:
```typescript
// Add explicit waits
await page.waitForSelector(locator, { state: 'visible', timeout: 30000 });

// Use auto-waiting locators
await page.locator(locator).waitFor({ state: 'visible' });

// Add retry logic
await expect(page.locator(locator)).toBeVisible({ timeout: 30000 });
```

**Problem**: Parallel execution causes test failures

**Solutions**:
```bash
# Reduce number of workers
npx playwright test --workers=2

# Run tests serially
npx playwright test --workers=1
```

#### 3. Environment Issues

**Problem**: BASE_URL not set

**Solution**:
```bash
# Set environment variable before running tests
export BASE_URL=https://stg.visionx.solutions/
npx playwright test

# Or use .env file
echo "BASE_URL=https://stg.visionx.solutions/" > config/.env.staging
```

**Problem**: Tests work locally but fail in CI

**Solutions**:
- Ensure headless mode is enabled in CI
- Check browser dependencies are installed
- Verify environment variables are set in CI
- Review CI logs for specific errors

#### 4. Reporting Issues

**Problem**: Allure report not generating

**Solutions**:
```bash
# Install Allure command-line tool
npm install -g allure-commandline

# Generate report
npx allure generate allure-results --clean

# If still failing, check allure-results directory exists
ls -la allure-results/
```

**Problem**: Screenshots/videos not captured

**Solution**:
Verify configuration in `playwright.config.ts`:
```typescript
use: {
  screenshot: 'only-on-failure',  // or 'on'
  video: 'retain-on-failure',     // or 'on'
  trace: 'retain-on-failure'      // or 'on'
}
```

#### 5. TypeScript Issues

**Problem**: Import path errors

**Solutions**:
```bash
# Rebuild TypeScript
npx tsc --build

# Check tsconfig.json path mappings
# Ensure VS Code is using workspace TypeScript version
```

**Problem**: Type errors in tests

**Solutions**:
```typescript
// Ensure proper type imports
import { Page } from '@playwright/test';

// Use type assertions when necessary
const element = await page.locator(selector) as Locator;
```

#### 6. Debugging Tips

**Enable Debug Mode**:
```bash
# Run with debug flag
npx playwright test --debug

# Run with headed mode
BROWSER_MODE=headed npx playwright test

# Run with UI mode
npx playwright test --ui
```

**View Trace Files**:
```bash
# Open trace viewer
npx playwright show-trace trace.zip
```

**Enable Verbose Logging**:
```typescript
// In test file
test.use({ 
  trace: 'on',
  video: 'on',
  screenshot: 'on'
});
```

#### 7. Performance Issues

**Problem**: Tests running slowly

**Solutions**:
- Optimize selectors (use data-testid attributes)
- Reduce unnecessary waits
- Use API for test data setup instead of UI
- Increase worker count for parallel execution
- Use browser context reuse where appropriate

#### 8. Flaky Tests

**Problem**: Tests pass/fail intermittently

**Solutions**:
```typescript
// Add proper waits
await page.waitForLoadState('networkidle');

// Use auto-retrying assertions
await expect(page.locator(selector)).toBeVisible();

// Implement retry logic
test.describe.configure({ retries: 2 });

// Use SmartRetryHandler utility
import { SmartRetryHandler } from '@utilities/SmartRetryHandler';
```

### Getting Help

If you encounter issues not covered here:

1. **Check Playwright Documentation**: https://playwright.dev/docs/intro
2. **Review Test Logs**: Check console output and error messages
3. **Examine Screenshots/Videos**: Review failure artifacts
4. **Check GitHub Issues**: Search for similar issues
5. **Contact Team**: Reach out to the QA automation team

---

## 💡 Best Practices

### Test Writing Best Practices

#### 1. Test Independence
```typescript
// ✅ Each test should be independent
test('Test 1', async ({ page }) => {
  // Setup
  await setupTestData();
  
  // Test logic
  await performAction();
  
  // Cleanup
  await cleanupTestData();
});

// ❌ Don't depend on other tests
test('Test 2', async ({ page }) => {
  // Assumes Test 1 ran first - BAD!
});
```

#### 2. Use Page Objects
```typescript
// ✅ Use page objects for reusability
test('Login test', async ({ loginPage, dashBoardPage }) => {
  await loginPage.login('user@example.com', 'password');
  await expect(dashBoardPage.isVisible()).toBeTruthy();
});

// ❌ Don't write selectors directly in tests
test('Login test', async ({ page }) => {
  await page.locator('//input[@id="username"]').fill('user@example.com');
  // ... more direct selectors
});
```

#### 3. Use Descriptive Test Names
```typescript
// ✅ Clear and descriptive
test('[T12345] Should display error message when login with invalid credentials', async () => {});

// ❌ Vague
test('login test', async () => {});
```

#### 4. Use test.step for Better Reporting
```typescript
test('Complete workflow', async ({ page }) => {
  await test.step('Step 1: Login', async () => {
    // Login logic
  });
  
  await test.step('Step 2: Create patient', async () => {
    // Patient creation logic
  });
  
  await test.step('Step 3: Verify patient created', async () => {
    // Verification logic
  });
});
```

#### 5. Proper Assertions
```typescript
// ✅ Use auto-retrying assertions
await expect(page.locator(selector)).toBeVisible();
await expect(page.locator(selector)).toHaveText('Expected text');

// ❌ Don't use non-retrying assertions for UI
const isVisible = await page.locator(selector).isVisible();
expect(isVisible).toBe(true); // May fail due to timing
```

#### 6. Data-Driven Testing
```typescript
const testData = [
  { username: 'user1@example.com', password: 'pass1' },
  { username: 'user2@example.com', password: 'pass2' }
];

testData.forEach(({ username, password }) => {
  test(`Login with ${username}`, async ({ loginPage }) => {
    await loginPage.login(username, password);
  });
});
```

### Code Organization Best Practices

#### 1. Keep Page Objects Focused
- One page object per page/component
- Group related functionality
- Use helper methods for complex operations

#### 2. Use Constants
```typescript
// constants.ts
export const Constants = {
  TIMEOUT: {
    SHORT: 5000,
    MEDIUM: 30000,
    LONG: 60000
  },
  AUTOMATION_USER_AGENT: 'VisionX-Automation'
};
```

#### 3. Implement Proper Error Handling
```typescript
async performAction(): Promise<void> {
  try {
    await this.page.locator(this.selector).click();
  } catch (error) {
    throw new Error(`Failed to perform action: ${error.message}`);
  }
}
```

#### 4. Use TypeScript Interfaces
```typescript
interface Patient {
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  email: string;
}
```

### Performance Best Practices

#### 1. Use API for Test Data Setup
```typescript
// ✅ Use API to create test data
test('Test with patient', async ({ patientApiHelper }) => {
  const patient = await patientApiHelper.createPatient();
  // Test logic
});

// ❌ Don't use UI for test data setup
test('Test with patient', async ({ page }) => {
  // Navigate through UI to create patient - SLOW!
});
```

#### 2. Optimize Parallel Execution
```typescript
// Configure workers based on test type
// playwright.smoke.config.js - fewer workers for quick tests
workers: 2

// playwright.e2e.config.js - more workers for longer tests
workers: Math.floor(cpuCount * 0.75)
```

#### 3. Reuse Browser Contexts
```typescript
// For tests that don't need isolation
test.describe.configure({ mode: 'parallel' });
```

### Maintenance Best Practices

#### 1. Regular Updates
- Keep Playwright updated
- Update dependencies regularly
- Review and update deprecated code

#### 2. Code Reviews
- All test code should be reviewed
- Follow coding standards
- Ensure proper documentation

#### 3. Test Maintenance
- Remove obsolete tests
- Update tests when features change
- Refactor duplicated code

#### 4. Documentation
- Document complex test scenarios
- Keep README updated
- Add comments for non-obvious code

---

## 🤝 Contributing

### Getting Started

1. **Fork the Repository**
```bash
git clone https://github.com/YOUR_USERNAME/visionx-ui-test-automation.git
cd visionx-ui-test-automation
```

2. **Create a Feature Branch**
```bash
git checkout -b feature/your-feature-name
```

3. **Make Your Changes**
- Follow coding standards
- Write tests for new features
- Update documentation

4. **Run Tests Locally**
```bash
npm run test:smoke
npx playwright test
```

5. **Run Linter**
```bash
npx eslint . --fix
```

6. **Commit Your Changes**
```bash
git add .
git commit -m "feat: add new feature description"
```

7. **Push to Your Fork**
```bash
git push origin feature/your-feature-name
```

8. **Create Pull Request**
- Go to GitHub and create a pull request
- Provide clear description of changes
- Link related issues

### Commit Message Guidelines

Follow conventional commits format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples**:
```bash
feat(patient): add patient search by email functionality
fix(login): resolve timeout issue on slow networks
docs(readme): update installation instructions
test(invoice): add tests for partial payment scenarios
```

### Code Review Process

1. **Automated Checks**
   - ESLint must pass
   - All tests must pass
   - No merge conflicts

2. **Manual Review**
   - Code follows framework standards
   - Tests are comprehensive
   - Documentation is updated

3. **Approval**
   - At least one approval required
   - All comments addressed

### Reporting Issues

When reporting issues, include:

1. **Description**: Clear description of the issue
2. **Steps to Reproduce**: Detailed steps
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Screenshots/Videos**: If applicable
6. **Environment**: OS, Node version, browser
7. **Logs**: Relevant error logs

### Feature Requests

For feature requests, provide:

1. **Use Case**: Why is this needed?
2. **Proposed Solution**: How should it work?
3. **Alternatives**: Other approaches considered
4. **Additional Context**: Any other relevant information

---

## 📄 License

This project is licensed under the ISC License.

---

## 📞 Contact

For questions or support:

- **Repository**: https://github.com/VisionWebEng/visionx-ui-test-automation
- **Issues**: https://github.com/VisionWebEng/visionx-ui-test-automation/issues

---

## 🙏 Acknowledgments

- Playwright Team for the excellent testing framework
- VisionX Development Team for application support
- QA Team for continuous feedback and improvements

---

**Last Updated**: January 2025

**Version**: 1.0.0
