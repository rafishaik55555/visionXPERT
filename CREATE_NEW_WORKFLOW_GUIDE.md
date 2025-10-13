# Step-by-Step Guide: Creating New GitHub Actions Workflows

## Overview

This guide provides exact steps to create a new GitHub Actions workflow for Playwright test automation using Azure self-hosted runners.

---

## Prerequisites

Before creating a new workflow, ensure you have:

1. ✅ **Test suite configured** in your project
2. ✅ **npm script** added to `package.json`
3. ✅ **Playwright config file** created
4. ✅ **Azure self-hosted runners** set up with labels:
   - `azupr-prd2` (for smoke and e2e tests)
   - `azupr-reg1` (for claims, invoice, discount tests)

---

## Step 1: Create Test Suite Configuration

### 1.1 Create Playwright Config File

Create a new config file in the root directory:

```bash
# Example: playwright.payment.config.js
```

**File content:**
```javascript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './src/tests/testsuites/payment',  // Your test directory
  timeout: 30000,                              // 30 seconds per test
  retries: 2,                                  // Retry failed tests twice
  workers: 4,                                  // Run 4 tests in parallel
  
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['allure-playwright'],
    ['junit', { outputFile: 'xml-reports/payment.xml' }]
  ],
  
  use: {
    baseURL: process.env.BASE_URL || 'https://qa.example.com',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    headless: true,
  },
});
```

### 1.2 Add npm Script to package.json

Open `package.json` and add your test script:

```json
{
  "scripts": {
    "test:payment": "playwright test --config=playwright.payment.config.js"
  }
}
```

### 1.3 Verify Test Suite Works Locally

```bash
# Test locally first
npm run test:payment
```

---

## Step 2: Create GitHub Actions Workflow File

### 2.1 Create Workflow File

Create a new file in `.github/workflows/` directory:

```bash
.github/workflows/payment-tests.yml
```

### 2.2 Copy Template and Customize

Use this complete template:

```yaml
name: Payment Tests

permissions:
  contents: read

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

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
  push:
    branches: [master, main]
    paths:
      - 'src/tests/testsuites/payment/**'
      - 'playwright.payment.config.js'
      - 'package*.json'
  pull_request:
    branches: [master, main]
    paths:
      - 'src/tests/testsuites/payment/**'
      - 'playwright.payment.config.js'

jobs:
  payment-tests:
    name: Payment Tests - ${{ github.event.inputs.environment || 'QA' }}
    runs-on: [self-hosted, Linux, X64, azupr-reg1]  # Choose appropriate runner
    environment:
      name: ${{ github.event.inputs.environment || 'QA' }}
    env:
      CI: true
      APP_ENV: ${{ github.event.inputs.environment || 'QA' }}
    timeout-minutes: 60
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Cache Playwright browsers
        id: cache-browsers
        uses: actions/cache@v4
        with:
          path: |
            ~/.cache/ms-playwright
          key: browsers-${{ runner.os }}-${{ hashFiles('package-lock.json') }}
          restore-keys: |
            browsers-${{ runner.os }}-

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright browsers
        run: npx playwright install --with-deps || npx playwright install

      - name: Run Payment Tests
        run: npm run test:payment

      - name: Upload test artifacts
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: payment-test-results-${{ github.run_number }}
          path: |
            playwright-report/**
            test-results/**
            blob-report/**
            allure-results/**
            xml-reports/**
          if-no-files-found: ignore
          retention-days: 7
```

---

## Step 3: Customize the Template

### 3.1 Update Workflow Name

```yaml
name: Payment Tests  # ← Change this to your test suite name
```

### 3.2 Update Job Name

```yaml
jobs:
  payment-tests:  # ← Change this to match your suite
    name: Payment Tests - ${{ github.event.inputs.environment || 'QA' }}
```

### 3.3 Choose Correct Runner

**For quick/smoke tests:**
```yaml
runs-on: [self-hosted, Linux, X64, azupr-prd2]
```

**For longer tests (claims, invoice, discount, payment):**
```yaml
runs-on: [self-hosted, Linux, X64, azupr-reg1]
```

### 3.4 Update File Paths

Update the `paths` section to match your test directory:

