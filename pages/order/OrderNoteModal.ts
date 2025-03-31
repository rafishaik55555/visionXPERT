import { Locator, Page, Frame } from '@playwright/test';

export class OrderNoteModal {
  private frame: Frame;
  private orderNoteTextarea: Locator;
  private saveButton: Locator;
  private closeButton: Locator;

  constructor(frame: Frame) {
    this.frame = frame;

    this.orderNoteTextarea = this.frame.locator('//div[contains(text(), \'Order Note\')]/ancestor::div[contains(@class, \'x-window gemini-modal\')]/descendant::textarea');
    this.saveButton = this.frame.locator('//div[contains(text(), \'Order Note\')] /ancestor::div[contains(@class, \'x-window gemini-modal\')] /div[contains(@class, \'x-window-body\')][not(contains(@id, \'patientorderentrymaincontainer_window-\'))] //a[contains(@class, \'x-btn primary-btn\')][not(contains(@style, \'display: none\'))]');
    this.closeButton = this.frame.locator('//div[contains(text(), \'Order Note\')] /ancestor::div[contains(@class, \'x-window gemini-modal\')][not(contains(@id, \'patientorderentrymaincontainer_window-\'))]/descendant::a[contains(@class, \'cancel-button\')]');
  }

  async addOrderNote(noteText: string) {
    await this.orderNoteTextarea.fill(noteText);
    await this.saveButton.click();
  }

  async closeModal() {
    await this.closeButton.click();
  }
}
