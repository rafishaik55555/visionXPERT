import { ZephyrScaleClient } from '../clients/ZephyrScaleClient';
import { StatusDto } from '../dtos/StatusDto';

export class TestStatusService {
  private zephyrScaleClient: ZephyrScaleClient;

  constructor(url: string, apiToken: string) {
    this.zephyrScaleClient = new ZephyrScaleClient(url, apiToken);
  }

  async getStatus(path: string): Promise<StatusDto> {
    const response = await this.zephyrScaleClient.get<StatusDto>(path);
    return response;
  }
}
