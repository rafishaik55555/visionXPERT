//customized dto
export interface TestCaseResultDto {
  testCaseKey: string;
  testCaseDescription: string;
  testCasesOwner: string;
  testCycleKeyResult: Map<string, string>;
}
