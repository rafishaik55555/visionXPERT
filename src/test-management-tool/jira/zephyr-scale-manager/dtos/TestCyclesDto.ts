// https://api.zephyrscale.smartbear.com/v2/testcycles
import { TestCycleDto } from './TestCycleDto';

export interface TestCyclesDto {
  next: string;
  startAt: number;
  maxResults: number;
  total: number;
  isLast: boolean;
  values: TestCycleDto[];
}

export interface TestCyclesQueryDto {
  projectKey?: string;
  folderId?: number;
  jiraProjectVersionId?: string;
  maxResults?: number;
  startAt?: number;
}
