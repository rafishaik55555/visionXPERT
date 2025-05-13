//https://api.zephyrscale.smartbear.com/v2/testexecutions
import { TestExecutionDto } from "./TestExecutionDto";

export interface TestExecutionsDto {
    values: TestExecutionDto[];
}
