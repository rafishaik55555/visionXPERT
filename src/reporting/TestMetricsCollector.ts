import { TestCase, TestResult } from '@playwright/test/reporter';

export interface TestMetrics {
  testId: string;
  testName: string;
  status: 'passed' | 'failed' | 'skipped' | 'timedOut';
  duration: number;
  retryCount: number;
  errorMessage?: string;
  browser: string;
  environment: string;
  timestamp: Date;
  screenshots: string[];
  pageLoadTimes: number[];
  memoryUsage?: number;
}

export class TestMetricsCollector {
  private metrics: TestMetrics[] = [];

  collectTestMetrics(test: TestCase, result: TestResult): TestMetrics {
    const metric: TestMetrics = {
      testId: test.id,
      testName: test.title,
      status: result.status,
      duration: result.duration,
      retryCount: result.retry,
      errorMessage: result.error?.message,
      browser: test.parent.project()?.name || 'unknown',
      environment: process.env.TEST_ENV || 'uat',
      timestamp: new Date(result.startTime),
      screenshots: result.attachments
        .filter(att => att.contentType.includes('image'))
        .map(att => att.path || ''),
      pageLoadTimes: this.extractPageLoadTimes(result),
      memoryUsage: this.extractMemoryUsage(result),
    };

    this.metrics.push(metric);
    return metric;
  }

  private extractPageLoadTimes(result: TestResult): number[] {
    // Extract page load times from test steps or traces
    return result.steps
      .filter(step => step.title.includes('navigation') || step.title.includes('load'))
      .map(step => step.duration);
  }

  private extractMemoryUsage(result: TestResult): number | undefined {
    // Extract memory usage if available in traces
    return undefined; // Implement based on your trace data
  }

  generateReport(): {
    summary: {
      totalTests: number;
      passed: number;
      failed: number;
      skipped: number;
      averageDuration: number;
      slowestTest: TestMetrics | null;
      fastestTest: TestMetrics | null;
    };
    details: TestMetrics[];
  } {
    const passed = this.metrics.filter(m => m.status === 'passed').length;
    const failed = this.metrics.filter(m => m.status === 'failed').length;
    const skipped = this.metrics.filter(m => m.status === 'skipped').length;
    const totalDuration = this.metrics.reduce((sum, m) => sum + m.duration, 0);
    
    const sortedByDuration = [...this.metrics].sort((a, b) => b.duration - a.duration);
    
    return {
      summary: {
        totalTests: this.metrics.length,
        passed,
        failed,
        skipped,
        averageDuration: totalDuration / this.metrics.length || 0,
        slowestTest: sortedByDuration[0] || null,
        fastestTest: sortedByDuration[sortedByDuration.length - 1] || null,
      },
      details: this.metrics,
    };
  }

  exportToJSON(filePath: string): void {
    const fs = require('fs');
    const report = this.generateReport();
    fs.writeFileSync(filePath, JSON.stringify(report, null, 2));
  }

  getMetrics(): TestMetrics[] {
    return this.metrics;
  }

  clearMetrics(): void {
    this.metrics = [];
  }
}