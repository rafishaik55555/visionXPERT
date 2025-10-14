#!/bin/bash
set -e

# Set environment variables
export APP_ENV=${APP_ENV:-QA}
export CI=true

echo "=========================================="
echo "Running tests in environment: $APP_ENV"
echo "=========================================="

# Set BASE_URL based on environment
case "$APP_ENV" in
  UAT)
    export BASE_URL="https://uat-auth.visionx.solutions"
    echo "Using UAT URL: $BASE_URL"
    ;;
  PP1)
    export BASE_URL="${PP1_URL}"
    echo "Using PP1 URL: $BASE_URL"
    ;;
  PP2)
    export BASE_URL="${PP2_URL}"
    echo "Using PP2 URL: $BASE_URL"
    ;;
  DEV)
    export BASE_URL="${DEV_URL}"
    echo "Using DEV URL: $BASE_URL"
    ;;
  QA)
    export BASE_URL="${QA_URL}"
    echo "Using QA URL: $BASE_URL"
    ;;
  *)
    echo "Unknown environment: $APP_ENV"
    exit 1
    ;;
esac

# Validate BASE_URL is set
if [ -z "$BASE_URL" ]; then
  echo "ERROR: BASE_URL is not set for environment $APP_ENV"
  exit 1
fi

echo "Test Configuration:"
echo "  Environment: $APP_ENV"
echo "  Base URL: $BASE_URL"
echo "  Config File: ${CONFIG_FILE:-default}"
echo "  Test File: ${TEST_FILE:-all tests}"
echo "  Test Command: ${TEST_COMMAND:-default}"
echo "=========================================="

# Run tests based on parameters
if [ -n "$TEST_FILE" ]; then
  echo "Running specific test file: $TEST_FILE"
  npx playwright test "$TEST_FILE" --config="$CONFIG_FILE"
elif [ -n "$SHARD" ]; then
  echo "Running test suite: $TEST_COMMAND with shard: $SHARD"
  npm run "$TEST_COMMAND" -- --shard="$SHARD"
else
  echo "Running test suite: $TEST_COMMAND"
  npm run "$TEST_COMMAND"
fi

# Capture exit code
TEST_EXIT_CODE=$?

echo "=========================================="
if [ $TEST_EXIT_CODE -eq 0 ]; then
  echo "Tests completed successfully!"
else
  echo "Tests failed with exit code: $TEST_EXIT_CODE"
fi
echo "=========================================="

# Exit with test result code
exit $TEST_EXIT_CODE
