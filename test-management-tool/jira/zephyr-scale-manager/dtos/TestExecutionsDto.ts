//https://api.zephyrscale.smartbear.com/v2/testexecutions
import { TestExecutionDto } from "./TestExecutionDto";

export interface TestExecutionsDto {
    values: TestExecutionDto[];
}

export interface TestExecutionQueryDto {
    testCycle?: string;
    onlyLastExecutions?: boolean;
    startAt?: number;
    maxResults?: number;
}