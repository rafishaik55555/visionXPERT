# GitHub Actions CI/CD Guide for Playwright Test Automation

## Complete Implementation Guide with Self-Hosted Runners

This guide provides a **line-by-line explanation** of GitHub Actions workflows for running Playwright tests with ESLint code quality checks. Every configuration is explained clearly so anyone can understand, implement, modify, and extend the CI/CD pipeline.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Self-Hosted Runner Setup](#self-hosted-runner-setup)
3. [Workflow 1: ESLint Code Quality](#workflow-1-eslint-code-quality)
4. [Workflow 2: Run E2E Tests](#workflow-2-run-e2e-tests)
5. [Workflow 3: Test Suite with Matrix & Sharding](#workflow-3-test-suite-with-matrix--sharding)
6. [Package.json Scripts Explained](#packagejson-scripts-explained)
7. [Troubleshooting Common Issues](#troubleshooting-common-issues)
8. [Extending the Workflows](#extending-the-workflows)

---

## Prerequisites

Before implementing these workflows, ensure you have:

1. **GitHub Repository** with your Playwright test automation code
2. **Self-Hosted Runner** configured with label `colo` (see setup below)
3. **Node.js 20+** installed on your runner machine
4. **Playwright** project with test suites configured
5. **package.json** with test scripts defined

---

## Self-Hosted Runner Setup

### Why Self-Hosted Runners?

Self-hosted runners provide:
- **Faster execution** (no cold starts, cached dependencies)
- **Cost savings** (no GitHub Actions minutes consumed)
- **Custom environment** (specific OS, tools, network access)
- **Better control** over test execution environment

### Setting Up a Self-Hosted Runner with 'colo' Label

#### Step 1: Navigate to Repository Settings

1. Go to your GitHub repository
2. Click **Settings** → **Actions** → **Runners**
3. Click **New self-hosted runner**

#### Step 2: Install Runner on Your Machine (corpbuild01)

Follow GitHub's instructions for your OS. For Linux:

```bash
# Create a folder for the runner
mkdir actions-runner && cd actions-runner

# Download the latest runner package
curl -o actions-runner-linux-x64-2.319.1.tar.gz -L https://github.com/actions/runner/releases/download/v2.319.1/actions-runner-linux-x64-2.319.1.tar.gz

# Extract the installer
tar xzf ./actions-runner-linux-x64-2.319.1.tar.gz

# Configure the runner
./config.sh --url https://github.com/YOUR-ORG/YOUR-REPO --token YOUR-TOKEN

# When prompted for labels, enter: colo,Linux,X64
# This adds the 'colo' label for corpbuild01 runner along with OS/architecture labels
```

#### Step 3: Install Runner as a Service

```bash
# Install the service
sudo ./svc.sh install

# Start the service
sudo ./svc.sh start

# Check status
sudo ./svc.sh status
```

#### Step 4: Verify Runner Labels

In GitHub Settings → Actions → Runners, you should see your runner with labels:
- `self-hosted`
- `Linux`
- `X64`
- `colo` ← Your custom label

#### Step 5: Install Required Dependencies on Runner

```bash
# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Playwright system dependencies
npx playwright install-deps

# Verify installations
node --version  # Should show v20.x.x
npm --version   # Should show 10.x.x
```

---

## Workflow 1: ESLint Code Quality

**File Location:** `.github/workflows/eslint.yml`

This workflow runs ESLint to check code quality and enforce coding standards.

### Complete YAML with Line-by-Line Explanation

```yaml
name: ESLint
```
**Purpose:** Sets the workflow name displayed in GitHub Actions UI  
**What it does:** When you view workflow runs, you'll see "ESLint" as the workflow name  
**Why it matters:** Clear naming helps identify workflows quickly in the Actions tab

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
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```
**Purpose:** Prevents duplicate workflow runs on the same branch  
**What it does:**  
- `group`: Creates a unique identifier using workflow name + branch/tag reference  
- `cancel-in-progress: true`: Cancels previous runs if a new one starts on same branch  
**Why it matters:** Saves CI resources and prevents wasted runs  
**Example:** If you push 3 commits quickly to `main`, only the latest run executes

---

```yaml
on:
  workflow_dispatch: {}
```
**Purpose:** Defines when the workflow triggers  
**What it does:** Enables manual triggering via "Run workflow" button in GitHub UI  
**Why it matters:** Gives you control over when to run linting  
**How to extend:**
```yaml
on:
  workflow_dispatch: {}
  pull_request:           # Auto-run on PRs
    branches: [main, dev]
  push:                   # Auto-run on pushes
    branches: [main]
```

---

```yaml
jobs:
  lint:
    runs-on: ubuntu-latest
    timeout-minutes: 15
```
**Purpose:** Defines a job named "lint" with execution environment  
**What it does:**  
- `runs-on: ubuntu-latest`: Uses GitHub-hosted Ubuntu runner (free tier)  
- `timeout-minutes: 15`: Kills job if it runs longer than 15 minutes  
**Why it matters:** Prevents hanging jobs from consuming resources  
**How to use self-hosted:** Change to `runs-on: [self-hosted, Linux, X64, colo]`

---

```yaml
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
```
**Purpose:** Downloads your repository code to the runner  
**What it does:** Clones the git repository at the current commit/branch  
**Why it matters:** Without this, the runner has no code to lint  
**Technical details:** Uses GitHub's official checkout action v4 (latest stable)

---

```yaml
      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
```
**Purpose:** Installs Node.js and configures npm caching  
**What it does:**  
- Installs Node.js version 20 (LTS)  
- Enables automatic npm cache (speeds up `npm ci` by ~50%)  
**Why it matters:** Ensures consistent Node version and faster dependency installation  
**How caching works:** Caches `node_modules` based on `package-lock.json` hash

---

```yaml
      - name: Enable ESLint problem matcher
        uses: xt0rted/eslint-problem-matcher@v3
```
**Purpose:** Enhances ESLint error display in GitHub Actions UI  
**What it does:** Parses ESLint output and creates annotations on files/lines with issues  
**Why it matters:** Makes it easy to see exactly where code quality issues are  
**Visual result:** Errors appear as inline comments in the Actions log

---

```yaml
      - name: Install dependencies
        run: npm ci
```
**Purpose:** Installs exact dependencies from package-lock.json  
**What it does:**  
- Deletes existing `node_modules`  
- Installs dependencies matching `package-lock.json` exactly  
**Why `npm ci` instead of `npm install`:**  
- Faster (10-50% speed improvement)  
- More reliable (reproducible builds)  
- Fails if package.json and package-lock.json are out of sync  
**When it runs:** Every workflow run (but uses cache from previous step)

---

```yaml
      - name: Run ESLint
        run: npx eslint --max-warnings=0 "**/*.{ts,tsx}"
```
**Purpose:** Executes ESLint on all TypeScript files  
**What it does:**  
- `npx eslint`: Runs ESLint from node_modules  
- `--max-warnings=0`: Treats warnings as errors (strict mode)  
- `"**/*.{ts,tsx}"`: Checks all .ts and .tsx files recursively  
**Why it matters:** Enforces code quality standards before merging  
**Exit codes:**  
- `0` = No issues (workflow passes)  
- `1` = Issues found (workflow fails)  
**How to modify:**
```bash
# Allow up to 10 warnings
npx eslint --max-warnings=10 "**/*.{ts,tsx}"

# Check JavaScript too
npx eslint --max-warnings=0 "**/*.{ts,tsx,js,jsx}"

# Use config file
npx eslint --config eslint.config.js "src/**/*.ts"
```

---

## Workflow 2: Run E2E Tests

**File Location:** `.github/workflows/test.yml`

This workflow runs end-to-end Playwright tests on a self-hosted runner.

### Complete YAML with Line-by-Line Explanation

```yaml
name: Run Tests
```
**Purpose:** Workflow name for E2E test execution  
**Displayed as:** "Run Tests" in GitHub Actions UI

---

```yaml
permissions:
  contents: read
```
**Purpose:** Read-only access to repository  
**Security:** Prevents accidental code modifications during test runs

---

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```
**Purpose:** Prevents multiple test runs on same branch  
**Behavior:** Cancels in-progress runs when new commit is pushed  
**Benefit:** Saves runner resources and provides faster feedback

---

```yaml
on:
  workflow_dispatch: {}
```
**Purpose:** Manual trigger only  
**How to trigger:** GitHub UI → Actions → Run Tests → "Run workflow" button  
**Extension example:**
```yaml
on:
  workflow_dispatch: {}
  schedule:
    - cron: '0 2 * * *'  # Run daily at 2 AM UTC
  pull_request:
    branches: [main]
```

---

```yaml
jobs:
  test:
    runs-on: [self-hosted, Linux, X64, colo]
```
**Purpose:** Specifies which runner executes the job  
**What it does:** GitHub selects a runner matching ALL these labels:  
- `self-hosted`: Not a GitHub-hosted runner  
- `Linux`: Operating system  
- `X64`: Architecture (64-bit)  
- `colo`: Your custom label  
**Why self-hosted:** Faster execution, no cold starts, persistent cache  
**Fallback to GitHub-hosted:** Change to `runs-on: ubuntu-latest`

---

```yaml
    env:
      CI: true
```
**Purpose:** Sets environment variable for all steps in this job  
**What it does:** Makes `CI=true` available to all commands  
**Why it matters:** Playwright uses this to:  
- Fail tests if `.only()` is used (prevents accidental focused tests)  
- Disable interactive prompts  
- Enable CI-specific behaviors  
**How tests access it:** `process.env.CI` in JavaScript/TypeScript

---

```yaml
    timeout-minutes: 60
```
**Purpose:** Maximum job execution time  
**What it does:** Kills the job if it runs longer than 60 minutes  
**Why it matters:** Prevents infinite loops or hanging tests from blocking runner  
**How to adjust:** Increase for large test suites, decrease for quick smoke tests

---

```yaml
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
```
**Purpose:** Downloads repository code to runner  
**What it does:** Clones git repo at the commit that triggered the workflow  
**Default behavior:** Shallow clone (faster, only latest commit)  
**Full history clone:**
```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0  # All history
```

---

```yaml
      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
```
**Purpose:** Installs Node.js 20 with npm caching  
**Cache behavior:**  
- First run: Downloads and caches dependencies  
- Subsequent runs: Restores from cache (90% faster)  
- Cache key: Based on `package-lock.json` hash  
**Cache invalidation:** Automatic when package-lock.json changes

---

```yaml
      - name: Install dependencies
        run: npm ci
```
**Purpose:** Installs project dependencies  
**What happens:**  
1. Deletes `node_modules` if exists  
2. Reads `package-lock.json`  
3. Downloads exact versions specified  
4. Installs to `node_modules`  
**Time saved with cache:** ~2-5 minutes on typical projects  
**Failure scenarios:**  
- package.json and package-lock.json mismatch → fails  
- Network issues → retries automatically

---

```yaml
      - name: Install Playwright browsers
        run: npx playwright install --with-deps
```
**Purpose:** Downloads Playwright browser binaries and system dependencies  
**What it installs:**  
- Chromium browser binary  
- Firefox browser binary  
- WebKit browser binary  
- System libraries (libgbm, libx11, etc.)  
**Where installed:** `~/.cache/ms-playwright/` on Linux  
**Size:** ~500MB total  
**First run:** Downloads browsers (~3-5 minutes)  
**Subsequent runs:** Uses cached browsers (instant)  
**Flags explained:**  
- `--with-deps`: Installs OS-level dependencies (fonts, libraries)  
- Without flag: Only browser binaries (may fail on fresh systems)

---

```yaml
      - name: Run E2E Tests
        run: npm run test:e2e
```
**Purpose:** Executes the E2E test suite  
**What it does:** Runs the script defined in package.json:  
```json
"test:e2e": "playwright test --config=playwright.e2e.config.js"
```
**Actual command executed:**  
```bash
playwright test --config=playwright.e2e.config.js
```
**What happens during execution:**  
1. Playwright reads `playwright.e2e.config.js`  
2. Discovers test files matching config patterns  
3. Launches browsers  
4. Runs tests in parallel (based on config)  
5. Generates reports (HTML, Allure, XML)  
6. Exits with code 0 (pass) or 1 (fail)  
**Output locations:**  
- `playwright-report/` - HTML report  
- `test-results/` - Screenshots, videos, traces  
- `allure-results/` - Allure JSON results

---

```yaml
      - name: Upload test artifacts (if present)
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: test-artifacts
          path: |
            playwright-report/**
            test-results/**
            blob-report/**
            allure-results/**
          if-no-files-found: ignore
```
**Purpose:** Saves test results for download/analysis  
**Line-by-line breakdown:**

**`if: always()`**  
- Runs this step even if previous steps failed  
- Ensures artifacts are uploaded even when tests fail  
- Alternative conditions: `if: failure()`, `if: success()`

**`uses: actions/upload-artifact@v4`**  
- GitHub's official artifact upload action  
- Stores files for 90 days by default  
- Accessible via Actions UI → Workflow run → Artifacts section

**`name: test-artifacts`**  
- Name of the artifact archive  
- Appears as "test-artifacts.zip" in download  
- Must be unique per workflow run

**`path: |` (multi-line paths)**  
- `playwright-report/**` - HTML test report  
- `test-results/**` - Screenshots, videos, traces  
- `blob-report/**` - Binary report data  
- `allure-results/**` - Allure framework results  
- `**` means "all files recursively"

**`if-no-files-found: ignore`**  
- Don't fail if some directories don't exist  
- Alternative: `warn` (shows warning), `error` (fails step)  
- Useful when different test runs produce different artifacts

**How to download artifacts:**  
1. Go to workflow run in GitHub Actions  
2. Scroll to "Artifacts" section  
3. Click "test-artifacts" to download ZIP

**Retention customization:**
```yaml
- uses: actions/upload-artifact@v4
  with:
    name: test-artifacts
    path: playwright-report/**
    retention-days: 7  # Keep for 7 days instead of 90
```

---

## Workflow 3: Test Suite with Matrix & Sharding

**File Location:** `.github/workflows/test-suite.yml`

This advanced workflow runs multiple test suites in parallel with sharding for faster execution.

### Complete YAML with Line-by-Line Explanation

```yaml
name: Test Suite
run-name: Test Suite - ${{ github.event.inputs.suite }} - ${{ github.event.inputs.environment }}
```
**Purpose:** Defines workflow name and dynamic run name  
**`name`:** Static name shown in workflow list  
**`run-name`:** Dynamic name for each run, includes user selections  
**Example run name:** "Test Suite - smoke - QA"  
**Why useful:** Quickly identify which suite/environment ran

---

```yaml
permissions:
  contents: read
```
**Purpose:** Read-only repository access  
**Security:** Prevents test runs from modifying code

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
**Purpose:** Creates interactive dropdown for environment selection  
**Line-by-line:**

**`workflow_dispatch:`** - Enables manual triggering with inputs  
**`inputs:`** - Defines user-selectable parameters  
**`environment:`** - Input parameter name (accessible as `${{ github.event.inputs.environment }}`)  
**`description:`** - Help text shown in UI  
**`required: true`** - User must select a value  
**`default: 'QA'`** - Pre-selected option  
**`type: choice`** - Creates dropdown (alternatives: `string`, `boolean`, `number`)  
**`options:`** - List of available choices

**How it appears in UI:**  
```
Environment to run tests against: [QA ▼]
  QA
  DEV
  PP1
  PP2
  UAT
```

**How to access in workflow:**  
```yaml
env:
  SELECTED_ENV: ${{ github.event.inputs.environment }}
```

---

```yaml
      suite:
        description: 'Which test suite to run'
        required: true
        default: smoke
        type: choice
        options:
          - smoke
          - e2e
          - claims
          - discount
          - invoice
          - all
```
**Purpose:** Dropdown to select which test suite to execute  
**Special option `all`:** Runs all suites in parallel (handled by matrix strategy)  
**Maps to package.json scripts:**  
- `smoke` → `npm run test:smoke`  
- `e2e` → `npm run test:e2e`  
- `claims` → `npm run test:claims`  
- etc.

---

```yaml
jobs:
  run:
    name: ${{ matrix.suite }} - shard ${{ matrix.shard }}/4
```
**Purpose:** Dynamic job name showing suite and shard number  
**Example names:**  
- "smoke - shard 1/4"  
- "e2e - shard 2/4"  
- "claims - shard 3/4"  
**Why useful:** Easy to identify which parallel job failed

---

```yaml
    runs-on: [self-hosted, Linux, X64, colo]
```
**Purpose:** Uses self-hosted runner with 'colo' label  
**Behavior:** GitHub selects any available runner matching all labels  
**Multiple runners:** If you have 3 runners with 'colo' label, jobs distribute across them  
**Load balancing:** Automatic - GitHub assigns jobs to available runners

---

```yaml
    environment:
      name: ${{ github.event.inputs.environment }}
```
**Purpose:** Links job to GitHub Environment (for secrets/protection rules)  
**What it does:**  
- Loads environment-specific secrets (e.g., QA_API_KEY, UAT_DB_PASSWORD)  
- Applies protection rules (e.g., require approval for PROD)  
- Tracks deployments in GitHub UI  
**Setup required:** Create environments in Settings → Environments  
**Example environment secrets:**  
- QA environment: `QA_BASE_URL`, `QA_API_TOKEN`  
- UAT environment: `UAT_BASE_URL`, `UAT_API_TOKEN`

---

```yaml
    timeout-minutes: 60
```
**Purpose:** Maximum execution time per matrix job  
**Applies to:** Each individual shard (not total workflow time)  
**Example:** If running 4 shards, each can run up to 60 minutes

---

```yaml
    concurrency:
      group: suite-${{ matrix.suite }}-${{ github.ref }}
      cancel-in-progress: true
```
**Purpose:** Prevents duplicate runs per suite on same branch  
**How it works:**  
- `group`: Unique ID = "suite-smoke-refs/heads/main"  
- Different suites can run simultaneously  
- Same suite on same branch cancels previous run  
**Example scenario:**  
- Run 1: smoke suite on main (in progress)  
- Run 2: smoke suite on main (triggered) → Run 1 cancelled  
- Run 3: e2e suite on main (triggered) → Runs alongside Run 2

---

```yaml
    strategy:
      fail-fast: false
      matrix:
        suite: ${{ fromJSON(github.event.inputs.suite == 'all' && '["smoke","e2e","claims","discount","invoice"]' || format('["{0}"]', github.event.inputs.suite)) }}
        shard: [1, 2, 3, 4]
```
**Purpose:** Creates parallel jobs using matrix strategy  
**Line-by-line breakdown:**

**`strategy:`** - Defines job multiplication strategy  
**`fail-fast: false`** - Continue running other jobs if one fails  
- `true` = Stop all jobs on first failure  
- `false` = Run all jobs regardless of failures

**`matrix:`** - Defines variables that create job combinations  
**`suite:`** - Dynamic array based on user input  
**Complex logic explained:**
```javascript
// If user selects "all"
github.event.inputs.suite == 'all' 
  ? '["smoke","e2e","claims","discount","invoice"]'  // Run all suites
  : format('["{0}"]', github.event.inputs.suite)     // Run selected suite only

// Examples:
// Input: "smoke" → suite: ["smoke"]
// Input: "all" → suite: ["smoke","e2e","claims","discount","invoice"]
```

**`shard: [1, 2, 3, 4]`** - Split each suite into 4 parallel shards

**Total jobs created:**
- If suite = "smoke": 4 jobs (smoke-shard-1, smoke-shard-2, smoke-shard-3, smoke-shard-4)
- If suite = "all": 20 jobs (5 suites × 4 shards each)

**Matrix variables accessible as:**
- `${{ matrix.suite }}` - Current suite name
- `${{ matrix.shard }}` - Current shard number (1-4)

---

```yaml
    env:
      APP_ENV: ${{ github.event.inputs.environment }}
      CI: true
```
**Purpose:** Sets environment variables for all steps  
**`APP_ENV`:** Your application can read this to determine environment  
**`CI: true`:** Playwright uses this for CI-specific behavior  
**How tests access these:**
```typescript
const environment = process.env.APP_ENV; // "QA", "DEV", etc.
const isCI = process.env.CI === 'true';
```

---

```yaml
    steps:
      - uses: actions/checkout@v4
```
**Purpose:** Clones repository code  
**Behavior:** Checks out the commit that triggered the workflow

---

```yaml
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
```
**Purpose:** Installs Node.js 20 with npm caching  
**Cache key:** Based on `package-lock.json` hash  
**Cache hit:** Restores node_modules instantly  
**Cache miss:** Downloads dependencies (first run or after package changes)

---

```yaml
      - name: Cache Playwright browsers
        id: cache-browsers
        uses: actions/cache@v4
        with:
          path: |
            ~/.cache/ms-playwright
          key: browsers-${{ runner.os }}-${{ hashFiles('package-lock.json') }}
          restore-keys: |
            browsers-${{ runner.os }}-
```
**Purpose:** Caches Playwright browser binaries for faster runs  
**Line-by-line:**

**`id: cache-browsers`** - Unique identifier for this step  
**`uses: actions/cache@v4`** - GitHub's caching action  
**`path: ~/.cache/ms-playwright`** - Where Playwright stores browsers on Linux  
**`key:`** - Unique cache identifier  
- `browsers-Linux-abc123def456` (hash of package-lock.json)  
- Changes when Playwright version updates  
**`restore-keys:`** - Fallback keys if exact match not found  
- Tries `browsers-Linux-` (any previous browser cache)  
- Partial matches speed up downloads

**Cache behavior:**
1. **First run:** No cache → Downloads browsers (~500MB, 3-5 min)
2. **Second run:** Cache hit → Instant restore
3. **After Playwright update:** Cache miss → Downloads new version

**Cache output:**
```yaml
steps.cache-browsers.outputs.cache-hit  # 'true' or 'false'
```

**Conditional browser install:**
```yaml
- name: Install browsers only if cache miss
  if: steps.cache-browsers.outputs.cache-hit != 'true'
  run: npx playwright install --with-deps
```

---

```yaml
      - name: Install dependencies
        run: npm ci
```
**Purpose:** Installs project dependencies from package-lock.json  
**Speed:** Fast due to npm cache from setup-node step  
**Reliability:** Fails if package.json and package-lock.json mismatch

---

```yaml
      - name: Install Playwright browsers (with system deps)
        run: |
          npx playwright install --with-deps || npx playwright install
```
**Purpose:** Ensures browsers are installed with fallback  
**Line-by-line:**

**`run: |`** - Multi-line shell script  
**`npx playwright install --with-deps`** - Primary command  
- Installs browsers + system dependencies  
- May fail on some systems due to permission issues  
**`||`** - Shell OR operator (fallback)  
**`npx playwright install`** - Fallback command  
- Installs only browsers (no system deps)  
- More likely to succeed

**Why fallback needed:**  
- Some systems lack sudo access  
- System deps may already be installed  
- Ensures workflow doesn't fail unnecessarily

**Exit codes:**
- First command succeeds → Second command skipped
- First command fails → Second command runs
- Both fail → Step fails

---

```yaml
      - name: Run ${{ matrix.suite }} tests
        run: npm run test:${{ matrix.suite }} -- --shard=${{ matrix.shard }}/4
```
**Purpose:** Executes test suite with sharding  
**Dynamic command examples:**
```bash
# Matrix: suite=smoke, shard=1
npm run test:smoke -- --shard=1/4

# Matrix: suite=e2e, shard=3
npm run test:e2e -- --shard=3/4

# Matrix: suite=claims, shard=4
npm run test:claims -- --shard=4/4
```

**How sharding works:**
1. Playwright discovers all tests in suite
2. Divides tests into 4 equal groups
3. Runs only the assigned shard's tests
4. Example: 100 tests → Shard 1 runs tests 1-25, Shard 2 runs 26-50, etc.

**Package.json script:**
```json
"test:smoke": "playwright test --config=playwright.smoke.config.js"
```

**Final executed command:**
```bash
playwright test --config=playwright.smoke.config.js --shard=1/4
```

**Benefits of sharding:**
- 4x faster execution (parallel)
- Better resource utilization
- Faster feedback on failures

---

```yaml
      - name: Upload artifacts (${{ matrix.suite }})
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: ${{ matrix.suite }}-artifacts
          path: |
            playwright-report/**
            test-results/**
            blob-report/**
            allure-results/**
          if-no-files-found: ignore
          retention-days: 7
```
**Purpose:** Uploads test results for each suite/shard  
**Line-by-line:**

**`if: always()`** - Runs even if tests failed  
**`name: ${{ matrix.suite }}-artifacts`** - Dynamic artifact name  
- Examples: "smoke-artifacts", "e2e-artifacts"  
- Each suite creates separate artifact  
**`path:`** - Directories to include  
**`if-no-files-found: ignore`** - Don't fail if directory missing  
**`retention-days: 7`** - Auto-delete after 7 days (saves storage)

**Artifact structure:**
```
smoke-artifacts.zip
├── playwright-report/
│   └── index.html
├── test-results/
│   ├── screenshots/
│   └── videos/
├── blob-report/
└── allure-results/
```

**Download location:** GitHub Actions → Workflow run → Artifacts section

---

## Package.json Scripts Explained

Your `package.json` defines test commands that workflows execute:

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
- `playwright test` - Playwright CLI test runner
- `--config=` - Specifies configuration file
- `playwright.smoke.config.js` - Suite-specific config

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

**`testDir`** - Directory containing test files  
**`timeout`** - Maximum time per test (milliseconds)  
**`retries`** - Number of retry attempts for failed tests  
**`workers`** - Parallel test execution (4 = run 4 tests simultaneously)  
**`reporter`** - Output formats (HTML, Allure, JUnit XML)  
**`use.baseURL`** - Base URL for navigation (e.g., `page.goto('/')`)  
**`use.screenshot`** - When to capture screenshots  
**`use.video`** - When to record videos  
**`use.trace`** - When to capture traces (for debugging)

### Adding New Test Suites

To add a new test suite (e.g., "payments"):

1. **Create config file:** `playwright.payments.config.js`
2. **Add npm script to package.json:**
```json
"test:payments": "playwright test --config=playwright.payments.config.js"
```
3. **Update workflow:** Add "payments" to test-suite.yml options
```yaml
options:
  - smoke
  - e2e
  - claims
  - discount
  - invoice
  - payments  # New suite
  - all
```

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

2. **Check runner labels:**
```bash
# In GitHub: Settings → Actions → Runners
# Verify labels include: self-hosted, Linux, X64, colo
```

3. **Restart runner service:**
```bash
sudo ./svc.sh stop
sudo ./svc.sh start
```

4. **Check workflow runs-on matches runner labels:**
```yaml
runs-on: [self-hosted, Linux, X64, colo]  # Must match exactly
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
```bash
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

### Issue 5: Sharding Not Working

**Symptoms:**
- All shards run same tests
- Tests run multiple times

**Solutions:**

1. **Verify shard syntax:**
```bash
# Correct
npm run test:smoke -- --shard=1/4

# Incorrect (missing --)
npm run test:smoke --shard=1/4
```

2. **Check Playwright version:**
```bash
# Sharding requires Playwright 1.30+
npx playwright --version
```

3. **Ensure tests are discoverable:**
```javascript
// In config
testDir: './src/tests/testsuites/smoke',
testMatch: '**/*.spec.ts',  // Pattern to find tests
```

---

### Issue 6: Concurrency Conflicts

**Symptoms:**
- Jobs cancelled unexpectedly
- "Cancelled by concurrency group"

**Solutions:**

1. **Adjust concurrency group:**
```yaml
concurrency:
  group: suite-${{ matrix.suite }}-${{ github.ref }}-${{ matrix.shard }}
  cancel-in-progress: true
```

2. **Disable for debugging:**
```yaml
# Temporarily remove concurrency block
# concurrency:
#   group: ...
```

3. **Use unique groups per shard:**
```yaml
group: ${{ github.workflow }}-${{ matrix.suite }}-shard-${{ matrix.shard }}-${{ github.ref }}
```

---

### Issue 7: npm ci Fails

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
```

2. **Use npm install instead (temporary):**
```yaml
- name: Install dependencies
  run: npm install  # Less strict than npm ci
```

3. **Clear npm cache:**
```bash
# On runner
npm cache clean --force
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
              "text": "*Workflow:* ${{ github.workflow }}\n*Suite:* ${{ matrix.suite }}\n*Branch:* ${{ github.ref }}\n*Run:* <${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}|View Details>"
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

### Adding Multiple Environments

**Create GitHub Environments:**

1. Settings → Environments → New environment
2. Create: QA, UAT, PROD
3. Add environment-specific secrets:
   - QA: `QA_BASE_URL`, `QA_API_KEY`
   - UAT: `UAT_BASE_URL`, `UAT_API_KEY`
   - PROD: `PROD_BASE_URL`, `PROD_API_KEY`

**Add protection rules:**
- PROD: Require approval before deployment
- UAT: Restrict to specific branches

**Access in workflow:**
```yaml
environment:
  name: ${{ github.event.inputs.environment }}
  
steps:
  - name: Run tests
    env:
      BASE_URL: ${{ secrets.BASE_URL }}  # Auto-loads from selected environment
      API_KEY: ${{ secrets.API_KEY }}
```

---

### Adding Allure Report Publishing

**1. Generate Allure report:**
```yaml
- name: Generate Allure Report
  if: always()
  run: npx allure generate allure-results -o allure-report --clean
```

**2. Deploy to GitHub Pages:**
```yaml
- name: Deploy Allure Report to GitHub Pages
  if: always()
  uses: peaceiris/actions-gh-pages@v3
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    publish_dir: ./allure-report
    destination_dir: reports/${{ github.run_number }}
```

**3. Access report:**
- URL: `https://YOUR-ORG.github.io/YOUR-REPO/reports/RUN_NUMBER`

---

### Adding Performance Metrics

**Track test execution time:**

```yaml
- name: Run tests with timing
  id: test-run
  run: |
    START_TIME=$(date +%s)
    npm run test:${{ matrix.suite }} -- --shard=${{ matrix.shard }}/4
    END_TIME=$(date +%s)
    DURATION=$((END_TIME - START_TIME))
    echo "duration=$DURATION" >> $GITHUB_OUTPUT

- name: Report Duration
  run: |
    echo "Tests completed in ${{ steps.test-run.outputs.duration }} seconds"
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
### Quick Reference Commands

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
npm run test:e2e -- --shard=1/4
```

**Trigger workflow:**
- GitHub → Actions → Select workflow → Run workflow
