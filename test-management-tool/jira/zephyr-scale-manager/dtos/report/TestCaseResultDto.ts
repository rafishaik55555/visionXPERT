// customized dto
export interface TestCaseResultDto {
  testCaseKey: string;
  testCaseDescription: string;
  testCasesOwner: string;
  testCycleKeyResult: Record<string, string>;
}
