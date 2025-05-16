//customized dto
export interface TestCycleResultSummaryDto {
    testCycleKey: string;
    testCycleDate: string;
    testCycleDescription: string;
    resultCount: Record<string, number>;
    total: number;
}