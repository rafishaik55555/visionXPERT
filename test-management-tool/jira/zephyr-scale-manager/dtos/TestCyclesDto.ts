export interface TestCyclesResponseDto {
  next: string;
  startAt: number;
  maxResults: number;
  total: number;
  isLast: boolean;
  values: TestCycleResponseDto[];
}

export interface TestCycleResponseDto {
  id: number;
  key: string;
  name: string;
  description: string;
  plannedStartDate: string
}

export interface TestCycleQueryDto {
  projectKey?: string;
  folderId?: number;
  jiraProjectVersionId?: string;
  maxResults?: number;
  startAt?: number;
}
