# GitHub Actions CI/CD Guide for Playwright Test Automation

This comprehensive guide provides **line-by-line explanations** of GitHub Actions workflows for running Playwright tests with ESLint code quality checks. Every configuration is explained clearly so anyone can understand, implement, modify, and extend the CI/CD pipeline using **Azure self-hosted runners**.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Azure Self-Hosted Runner Setup](#azure-self-hosted-runner-setup)
3. [Current Workflow Architecture](#current-workflow-architecture)
4. [Creating New GitHub Actions Workflows](#creating-new-github-actions-workflows)
5. [Workflow Examples with Detailed Explanations](#workflow-examples-with-detailed-explanations)
   - [Smoke Tests Workflow](#smoke-tests-workflow)
   - [E2E Tests Workflow](#e2e-tests-workflow)
   - [Claims Tests Workflow](#claims-tests-workflow)
6. [Package.json Scripts Explained](#packagejson-scripts-explained)
7. [Troubleshooting Common Issues](#troubleshooting-common-issues)
8. [Extending the Workflows](#extending-the-workflows)

---

## Prerequisites

Before implementing these workflows, ensure you have:

1. **GitHub Repository** with your Playwright test automation code
2. **Azure Self-Hosted Runners** configured with labels `azupr-prd2` or `azupr-reg1`
3. **Node.js 20+** installed on your runner machines
4. **Playwright** project with test suites configured
5. **package.json** with test scripts defined (test:smoke, test:e2e, test:claims, etc.)

---

## Azure Self-Hosted Runner Setup

### Why Azure Self-Hosted Runners?

Azure self-hosted runners provide:
- **Faster execution** - No cold starts, persistent caching, pre-installed dependencies
- **Cost savings** - No GitHub Actions minutes consumed
- **Custom environment** - Specific OS, tools, network access to internal resources
- **Better control** - Dedicated resources, predictable performance
- **Security** - Tests run within your Azure infrastructure

### Runner Labels Explained

We use two Azure runner labels based on test duration and resource requirements:

| Runner Label | Purpose | Use For | Timeout |
|-------------|---------|---------|---------|
| **azupr-prd2** | Quick tests | Smoke tests, E2E tests | 30-60 min |
| **azupr-reg1** | Long-running tests | Claims, Invoice, Discount tests | 60+ min |

### Setting Up Azure Self-Hosted Runners

#### Step 1: Navigate to Repository Settings

1. Go to your GitHub repository
2. Click **Settings** → **Actions** → **Runners**
3. Click **New self-hosted runner**

#### Step 2: Install Runner on Azure VM

Follow GitHub's instructions for your OS. For Linux (Ubuntu):

```bash
# Create a folder for the runner
mkdir actions-runner && cd actions-runner

# Download the latest runner package
curl -o actions-runner-linux-x64-2.319.1.tar.gz -L \
  https://github.com/actions/runner/releases/download/v2.319.1/actions-runner-linux-x64-2.319.1.tar.gz

# Extract the installer
tar xzf ./actions-runner-linux-x64-2.319.1.tar.gz

# Configure the runner
./config.sh --url https://github.com/YOUR-ORG/YOUR-REPO --token YOUR-TOKEN

# When prompted for labels, enter one of:
# For quick tests runner: azupr-prd2,Linux,X64
# For long tests runner: azupr-reg1,Linux,X64
```

**Important:** The runner label you choose determines which workflows can use this runner.

#### Step 3: Install Runner as a Service

```bash
# Install the service (runs runner automatically on boot)
sudo ./svc.sh install

# Start the service
sudo ./svc.sh start

# Check status (should show "active (running)")
sudo ./svc.sh status
```

#### Step 4: Verify Runner Labels

In GitHub **Settings → Actions → Runners**, you should see your runner with labels:
- `self-hosted` (automatically added)
- `Linux` (automatically added)
- `X64` (automatically added)
- `azupr-prd2` or `azupr-reg1` (your custom label)

#### Step 5: Install Required Dependencies on Runner

```bash
# Install Node.js 20 (LTS version)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Playwright system dependencies (browsers, fonts, libraries)
npx playwright install-deps

# Verify installations
node --version  # Should show v20.x.x
npm --version   # Should show 10.x.x
npx playwright --version  # Should show 1.x.x
```

#### Step 6: Test Runner Connectivity

```bash
# Check if runner is listening for jobs
sudo ./svc.sh status

# Expected output:
# ● actions.runner.YOUR-ORG-YOUR-REPO.RUNNER-NAME.service - GitHub Actions Runner
#    Loaded: loaded
#    Active: active (running)
```

---

## Current Workflow Architecture

Our CI/CD pipeline uses **5 separate workflow files**, each dedicated to a specific test suite:

| Workflow File | Test Suite | Runner | Timeout | Triggers |
|--------------|------------|--------|---------|----------|
| `smoke-tests.yml` | Smoke tests | azupr-prd2 | 30 min | Manual, Push, PR |
| `e2e-tests.yml` | E2E tests | azupr-prd2 | 60 min | Manual, Push, PR |
| `claims-tests.yml` | Claims tests | azupr-reg1 | 60 min | Manual, Push, PR |
| `invoice-tests.yml` | Invoice tests | azupr-reg1 | 60 min | Manual, Push, PR |
| `discount-tests.yml` | Discount tests | azupr-reg1 | 60 min | Manual, Push, PR |

### Why Separate Workflows?

1. **Clarity** - Each workflow has a single, clear purpose
2. **Flexibility** - Run specific test suites independently
3. **Performance** - Parallel execution across multiple runners
4. **Maintenance** - Easier to update individual workflows
5. **Monitoring** - Clear visibility into which suite failed

### Workflow Trigger Strategy

Each workflow can be triggered in three ways:

1. **Manual (workflow_dispatch)** - Click "Run workflow" button in GitHub Actions
2. **Push** - Automatically runs when code is pushed to main/develop branches
3. **Pull Request** - Automatically runs when PR is created/updated

---

## Creating New GitHub Actions Workflows

Follow these **exact steps** to create a new GitHub Actions workflow for a new test suite.

### Step-by-Step Workflow Creation Guide

#### Step 1: Create Workflow File

1. Navigate to your repository's `.github/workflows/` directory
2. Create a new file: `<suite-name>-tests.yml` (e.g., `payment-tests.yml`)
3. Use the template below as your starting point

#### Step 2: Choose the Right Runner

**Decision Matrix:**

| Test Characteristics | Use Runner | Timeout |
|---------------------|------------|---------|
| Quick tests (< 30 min) | azupr-prd2 | 30 min |
| Standard tests (30-60 min) | azupr-prd2 | 60 min |
| Long tests (> 60 min) | azupr-reg1 | 90 min |
| Resource-intensive tests | azupr-reg1 | 90 min |

#### Step 3: Workflow Template

Copy this template and customize the marked sections:

```yaml
# ============================================
# SECTION 1: WORKFLOW METADATA
# ============================================
name: Payment Tests  # ← CHANGE: Your test suite name
run-name: Payment Tests - ${{ github.event.inputs.environment }}

# ============================================
# SECTION 2: SECURITY PERMISSIONS
# ============================================
permissions:
  contents: read  # Read-only access to repository code

# ============================================
# SECTION 3: TRIGGER CONFIGURATION
# ============================================
on:
  # Manual trigger with environment selection
  workflow_dispatch:
    inputs:
      environment:
        description: 'Environment to run tests against'
        required: true
        default: 'QA'
        type: choice
        options:
          - QA
          - DEV
          - PP1
          - PP2
          - UAT
  
  # Automatic trigger on push to main/develop
  push:
    branches:
      - main
      - develop
    paths:  # ← CHANGE: Paths relevant to your test suite
      - 'src/tests/testsuites/payment/**'
      - 'src/pages/**'
      - 'playwright.payment.config.js'  # ← CHANGE: Your config file
      - 'package.json'
  
  # Automatic trigger on pull requests
  pull_request:
    branches:
      - main
      - develop
    paths:  # ← CHANGE: Same paths as push trigger
      - 'src/tests/testsuites/payment/**'
      - 'src/pages/**'
      - 'playwright.payment.config.js'
      - 'package.json'

# ============================================
# SECTION 4: CONCURRENCY CONTROL
# ============================================
concurrency:
  group: payment-tests-${{ github.ref }}  # ← CHANGE: Use your suite name
  cancel-in-progress: true  # Cancel old runs when new one starts

# ============================================
# SECTION 5: JOB DEFINITION
# ============================================
jobs:
  test:
    name: Payment Tests  # ← CHANGE: Your test suite name
    runs-on: [self-hosted, Linux, X64, azupr-prd2]  # ← CHANGE: Choose azupr-prd2 or azupr-reg1
    timeout-minutes: 60  # ← CHANGE: Adjust based on test duration
    
    # Link to GitHub Environment for secrets
    environment:
      name: ${{ github.event.inputs.environment || 'QA' }}
    
    # Environment variables available to all steps
    env:
      APP_ENV: ${{ github.event.inputs.environment || 'QA' }}
      CI: true
    
    # ============================================
    # SECTION 6: WORKFLOW STEPS
    # ============================================
    steps:
      # STEP 1: Checkout repository code
      - name: Checkout repository
        uses: actions/checkout@v4
      
      # STEP 2: Setup Node.js with npm caching
      - name: Setup Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      # STEP 3: Cache Playwright browsers
      - name: Cache Playwright browsers
        uses: actions/cache@v4
        with:
          path: |
            ~/.cache/ms-playwright
          key: browsers-${{ runner.os }}-${{ hashFiles('package-lock.json') }}
          restore-keys: |
            browsers-${{ runner.os }}-
      
      # STEP 4: Install npm dependencies
      - name: Install dependencies
        run: npm ci
      
      # STEP 5: Install Playwright browsers
      - name: Install Playwright browsers
        run: npx playwright install --with-deps
      
      # STEP 6: Run tests
      - name: Run Payment Tests  # ← CHANGE: Your test suite name
        run: npm run test:payment  # ← CHANGE: Your npm script
      
      # STEP 7: Upload test artifacts (always runs, even on failure)
      - name: Upload test artifacts
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: payment-test-results  # ← CHANGE: Your artifact name
          path: |
            playwright-report/**
            test-results/**
            blob-report/**
            allure-results/**
            xml-reports/**
          if-no-files-found: ignore
          retention-days: 7
```

#### Step 4: Customize the Template

**Required Changes:**

1. **Line 4:** Change workflow name (e.g., "Payment Tests")
2. **Line 28-30:** Update file paths to match your test suite location
3. **Line 31:** Update config file name (e.g., `playwright.payment.config.js`)
4. **Line 38-40:** Update same paths for PR trigger
5. **Line 48:** Update concurrency group name
6. **Line 55:** Update job name
7. **Line 56:** Choose runner: `azupr-prd2` (quick) or `azupr-reg1` (long)
8. **Line 57:** Set appropriate timeout
9. **Line 95:** Update test step name
10. **Line 96:** Update npm script (e.g., `npm run test:payment`)
11. **Line 103:** Update artifact name

#### Step 5: Create npm Script in package.json

Add your test script to `package.json`:

```json
{
  "scripts": {
    "test:payment": "playwright test --config=playwright.payment.config.js"
  }
}
```

#### Step 6: Create Playwright Config File

Create `playwright.payment.config.js`:

```javascript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './src/tests/testsuites/payment',
  timeout: 30000,
  retries: 2,
  workers: 4,
  reporter: [
    ['html'],
    ['allure-playwright'],
    ['junit', { outputFile: 'xml-reports/payment.xml' }]
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://qa.example.com',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
});
```

#### Step 7: Commit and Push

```bash
git add .github/workflows/payment-tests.yml
git add package.json
git add playwright.payment.config.js
git commit -m "Add payment tests workflow"
git push origin main
```

#### Step 8: Verify Workflow

1. Go to GitHub → Actions tab
2. You should see "Payment Tests" in the workflow list
3. Click "Run workflow" to test manually
4. Select environment (QA, DEV, etc.)
5. Click "Run workflow" button

---

## Workflow Examples with Detailed Explanations

### Smoke Tests Workflow

**File:** `.github/workflows/smoke-tests.yml`

This workflow runs quick smoke tests to verify critical functionality.

#### Complete YAML with Line-by-Line Explanation

```yaml
name: Smoke Tests
```
**Purpose:** Sets the workflow name displayed in GitHub Actions UI  
**What it does:** When you view workflow runs, you'll see "Smoke Tests" as the workflow name  
**Why it matters:** Clear naming helps identify workflows quickly in the Actions tab

---

```yaml
run-name: Smoke Tests - ${{ github.event.inputs.environment }}
```
**Purpose:** Creates dynamic run name showing selected environment  
**What it does:** Each run shows as "Smoke Tests - QA" or "Smoke Tests - UAT"  
**Why it matters:** Quickly identify which environment was tested without opening the run  
**Example:** "Smoke Tests - QA" vs "Smoke Tests - PROD"

---

```yaml
permissions:
  contents: read
```
**Purpose:** Defines security permissions for the workflow  
**What it does:** Limits the workflow to only READ repository contents (cannot write/modify)  
**Why it matters:** Security best practice - workflows should have minimal permissions needed  
**How to modify:** Add `contents: write` if you need to commit changes back to repo

---

```yaml
on:
  workflow_dispatch:
    inputs:
      environment:
        description: 'Environment to run tests against'
        required: true
        default: 'QA'
        type: choice
        options:
          - QA
          - DEV
          - PP1
          - PP2
          - UAT
```
**Purpose:** Defines when the workflow triggers and what inputs it accepts  
**Line-by-line breakdown:**

- **`workflow_dispatch:`** - Enables manual triggering via "Run workflow" button
- **`inputs:`** - Defines user-selectable parameters
- **`environment:`** - Input parameter name (accessible as `${{ github.event.inputs.environment }}`)
- **`description:`** - Help text shown in GitHub UI
- **`required: true`** - User must select a value before running
- **`default: 'QA'`** - Pre-selected option when opening the run dialog
- **`type: choice`** - Creates dropdown menu (alternatives: `string`, `boolean`, `number`)
- **`options:`** - List of available environment choices

**How it appears in GitHub UI:**
```
Environment to run tests against: [QA ▼]
  QA
  DEV
  PP1
  PP2
  UAT
```

---

```yaml
  push:
    branches:
      - main
      - develop
    paths:
      - 'src/tests/testsuites/smoke/**'
      - 'src/pages/**'
      - 'playwright.smoke.config.js'
      - 'package.json'
```
**Purpose:** Automatically triggers workflow when code is pushed to specific branches  
**Line-by-line breakdown:**

- **`push:`** - Trigger type (runs on git push)
- **`branches:`** - Only trigger on these branches
  - **`main`** - Production branch
  - **`develop`** - Development branch
- **`paths:`** - Only trigger if these files/directories change
  - **`src/tests/testsuites/smoke/**`** - Any smoke test file
  - **`src/pages/**`** - Any page object file
  - **`playwright.smoke.config.js`** - Smoke test configuration
  - **`package.json`** - Dependency changes

**Why path filtering matters:**  
- Saves CI resources by not running smoke tests when unrelated files change
- Example: Changing README.md won't trigger smoke tests
- Example: Changing a smoke test file WILL trigger smoke tests

---

```yaml
  pull_request:
    branches:
      - main
      - develop
    paths:
      - 'src/tests/testsuites/smoke/**'
      - 'src/pages/**'
      - 'playwright.smoke.config.js'
      - 'package.json'
```
**Purpose:** Automatically triggers workflow when pull request is created or updated  
**What it does:**  
- Runs tests when PR is opened
- Runs tests when new commits are pushed to PR
- Runs tests when PR is synchronized
- Uses same path filtering as push trigger

**Why it matters:**  
- Catches bugs before merging to main
- Provides test results directly in PR
- Prevents broken code from reaching production

---

```yaml
concurrency:
  group: smoke-tests-${{ github.ref }}
  cancel-in-progress: true
```
**Purpose:** Prevents duplicate workflow runs on the same branch  
**Line-by-line breakdown:**

- **`group:`** - Creates unique identifier for this workflow run
  - **`smoke-tests-`** - Workflow identifier
  - **`${{ github.ref }}`** - Branch/tag reference (e.g., "refs/heads/main")
  - **Full example:** "smoke-tests-refs/heads/main"
- **`cancel-in-progress: true`** - Cancels previous runs if new one starts

**How it works:**
1. Push commit A to main → Smoke tests start (Run 1)
2. Push commit B to main → Run 1 is cancelled, Run 2 starts
3. Push commit C to develop → Run 2 continues (different branch), Run 3 starts

**Why it matters:**  
- Saves CI resources (no wasted runs)
- Faster feedback (always testing latest code)
- Prevents queue buildup

---

```yaml
jobs:
  test:
    name: Smoke Tests
    runs-on: [self-hosted, Linux, X64, azupr-prd2]
```
**Purpose:** Defines a job named "test" with execution environment  
**Line-by-line breakdown:**

- **`jobs:`** - Container for all jobs in this workflow
- **`test:`** - Job identifier (used internally)
- **`name: Smoke Tests`** - Display name in GitHub UI
- **`runs-on:`** - Specifies which runner executes the job
  - **`self-hosted`** - Not a GitHub-hosted runner
  - **`Linux`** - Operating system requirement
  - **`X64`** - Architecture requirement (64-bit)
  - **`azupr-prd2`** - Custom Azure runner label for quick tests

**How runner selection works:**  
GitHub finds a runner matching ALL these labels. If multiple runners match, GitHub picks one automatically.

**Why azupr-prd2 for smoke tests:**  
- Smoke tests are quick (< 30 minutes)
- azupr-prd2 is optimized for fast execution
- Leaves azupr-reg1 available for longer tests

---

```yaml
    timeout-minutes: 30
```
**Purpose:** Maximum job execution time  
**What it does:** Kills the job if it runs longer than 30 minutes  
**Why it matters:**  
- Prevents infinite loops from blocking runner
- Catches performance regressions (tests taking too long)
- Frees up runner for other jobs

**When to adjust:**
- Increase if tests legitimately take longer
- Decrease for very quick test suites
- Monitor actual run times and set timeout to 2x average

---

```yaml
    environment:
      name: ${{ github.event.inputs.environment || 'QA' }}
```
**Purpose:** Links job to GitHub Environment for secrets and protection rules  
**What it does:**  
- Loads environment-specific secrets (e.g., QA_API_KEY, UAT_DB_PASSWORD)
- Applies protection rules (e.g., require approval for PROD)
- Tracks deployments in GitHub UI

**Fallback logic:**  
- Manual trigger: Uses selected environment (e.g., "UAT")
- Push/PR trigger: Uses default "QA" (since no input provided)

**Setup required:**  
1. GitHub → Settings → Environments
2. Create environments: QA, DEV, PP1, PP2, UAT
3. Add secrets to each environment

**Example environment secrets:**
```
QA Environment:
  - BASE_URL = https://qa.example.com
  - API_KEY = qa_key_123

UAT Environment:
  - BASE_URL = https://uat.example.com
  - API_KEY = uat_key_456
```

---

```yaml
    env:
      APP_ENV: ${{ github.event.inputs.environment || 'QA' }}
      CI: true
```
**Purpose:** Sets environment variables for all steps in this job  
**Line-by-line breakdown:**

- **`env:`** - Environment variables section
- **`APP_ENV:`** - Custom variable for your application
  - Value: Selected environment or "QA" default
  - Accessible in tests as `process.env.APP_ENV`
- **`CI: true`** - Standard CI indicator
  - Playwright uses this to enable strict mode
  - Fails tests if `.only()` is used
  - Disables interactive prompts

**How tests use these:**
```typescript
// In your test code
const environment = process.env.APP_ENV; // "QA", "UAT", etc.
const baseUrl = environment === 'QA' 
  ? 'https://qa.example.com' 
  : 'https://uat.example.com';
```

---

```yaml
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
```
**Purpose:** Downloads your repository code to the runner  
**What it does:**  
1. Clones git repository
2. Checks out the commit that triggered the workflow
3. Makes code available in runner's workspace

**Default behavior:**  
- Shallow clone (only latest commit)
- Faster than full clone
- Sufficient for most CI needs

**Full history clone (if needed):**
```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0  # All commits
```

---

```yaml
      - name: Setup Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
```
**Purpose:** Installs Node.js 20 and configures npm caching  
**Line-by-line breakdown:**

- **`uses: actions/setup-node@v4`** - GitHub's official Node.js setup action
- **`node-version: '20'`** - Installs Node.js version 20 (LTS)
- **`cache: 'npm'`** - Enables automatic npm cache

**How caching works:**
1. **First run:** Downloads dependencies, caches `node_modules`
2. **Second run:** Restores from cache (90% faster)
3. **Cache key:** Based on `package-lock.json` hash
4. **Cache invalidation:** Automatic when package-lock.json changes

**Time savings:**  
- Without cache: 2-5 minutes for `npm ci`
- With cache: 10-30 seconds

---

```yaml
      - name: Cache Playwright browsers
        uses: actions/cache@v4
        with:
          path: |
            ~/.cache/ms-playwright
          key: browsers-${{ runner.os }}-${{ hashFiles('package-lock.json') }}
          restore-keys: |
            browsers-${{ runner.os }}-
```
**Purpose:** Caches Playwright browser binaries for faster runs  
**Line-by-line breakdown:**

- **`uses: actions/cache@v4`** - GitHub's caching action
- **`path:`** - Directory to cache
  - **`~/.cache/ms-playwright`** - Where Playwright stores browsers on Linux
- **`key:`** - Unique cache identifier
  - **`browsers-`** - Cache prefix
  - **`${{ runner.os }}`** - Operating system (Linux)
  - **`${{ hashFiles('package-lock.json') }}`** - Hash of package-lock.json
  - **Full example:** "browsers-Linux-abc123def456"
- **`restore-keys:`** - Fallback keys if exact match not found
  - **`browsers-${{ runner.os }}-`** - Any previous browser cache for this OS

**Cache behavior:**
1. **First run:** No cache → Downloads browsers (~500MB, 3-5 min)
2. **Second run:** Cache hit → Instant restore
3. **After Playwright update:** Cache miss → Downloads new version

**Why this matters:**  
- Browsers are large (~500MB total)
- Downloading every run wastes time and bandwidth
- Cache reduces run time by 3-5 minutes

---

```yaml
      - name: Install dependencies
        run: npm ci
```
**Purpose:** Installs exact dependencies from package-lock.json  
**What it does:**  
1. Deletes existing `node_modules` (if any)
2. Reads `package-lock.json`
3. Downloads exact versions specified
4. Installs to `node_modules`

**Why `npm ci` instead of `npm install`:**
- **Faster:** 10-50% speed improvement
- **More reliable:** Reproducible builds
- **Stricter:** Fails if package.json and package-lock.json mismatch
- **Cleaner:** Always starts fresh

**Speed with cache:**  
- First run: 2-5 minutes
- Cached runs: 10-30 seconds

---

```yaml
      - name: Install Playwright browsers
        run: npx playwright install --with-deps
```
**Purpose:** Downloads Playwright browser binaries and system dependencies  
**What it installs:**  
- Chromium browser binary (~150MB)
- Firefox browser binary (~100MB)
- WebKit browser binary (~100MB)
- System libraries (libgbm, libx11, fonts, etc.)

**Flags explained:**
- **`npx playwright install`** - Installs browser binaries only
- **`--with-deps`** - Also installs OS-level dependencies

**Where installed:**  
- Browsers: `~/.cache/ms-playwright/`
- System deps: System-wide (requires sudo on first install)

**First run vs cached:**
- First run: 3-5 minutes (downloads ~500MB)
- Cached run: Instant (browsers already present)

---

```yaml
      - name: Run Smoke Tests
        run: npm run test:smoke
```
**Purpose:** Executes the smoke test suite  
**What it does:**  
1. Runs the script defined in package.json: `"test:smoke": "playwright test --config=playwright.smoke.config.js"`
2. Playwright reads `playwright.smoke.config.js`
3. Discovers test files matching config patterns
4. Launches browsers
5. Runs tests in parallel (based on config)
6. Generates reports (HTML, Allure, XML)
7. Exits with code 0 (pass) or 1 (fail)

**Output locations:**
- `playwright-report/` - HTML report
- `test-results/` - Screenshots, videos, traces
- `allure-results/` - Allure JSON results
- `xml-reports/` - JUnit XML reports

**Exit codes:**
- `0` = All tests passed (workflow succeeds)
- `1` = One or more tests failed (workflow fails)

---

```yaml
      - name: Upload test artifacts
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: smoke-test-results
          path: |
            playwright-report/**
            test-results/**
            blob-report/**
            allure-results/**
            xml-reports/**
          if-no-files-found: ignore
          retention-days: 7
```
**Purpose:** Saves test results for download and analysis  
**Line-by-line breakdown:**

- **`if: always()`** - Runs this step even if previous steps failed
  - Ensures artifacts are uploaded even when tests fail
  - Alternative conditions: `if: failure()`, `if: success()`

- **`uses: actions/upload-artifact@v4`** - GitHub's artifact upload action
  - Stores files in GitHub's artifact storage
  - Accessible via Actions UI → Workflow run → Artifacts

- **`name: smoke-test-results`** - Artifact archive name
  - Appears as "smoke-test-results.zip" in download
  - Must be unique per workflow run

- **`path: |`** - Multi-line list of files/directories to include
  - **`playwright-report/**`** - HTML test report
  - **`test-results/**`** - Screenshots, videos, traces
  - **`blob-report/**`** - Binary report data
  - **`allure-results/**`** - Allure framework results
  - **`xml-reports/**`** - JUnit XML reports
  - **`**`** means "all files recursively"

- **`if-no-files-found: ignore`** - Don't fail if some directories don't exist
  - Alternative: `warn` (shows warning), `error` (fails step)
  - Useful when different test runs produce different artifacts

- **`retention-days: 7`** - Keep artifacts for 7 days
  - Default is 90 days
  - Shorter retention saves storage costs
  - Adjust based on your needs

**How to download artifacts:**
1. Go to workflow run in GitHub Actions
2. Scroll to "Artifacts" section at bottom
3. Click "smoke-test-results" to download ZIP
4. Extract and open `playwright-report/index.html` in browser

---

### E2E Tests Workflow

**File:** `.github/workflows/e2e-tests.yml`

This workflow runs comprehensive end-to-end tests. The structure is identical to smoke tests with these key differences:

**Differences from Smoke Tests:**

1. **Timeout:** 60 minutes (vs 30 for smoke)
```yaml
timeout-minutes: 60  # E2E tests take longer
```

2. **Test paths:** Points to e2e test directory
```yaml
paths:
  - 'src/tests/testsuites/e2e/**'  # E2E test location
  - 'playwright.e2e.config.js'     # E2E config
```

3. **npm script:** Runs e2e tests
```yaml
run: npm run test:e2e
```

4. **Artifact name:** Different artifact name
```yaml
name: e2e-test-results
```

All other configuration (runner selection, caching, steps) remains the same.

---

### Claims Tests Workflow

**File:** `.github/workflows/claims-tests.yml`

This workflow runs claims-specific tests on the **azupr-reg1** runner (for longer-running tests).

**Key Differences from Smoke/E2E:**

1. **Runner:** Uses azupr-reg1 (long-running tests)
```yaml
runs-on: [self-hosted, Linux, X64, azupr-reg1]
```

2. **Timeout:** 60 minutes (can be increased if needed)
```yaml
timeout-minutes: 60
```

3. **Test paths:** Points to claims test directory
```yaml
paths:
  - 'src/tests/testsuites/claims/**'
  - 'playwright.claims.config.js'
```

4. **npm script:** Runs claims tests
```yaml
run: npm run test:claims
```

**Why azupr-reg1:**
- Claims tests typically take longer to execute
- May involve complex business logic testing
- Requires more resources
- Separates long-running tests from quick smoke/e2e tests

---

## Package.json Scripts Explained

Your `package.json` defines test commands that workflows execute. Here's how they work:

### Current Test Scripts

```json
{
  "scripts": {
    "test:smoke": "playwright test --config=playwright.smoke.config.js",
    "test:e2e": "playwright test --config=playwright.e2e.config.js",
    "test:claims": "playwright test --config=playwright.claims.config.js",
    "test:discount": "playwright test --config=playwright.discount.config.js",
    "test:invoice": "playwright test --config=playwright.invoice.config.js"
  }
}
```

### How Scripts Work

**Command structure:**
```bash
playwright test --config=<config-file>
```

**What each part does:**
- **`playwright test`** - Playwright CLI test runner
- **`--config=`** - Specifies configuration file
- **`playwright.smoke.config.js`** - Suite-specific config

### Configuration Files

Each config file should define:

```javascript
// playwright.smoke.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './src/tests/testsuites/smoke',  // Where smoke tests are
  timeout: 30000,                            // 30 second timeout per test
  retries: 2,                                // Retry failed tests twice
  workers: 4,                                // Run 4 tests in parallel
  reporter: [
    ['html'],                                // HTML report
    ['allure-playwright'],                   // Allure report
    ['junit', { outputFile: 'xml-reports/smoke.xml' }]
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://qa.example.com',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
});
```

**Key configuration options:**

- **`testDir`** - Directory containing test files
- **`timeout`** - Maximum time per test (milliseconds)
- **`retries`** - Number of retry attempts for failed tests
- **`workers`** - Parallel test execution (4 = run 4 tests simultaneously)
- **`reporter`** - Output formats (HTML, Allure, JUnit XML)
- **`use.baseURL`** - Base URL for navigation (e.g., `page.goto('/')`)
- **`use.screenshot`** - When to capture screenshots
- **`use.video`** - When to record videos
- **`use.trace`** - When to capture traces (for debugging)

---

## Troubleshooting Common Issues

### Issue 1: Runner Not Picking Up Jobs

**Symptoms:**
- Workflow queued indefinitely
- "Waiting for a runner to pick up this job"

**Solutions:**

1. **Verify runner is online:**
```bash
# On runner machine
sudo ./svc.sh status
# Should show: "Active: active (running)"
```

2. **Check runner labels match workflow:**
```yaml
# In workflow file
runs-on: [self-hosted, Linux, X64, azupr-prd2]

# In GitHub Settings → Actions → Runners
# Verify runner has ALL these labels
```

3. **Restart runner service:**
```bash
sudo ./svc.sh stop
sudo ./svc.sh start
```

4. **Check runner logs:**
```bash
# View runner logs
sudo journalctl -u actions.runner.* -f
```

---

### Issue 2: Browser Installation Fails

**Symptoms:**
- "Executable doesn't exist" error
- Browser launch failures

**Solutions:**

1. **Install system dependencies:**
```bash
# On runner machine
npx playwright install-deps
```

2. **Manual browser installation:**
```bash
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

3. **Check disk space:**
```bash
df -h  # Browsers need ~500MB
```

4. **Clear browser cache and reinstall:**
```bash
rm -rf ~/.cache/ms-playwright
npx playwright install --with-deps
```

---

### Issue 3: Tests Fail in CI But Pass Locally

**Common causes and solutions:**

**1. Environment variables missing:**
```yaml
# Add to workflow
env:
  BASE_URL: ${{ secrets.QA_BASE_URL }}
  API_KEY: ${{ secrets.API_KEY }}
```

**2. Timing issues (CI is slower):**
```typescript
// Increase timeouts in CI
test.setTimeout(process.env.CI ? 60000 : 30000);
```

**3. Headless mode differences:**
```javascript
// In playwright config
use: {
  headless: true,  // Ensure consistent with CI
}
```

**4. Screen resolution:**
```javascript
use: {
  viewport: { width: 1280, height: 720 },  // Fixed size
}
```

---

### Issue 4: Artifacts Not Uploading

**Symptoms:**
- No artifacts in workflow run
- "No files found" warning

**Solutions:**

1. **Verify report directories exist:**
```yaml
# Add debug step before upload
- name: List report directories
  run: |
    ls -la playwright-report/ || echo "No playwright-report"
    ls -la test-results/ || echo "No test-results"
    ls -la allure-results/ || echo "No allure-results"
```

2. **Check Playwright config generates reports:**
```javascript
reporter: [
  ['html', { outputFolder: 'playwright-report' }],
  ['junit', { outputFile: 'xml-reports/results.xml' }],
],
```

3. **Ensure upload step runs:**
```yaml
- name: Upload artifacts
  if: always()  # Critical - runs even if tests fail
```

---

### Issue 5: npm ci Fails

**Symptoms:**
- "package-lock.json out of sync"
- Dependency installation errors

**Solutions:**

1. **Regenerate package-lock.json:**
```bash
# Locally
rm package-lock.json
npm install
git add package-lock.json
git commit -m "Regenerate package-lock.json"
git push
```

2. **Clear npm cache on runner:**
```bash
# On runner machine
npm cache clean --force
```

3. **Use npm install instead (temporary):**
```yaml
- name: Install dependencies
  run: npm install  # Less strict than npm ci
```

---

### Issue 6: Workflow Cancelled Unexpectedly

**Symptoms:**
- Jobs cancelled with "Cancelled by concurrency group"

**Solutions:**

1. **Check concurrency configuration:**
```yaml
concurrency:
  group: smoke-tests-${{ github.ref }}
  cancel-in-progress: true  # This cancels previous runs
```

2. **Disable for debugging:**
```yaml
# Temporarily comment out concurrency block
# concurrency:
#   group: ...
```

3. **Use unique groups per run:**
```yaml
group: ${{ github.workflow }}-${{ github.run_id }}
cancel-in-progress: false
```

---

## Extending the Workflows

### Adding Automatic Triggers

**Run on Pull Requests:**
```yaml
on:
  workflow_dispatch: {}
  pull_request:
    branches: [main, develop]
    paths:
      - 'src/**'
      - 'playwright.*.config.js'
      - 'package.json'
```

**Run on Push to Main:**
```yaml
on:
  workflow_dispatch: {}
  push:
    branches: [main]
```

**Scheduled Runs (Nightly Tests):**
```yaml
on:
  workflow_dispatch: {}
  schedule:
    - cron: '0 2 * * *'  # 2 AM UTC daily
    - cron: '0 14 * * 1-5'  # 2 PM UTC weekdays
```

---

### Adding Slack Notifications

**1. Create Slack Webhook:**
- Go to Slack → Apps → Incoming Webhooks
- Create webhook for your channel
- Copy webhook URL

**2. Add to GitHub Secrets:**
- Settings → Secrets → Actions
- New secret: `SLACK_WEBHOOK_URL`

**3. Add notification step:**
```yaml
- name: Notify Slack on Failure
  if: failure()
  run: |
    curl -X POST ${{ secrets.SLACK_WEBHOOK_URL }} \
      -H 'Content-Type: application/json' \
      -d '{
        "text": "❌ Test Suite Failed",
        "blocks": [
          {
            "type": "section",
            "text": {
              "type": "mrkdwn",
              "text": "*Workflow:* ${{ github.workflow }}\n*Environment:* ${{ github.event.inputs.environment }}\n*Branch:* ${{ github.ref }}\n*Run:* <${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}|View Details>"
            }
          }
        ]
      }'
```

---

### Adding Test Result Comments on PRs

**Add this step to post results as PR comment:**

```yaml
- name: Comment Test Results on PR
  if: github.event_name == 'pull_request'
  uses: actions/github-script@v7
  with:
    script: |
      const fs = require('fs');
      const testResults = fs.readFileSync('test-results/results.json', 'utf8');
      const results = JSON.parse(testResults);
      
      const comment = `## 🧪 Test Results
      
      - ✅ Passed: ${results.passed}
      - ❌ Failed: ${results.failed}
      - ⏭️ Skipped: ${results.skipped}
      
      [View Full Report](${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }})`;
      
      github.rest.issues.createComment({
        issue_number: context.issue.number,
        owner: context.repo.owner,
        repo: context.repo.repo,
        body: comment
      });
```

---

### Adding Retry Logic for Flaky Tests

**In Playwright config:**
```javascript
export default defineConfig({
  retries: process.env.CI ? 2 : 0,  // Retry twice in CI
  
  // Or per-project
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      retries: 2,
    },
  ],
});
```

**In workflow (retry entire job):**
```yaml
- name: Run tests
  uses: nick-fields/retry@v2
  with:
    timeout_minutes: 30
    max_attempts: 3
    command: npm run test:${{ matrix.suite }}
```

---

## Quick Reference

### Common Commands

**Start runner:**
```bash
sudo ./svc.sh start
```

**Check runner status:**
```bash
sudo ./svc.sh status
```

**Install Playwright browsers:**
```bash
npx playwright install --with-deps
```

**Run tests locally:**
```bash
npm run test:smoke
npm run test:e2e
npm run test:claims
```

**Trigger workflow:**
- GitHub → Actions → Select workflow → Run workflow

---

## Additional Resources

For more detailed guides, see:

- **[CREATE_NEW_WORKFLOW_GUIDE.md](CREATE_NEW_WORKFLOW_GUIDE.md)** - Step-by-step guide for creating new workflows
- **[WORKFLOWS_SUMMARY.md](WORKFLOWS_SUMMARY.md)** - Overview of all configured workflows

---

## Summary

This guide covered:

✅ **Azure Self-Hosted Runner Setup** - How to configure azupr-prd2 and azupr-reg1 runners  
✅ **Workflow Architecture** - 5 separate workflows for different test suites  
✅ **Creating New Workflows** - Step-by-step template and customization guide  
✅ **Detailed Explanations** - Line-by-line breakdown of every YAML configuration  
✅ **Troubleshooting** - Common issues and solutions  
✅ **Extensions** - How to add notifications, scheduling, and more

You now have everything needed to understand, implement, modify, and extend GitHub Actions workflows for Playwright test automation using Azure self-hosted runners.
