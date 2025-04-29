export interface CreateTestCycleDto {
  name: string;
  projectKey: string;
  description?: string;
  folderId?: string;
}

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
