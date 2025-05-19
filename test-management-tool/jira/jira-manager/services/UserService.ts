import { JiraClient } from "../clients/JiraClient";
import { UserDto, UserQueryDto } from "../dtos/UserDto";

export class UserService {
    private jiraClient: JiraClient;

    constructor(userName: string, userToken: string) {
        this.jiraClient = new JiraClient(userName, userToken);

    }

    async getUser(query: UserQueryDto): Promise<UserDto> {
        const response = await this.jiraClient.get<UserDto>('/user',query);
        return response;
    }
}