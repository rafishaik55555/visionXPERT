import { Locator, Frame } from '@playwright/test';

export class FrameDropdowns {
  public manufacturerDropdown: Locator;
  public brandDropdown: Locator;
  public modelDropdown: Locator;
  public frameColorDropdown: Locator;
  public lensColorDropdown: Locator;
  public sizeDropdown: Locator;

  public manufacturerTrigger: Locator;
  public brandTrigger: Locator;
  public modelTrigger: Locator;
  public frameColorTrigger: Locator;
  public lensColorTrigger: Locator;
  public sizeTrigger: Locator;

  constructor(frame: Frame) {
    const inputFor = (label: string) =>
      frame.locator(`//label[contains(text(), '${label}') and contains(@class, 'x-form-item-label-top')]/ancestor::td/table/descendant::input`);
    
    const triggerFor = (input: Locator) =>
      input.locator('xpath=./ancestor::td//div[contains(@class, "x-form-arrow-trigger")]');

    this.manufacturerDropdown = inputFor('Manufacturer');
    this.brandDropdown = inputFor('Brand');
    this.modelDropdown = inputFor('Model');
    this.frameColorDropdown = inputFor('Frame Color');
    this.lensColorDropdown = inputFor('Lens Color');
    this.sizeDropdown = inputFor('Size');

    this.manufacturerTrigger = triggerFor(this.manufacturerDropdown);
    this.brandTrigger = triggerFor(this.brandDropdown);
    this.modelTrigger = triggerFor(this.modelDropdown);
    this.frameColorTrigger = triggerFor(this.frameColorDropdown);
    this.lensColorTrigger = triggerFor(this.lensColorDropdown);
    this.sizeTrigger = triggerFor(this.sizeDropdown);
  }
}