//https://api.zephyrscale.smartbear.com/v2/testcycle

export interface TestCycleDto {
    id: number;
    key: string;
    name: string;
    description: string;
    plannedStartDate: string
  }