//https://api.zephyrscale.smartbear.com/v2/testexecutions
import { LinkDto } from "./LinkDto";

export interface TestExecutionDto {
    testExecutionStatus: LinkDto[]
}