```yaml
on:
  push:
    paths:
      - 'src/tests/testsuites/payment/**'      # ← Your test directory
      - 'playwright.payment.config.js'         # ← Your config file
      - 'package*.json'
  pull_request:
    paths:
      - 'src/tests/testsuites/payment/**'      # ← Your test directory
      - 'playwright.payment.config.js'         # ← Your config file
```

### 3.5 Update Test Command

```yaml
- name: Run Payment Tests
  run: npm run test:payment  # ← Your npm script from package.json
```

### 3.6 Update Artifact Name

```yaml
- name: Upload test artifacts
  if: always()
  uses: actions/upload-artifact@v4
  with:
    name: payment-test-results-${{ github.run_number }}  # ← Unique name
```

### 3.7 Adjust Timeout (Optional)

```yaml
timeout-minutes: 60  # ← Adjust based on your test suite duration
```

**Recommended timeouts:**
- Smoke tests: 30 minutes
- E2E tests: 60 minutes
- Claims/Invoice/Discount: 60 minutes
- Payment: 45 minutes

---

## Step 4: Commit and Push

### 4.1 Add Files to Git

```bash
git add .github/workflows/payment-tests.yml
git add playwright.payment.config.js
git add package.json
```

### 4.2 Commit Changes

```bash
git commit -m "Add Payment Tests workflow with Azure runner azupr-reg1"
```

### 4.3 Push to Repository

```bash
git push origin your-branch-name
```

---

## Step 5: Verify Workflow in GitHub

### 5.1 Navigate to Actions Tab

1. Go to your GitHub repository
2. Click on **Actions** tab
3. You should see "Payment Tests" in the workflow list

### 5.2 Manually Trigger Workflow

1. Click on "Payment Tests" workflow
2. Click **Run workflow** button
3. Select environment (QA, DEV, etc.)
4. Click **Run workflow**

### 5.3 Monitor Execution

1. Click on the running workflow
2. Watch the job progress
3. Check for any errors

### 5.4 Verify Runner Assignment

In the workflow run, you should see:
```
Runner: azupr-reg1 (or azupr-prd2)
```

---

## Step 6: Download and Review Results

### 6.1 Access Artifacts

1. Scroll to bottom of workflow run page
2. Find "Artifacts" section
3. Click on `payment-test-results-XXXX` to download

### 6.2 Review Test Reports

Extract the ZIP file and open:
- `playwright-report/index.html` - HTML report
- `allure-results/` - Allure results (generate report with `npx allure generate`)

---

## Quick Reference: Runner Selection

| Test Suite Type | Runner Label | Use Case |
|----------------|--------------|----------|
| Smoke Tests | `azupr-prd2` | Quick validation tests |
| E2E Tests | `azupr-prd2` | End-to-end user flows |
| Claims Tests | `azupr-reg1` | Claims processing tests |
| Invoice Tests | `azupr-reg1` | Invoice management tests |
| Discount Tests | `azupr-reg1` | Discount calculation tests |
| Payment Tests | `azupr-reg1` | Payment processing tests |

---

## Common Customizations

### Add Scheduled Runs

Add to the `on:` section:

```yaml
on:
  workflow_dispatch:
    # ... existing inputs
  schedule:
    - cron: '0 2 * * *'  # Run daily at 2 AM UTC
    - cron: '0 14 * * 1-5'  # Run weekdays at 2 PM UTC
```

### Add Slack Notifications

Add this step at the end:

```yaml
- name: Notify Slack on Failure
  if: failure()
  run: |
    curl -X POST ${{ secrets.SLACK_WEBHOOK_URL }} \
      -H 'Content-Type: application/json' \
      -d '{
        "text": "❌ Payment Tests Failed",
        "blocks": [{
          "type": "section",
          "text": {
            "type": "mrkdwn",
            "text": "*Workflow:* Payment Tests\n*Environment:* ${{ github.event.inputs.environment }}\n*Branch:* ${{ github.ref }}\n*Run:* <${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}|View Details>"
          }
        }]
      }'
```

### Add Test Sharding

For large test suites, add sharding:

```yaml
jobs:
  payment-tests:
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2, 3, 4]
    name: Payment Tests - Shard ${{ matrix.shard }}/4
    # ... rest of config
    
    steps:
      # ... existing steps
      
      - name: Run Payment Tests
        run: npm run test:payment -- --shard=${{ matrix.shard }}/4
      
      - name: Upload test artifacts
        if: always()
