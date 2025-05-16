//customized dto
export interface TestCycleResultSummaryDto {
    testCycleKey: string;
    testCycleDate: string;
    testCycleDescription: string;
    resultCount: Map<string, number>;
    total: number;
}