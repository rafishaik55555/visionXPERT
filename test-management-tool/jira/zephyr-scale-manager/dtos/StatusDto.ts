//https://api.zephyrscale.smartbear.com/v2/statuses/{statusId}

import { LinkDto } from "./LinkDto";

export interface StatusDto {
    id: string;
    project: LinkDto[];
    name: string;
    description: string;
    index: number;
    color: string;
    archived: boolean;
    default: boolean;
}