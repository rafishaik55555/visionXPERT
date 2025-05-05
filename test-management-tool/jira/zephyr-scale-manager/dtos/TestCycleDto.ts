export interface TestCycleResponseDto {
  id: string;
  key: string;
  name: string;
  projectKey: string;
  description: string;
  folderId: string;
  createdOn: string;
  createdBy: string;
}

export class TestCycleQueryDto {
  projectKey?: string;
  folderId?: string;
  versionId?: string;
  maxResults?: number;
  startAt?: number;
}
