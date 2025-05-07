//https://api.zephyrscale.smartbear.com/v2/testcases/{testCaseKey}

export interface TestCaseDto {
    id: number;
    key: string;
    name: string;
    projectKey: string;//linkDto - not required for trend report
    owner: string; //linkDto - not required for trend report
}