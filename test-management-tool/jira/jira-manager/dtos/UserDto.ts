//https://developer.atlassian.com/cloud/jira/platform/rest/v2/api-group-users/#api-rest-api-2-user-get

export interface UserDto {
    displayName: string;
}

export interface UserQueryDto {
    accountId: string;
}
