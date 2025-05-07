import { TestCaseResultDto } from "./TestCaseResultDto";
import { TestCycleResultSummaryDto } from "./TestCycleResultSummaryDto";

//customized dto
export interface ExecutionReportDto {
    headers: string[];
    testCaseKeyResults: Record<string, TestCaseResultDto>;
    testCycleKeySummary: Record<string, TestCycleResultSummaryDto>;
}