import { BaseOrder } from '@pages/order/BaseOrder';
import { Locator, Page } from '@playwright/test';
import { FrameDropdowns } from '@pages/common/FrameDropdowns';

type FrameDropdown =
  | 'manufacturer'
  | 'brand'
  | 'model'
  | 'frameColor'
  | 'lensColor'
  | 'size';

export class FrameOnlyOrder extends BaseOrder {
  public frameDropdowns!: FrameDropdowns;

  public frameOnlyOrderHeader!: Locator;
  public frameOnlyInventoryTab!: Locator;
  public frameOnlyFrameSupplierTab!: Locator;

  constructor(page: Page) {
    super(page);
  }

  async init() {
    await super.init();

    this.frameDropdowns = new FrameDropdowns(this.frame);

    // Header
    this.frameOnlyOrderHeader = this.frame.locator('label.x-form-item-label:has-text("Frame Only")');

    // Frame
    this.frameOnlyInventoryTab = this.frame.locator(
      '//div[starts-with(@id, "patientframeonlyentrycontentcontainer")]'
      + '//div[contains(@class, "orderSectionTitle") and normalize-space(.)="Frame"]'
      + '/parent::div//a[normalize-space(.)="Inventory"]'
    );
    this.frameOnlyFrameSupplierTab = this.frame.locator(
      '//div[starts-with(@id, "patientframeonlyentrycontentcontainer")]'
      + '//div[contains(@class, "orderSectionTitle") and normalize-space(.)="Frame"]'
      + '/parent::div//a[normalize-space(.)="Frame Supplier"]'
    );
  }

  async verifyFrameOnlyOrderHeaderIsVisible() {
    await this.frameOnlyOrderHeader.waitFor();
  }

    // Select a prescription type
  async selectPrescriptionType(type: string = 'Frame Only') {
    await this.frameLocator.locator(`a:has-text('${type}')`).click();
  }

  async selectFrameDropdownOption(field: FrameDropdown, optionText: string) {
    const triggerMap = {
      manufacturer: this.frameDropdowns.manufacturerTrigger,
      brand: this.frameDropdowns.brandTrigger,
      model: this.frameDropdowns.modelTrigger,
      frameColor: this.frameDropdowns.frameColorTrigger,
      lensColor: this.frameDropdowns.lensColorTrigger,
      size: this.frameDropdowns.sizeTrigger
    };

    const trigger = triggerMap[field];
    await this.dropdownHelper.openDropdown(trigger);
    await this.dropdownHelper.selectDropdownOption(optionText);
  }

  async selectRandomFrameDropdownOption(field: FrameDropdown) {
    const triggerMap: Record<FrameDropdown, Locator> = {
      manufacturer: this.frameDropdowns.manufacturerTrigger,
      brand: this.frameDropdowns.brandTrigger,
      model: this.frameDropdowns.modelTrigger,
      frameColor: this.frameDropdowns.frameColorTrigger,
      lensColor: this.frameDropdowns.lensColorTrigger,
      size: this.frameDropdowns.sizeTrigger
    };

    const trigger = triggerMap[field];
    await this.dropdownHelper.openDropdown(trigger);
    await this.dropdownHelper.selectRandomDropdownOption();
  }
}
