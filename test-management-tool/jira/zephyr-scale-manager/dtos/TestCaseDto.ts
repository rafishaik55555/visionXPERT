//https://api.zephyrscale.smartbear.com/v2/testcases/{testCaseKey}

import { LinkDto } from "./LinkDto";

export interface TestCaseDto {
    key: string;
    name: string;
    owner: LinkDto;
}