//https://api.zephyrscale.smartbear.com/v2/testexecutions
import { TestExecutionDto } from "./TestExecutionDto";

export interface TestExecutionsDto {
    next: string;
    startAt: number;
    maxResults: number;
    total: number;
    isLast: boolean;
    values: TestExecutionDto[];
}

export interface TestExecutionsQueryDto {
    testCycle?: string;
    onlyLastExecutions?: boolean;
    startAt?: number;
    maxResults?: number;
}