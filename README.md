#  VisionX Playwright TypeScript Framework

## 🛠️ Tech Stack

| Tool                                                                                     | Description                                                  |
|------------------------------------------------------------------------------------------|--------------------------------------------------------------|
| [@stylistic/eslint-plugin](https://www.npmjs.com/package/@stylistic/eslint-plugin)       | Stylistic formatting rules for ESLint                        |
| [@types/node](https://www.npmjs.com/package/@types/node)                                 | TypeScript definitions for Node.js                           |
| [@typescript-eslint/eslint-plugin](https://www.npmjs.com/package/@typescript-eslint/eslint-plugin) | ESLint plugin for TypeScript                                 |
| [@typescript-eslint/parser](https://www.npmjs.com/package/@typescript-eslint/parser)     | Parser for TypeScript-specific linting rules                 |
| [allure-playwright](https://www.npmjs.com/package/allure-playwright)                     | Allure framework integration for Playwright Test framework   |
| [dotenv](https://www.npmjs.com/package/dotenv)                                           | Loads environment variables from a `.env` file into `process.env` |
| [ESLint](https://www.npmjs.com/package/eslint)                                           | A tool for identifying and reporting on patterns in JavaScript |
| [eslint-plugin-import](https://www.npmjs.com/package/eslint-plugin-import)               | ESLint plugin with rules that help validate proper imports   |
| [eslint-plugin-playwright](https://www.npmjs.com/package/eslint-plugin-playwright)       | ESLint plugin for Playwright tests                           |
| [lint-staged](https://www.npmjs.com/package/lint-staged)                                 | Run linters on git staged files                              |
| [Playwright](https://www.npmjs.com/package/@playwright/test)                             | A framework for Web Testing and Automation                   |
| [TypeScript](https://www.npmjs.com/package/typescript)                                   | A typed superset of JavaScript                               |
| [xlsx](https://www.npmjs.com/package/xlsx)                                               | Library to parse and write Excel files                       |

## ⚙️ Setup Instructions

### Clone the project

```bash
git https://github.com/VisionWebEng/visionx-ui-test-automation.git
cd visionx-ui-test-automation
```

### Install dependencies

```bash
npm install
```

### Install playwright browsers

```bash
npx playwright install --with-deps
```

### Create .env File

Create a `.env` file in the project root directory to securely store project secrets and configuration variables. This file will be used to define key-value pairs for various parameters required by the project. Add the following properties to the `.env` file:

| Parameter  | Description                  | Example Value         |
|------------|------------------------------|-----------------------|
| BASE_URL   | The base URL for the application | "https://stg.visionx.solutions" |


## 🏃‍♂️ Running Tests

Run tests:

```bash
npx playwright test
```

Run the test with UI mode:

```bash
npx playwright test --ui
```

How to Run a Specific Test 

bash
$env:TEST_ENV="{env}"; npx playwright test src/tests/testsuites/{Test Suite Folder}.{TestName}.spec.ts --project={browser}} --headed --workers=1
💡Sample:
TEST_ENV="uat" →Define what environment to use

patientcredit.spec.ts → This is a sample test file you're running.

--project=chrome → The test will run in the Chrome browser.

--headed → The browser will open up so you can watch the test happen.

--workers=1 → The test will run one at a time, not in parallel, to avoid issues

## 📊 Viewing Test Results

### Install Allure Commandline To View Test results

#### For Windows:

Follow the instructions [here](https://scoop.sh/) to install Scoop.<br>
Run the following command to install Allure using Scoop:

```bash
scoop install allure
```

#### For Mac:

```bash
brew install allure
```

### View Results Locally:

```bash
allure serve allure-results
```

## ℹ️  View Help And Other CLI Options

```bash
npx playwright test --help
```