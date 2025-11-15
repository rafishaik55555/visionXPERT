import { getHelperConfig } from '../../../config/utils/configLoader';
import { GetInboxRequest, GetMessageRequest, MailinatorClient } from 'mailinator-client';

// Replace with your Mailinator API token and inbox name
export class Mailinator {
  private mailinatorClient: MailinatorClient;

  constructor() {
    const helperConfig = getHelperConfig();
    this.mailinatorClient = new MailinatorClient(helperConfig.Mailinator.Token);
  }

  async getInboxRequest(domainName: string): Promise<any> {
    return await this.mailinatorClient.request(
      new GetInboxRequest(domainName)
    );
  }

  async getMessage(domainName: string, messageId: string): Promise<any> {
    return await this.mailinatorClient.request(
      new GetMessageRequest(domainName, messageId)
    );
  }

  async getMessageInbox(domainName: string, inboxName: string): Promise<any> {
    return await this.mailinatorClient.request(
      new GetInboxRequest(domainName, inboxName)
    );
  }

  async waitForMessageInInbox(domainName: string, inboxName: string, timeoutMs: number): Promise<any> {
    const intervalMs = 1000; // Default polling interval
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const inboxResponse = await this.mailinatorClient.request(
        new GetInboxRequest(domainName, inboxName)
      );
      // The actual messages are in inboxResponse.result.msgs
      if (inboxResponse && inboxResponse.result && Array.isArray(inboxResponse.result.msgs) && inboxResponse.result.msgs.length > 0) {
        return inboxResponse;
      }
      await new Promise(res => setTimeout(res, intervalMs));
    }
    return new Error(`Timeout reached while waiting for messages in inbox ${inboxName} at domain ${domainName}`);
  }
}
