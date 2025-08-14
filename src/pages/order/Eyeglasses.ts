import { BaseOrder } from '@pages/order/BaseOrder';
import type { Locator, Page, Response as PWResponse } from '@playwright/test';
import { FrameDropdowns } from '@pages/common/FrameDropdowns';

// Need to move these types to another location:
type Eye = 'OD' | 'OS' | 'OU';

type EyeglassField =
  | 'Sphere'
  | 'Cyl'
  | 'Axis'
  | 'HPrism'
  | 'VPrism'
  | 'Add'
  | 'DistPD'
  | 'NearPD'
  | 'SegHt'
  | 'OC'
  | 'BC';

type FrameDropdown =
  | 'manufacturer'
  | 'brand'
  | 'model'
  | 'frameColor'
  | 'lensColor'
  | 'size';

export class EyeglassesOrder extends BaseOrder {
  public frameDropdowns!: FrameDropdowns;

  public inputs: Record<Eye, Partial<Record<EyeglassField, Locator>>> = {
    OD: {},
    OS: {},
    OU: {}
  };

  // Header
  private eyeglassesOrderHeader!: Locator;

  // Lens Product
  public skuInput!: Locator;
  public lensProductDropdown!: Locator;
  public lensTypeDropdown!: Locator;
  public designDropdown!: Locator;
  public materialDropdown!: Locator;
  public thicknessTypeDropdown!: Locator;
  public thicknessODInput!: Locator;
  public thicknessOSInput!: Locator;
  public splitLensLink!: Locator;

  // Lens Personalization
  public headEyeRatioInput!: Locator;
  public stabilityCoefficientInput!: Locator;
  public eyeRotationCenterODInput!: Locator;
  public eyeRotationCenterOSInput!: Locator;
  public headCapeInput!: Locator;
  public readingDistanceInput!: Locator;
  public progressionLengthInput!: Locator;
  public leadingDominantEyeDropdown!: Locator;
  public initialsInput!: Locator;
  public nvbInput!: Locator;

  // Frame Section
  public frameInventoryTab!: Locator;
  public frameSupplierTab!: Locator;
  public framePatientsOwnTab!: Locator;
  public frameLaboratoryTab!: Locator;
  public frameSkuInput!: Locator;
  public frameSearchButton!: Locator;
  public clearFrameSearchLink!: Locator;
  public inventoryOnHandText!: Locator;

  // Source
  public visionWebOrderButton!: Locator;
  public manualOrderButton!: Locator;
  public supplierDropdown!: Locator;
  public billingAccountDropdown!: Locator;
  public jobTypeDropdown!: Locator;
  public frameTypeDropdown!: Locator;
  public supplierInvoiceInput!: Locator;
  public supplierTrayInput!: Locator;
  public expectedDeliveryDateInput!: Locator;
  public specialInstructionsInput!: Locator;
  public specialInstructionsNoteLabel!: Locator;

  private static readonly SAVE_QUOTE_PATH =
    /\/Uprise\/PMS\/EyeGlassOrderEntry\/SaveQuote$/;

  constructor(page: Page) {
    super(page);
  }

  async init() {
    await super.init();

    this.frameDropdowns = new FrameDropdowns(this.frame);

    this.eyeglassesOrderHeader = this.frame.locator('label.x-form-item-label:has-text("Eyeglasses")');

    // Lens Product
    this.skuInput = this.frame.locator('#Eyeglasses_SKU__c');
    this.lensProductDropdown = this.frame.locator('#Eyeglasses_Lens_Product_OD_c');
    this.lensTypeDropdown = this.frame.locator('#Eyeglasses_Lens_Type_OD__c');
    this.designDropdown = this.frame.locator('#Eyeglasses_Lens_Design_OD__c');
    this.materialDropdown = this.frame.locator('#Eyeglasses_Lens_Material_OD__c');
    this.thicknessTypeDropdown = this.frame.locator('#Eyeglasses_Thickness_Type__c');
    this.thicknessODInput = this.frame.locator('#Eyeglasses_Thickness_OD__c');
    this.thicknessOSInput = this.frame.locator('#Eyeglasses_Thickness_OS__c');
    this.splitLensLink = this.frame.locator('a:has-text("Split Lens")');

    // Lens Personalization
    this.headEyeRatioInput = this.frame.locator('#Eyeglasses_HE_Ratio__c');
    this.stabilityCoefficientInput = this.frame.locator('#Eyeglasses_Stability_Coeff__c');
    this.eyeRotationCenterODInput = this.frame.locator('#Eyeglasses_Rotation_Center_OD__c');
    this.eyeRotationCenterOSInput = this.frame.locator('#Eyeglasses_Rotation_Center_OS__c');
    this.headCapeInput = this.frame.locator('#Eyeglasses_Head_Cape__c');
    this.readingDistanceInput = this.frame.locator('#Eyeglasses_Read_Dist__c');
    this.progressionLengthInput = this.frame.locator('#Eyeglasses_Prog_Length__c');
    this.leadingDominantEyeDropdown = this.frame.locator('#Eyeglasses_Dominant_Eye__c');
    this.initialsInput = this.frame.locator('#Eyeglasses_Initials__c');
    this.nvbInput = this.frame.locator('#Eyeglasses_NVB__c');

    // Frame
    this.frameInventoryTab = this.frame.locator(
      '//div[starts-with(@id, "patientorderentrycontentcontainer")]'
      + '//div[contains(@class, "orderSectionTitle") and normalize-space(.)="Frame"]'
      + '/parent::div//a[normalize-space(.)="Inventory"]'
    );
    this.frameSupplierTab = this.frame.locator(
      '//div[starts-with(@id, "patientorderentrycontentcontainer")]'
      + '//div[contains(@class, "orderSectionTitle") and normalize-space(.)="Frame"]'
      + '/parent::div//a[normalize-space(.)="Frame Supplier"]'
    );
    this.framePatientsOwnTab = this.frame.locator(
      '//div[starts-with(@id, "patientorderentrycontentcontainer")]'
      + '//div[contains(@class, "orderSectionTitle") and normalize-space(.)="Frame"]'
      + '/parent::div//a[normalize-space(.)="Patient\'s Own"]'
    );
    this.frameLaboratoryTab = this.frame.locator(
      '//div[starts-with(@id, "patientorderentrycontentcontainer")]'
      + '//div[contains(@class, "orderSectionTitle") and normalize-space(.)="Frame"]'
      + '/parent::div//a[normalize-space(.)="Laboratory"]'
    );
    this.frameSkuInput = this.frame.locator('#Eyeglasses_FPC');
    this.frameSearchButton = this.frame.locator(''); // TODO
    this.clearFrameSearchLink = this.frame.locator(''); // TODO
    this.inventoryOnHandText = this.frame.locator(''); // TODO

    // Source
    this.visionWebOrderButton = this.frame.locator('//div[starts-with(@id, "ordersource-")]/descendant::a[normalize-space(.)="VisionWeb Order"]');
    this.manualOrderButton = this.frame.locator('//div[starts-with(@id, "ordersource-")]/descendant::a[normalize-space(.)="Manual Order"]');
    this.supplierDropdown = this.frame.locator('#Eyeglasses_Lab_Location__c');
    this.billingAccountDropdown = this.frame.locator('#Eyeglasses_Billing_Location__c');
    this.jobTypeDropdown = this.frame.locator('#Eyeglasses_Job_Type__c');
    this.frameTypeDropdown = this.frame.locator('#Eyeglasses_Frame_Type__c');
    this.supplierInvoiceInput = this.frame.locator('#Eyeglasses_Lab_Invoice_Number__c');
    this.supplierTrayInput = this.frame.locator('#Eyeglasses_Tray_Number__c');
    this.expectedDeliveryDateInput = this.frame.locator('#Eyeglasses_Expected_Delivery__c');
    this.specialInstructionsInput = this.frame.locator('#Eyeglasses_Special_Instructions__c');
    this.specialInstructionsNoteLabel = this.frame.locator(
      '//input[@id="Eyeglasses_Special_Instructions__c"]/ancestor::div[contains(@class, "x-box-target")]//label[contains(@class, "x-component-default") and contains(text(), "Note:")]'
    );

    const fields: EyeglassField[] = [
      'Sphere',
      'Cyl',
      'Axis',
      'HPrism',
      'VPrism',
      'Add',
      'DistPD',
      'NearPD',
      'SegHt',
      'OC',
      'BC'
    ];

    const eyes: Eye[] = ['OD', 'OS', 'OU'];

    for (const eye of eyes) {
      for (const field of fields) {
        const id = `#Eyeglasses_${field}_${eye}__c`;
        this.inputs[eye][field] = this.frame.locator(id);
      }
    }
  }

  /**
   * Utility to get a specific locator
   * Might need a refactor here?
   */
  getInput(eye: Eye, field: EyeglassField): Locator {
    return this.inputs[eye][field]!;
  }

  async verifyEyeglassesOrderIsVisible() {
    await this.eyeglassesOrderHeader.waitFor();
  }

  async selectLensProductDropdownOption(field: keyof EyeglassesOrder, optionText: string) {
    const input = this[field] as Locator;
    if (!input) {
      throw new Error(`Dropdown input "${field}" not found on EyeglassesOrder.`);
    }

    const trigger = input.locator('xpath=./ancestor::td/descendant::div[contains(@class, "x-form-arrow-trigger")]');

    await this.dropdownHelper.openDropdown(trigger);
    await this.dropdownHelper.selectDropdownOption(optionText);
  }

  async selectRandomLensProductDropdown(field: keyof EyeglassesOrder) {
    const input = this[field] as Locator;
    const trigger = input.locator('xpath=./ancestor::td/descendant::div[contains(@class, "x-form-arrow-trigger")]');

    await this.dropdownHelper.openDropdown(trigger);
    await this.dropdownHelper.selectRandomDropdownOption();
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

  async selectSourceDropdownOption(field: keyof EyeglassesOrder, optionText: string) {
    const input = this[field] as Locator;
    if (!input) {
      throw new Error(`Dropdown input "${field}" not found on EyeglassesOrder.`);
    }

    const trigger = input.locator('xpath=./ancestor::td/descendant::div[contains(@class, "x-form-arrow-trigger")]');

    await this.dropdownHelper.openDropdown(trigger);
    await this.dropdownHelper.selectDropdownOption(optionText);
  }

  async waitForSpecialInstructionsNoteToDisappear() {
    await this.specialInstructionsNoteLabel.waitFor({ state: 'hidden' });
  }

  async clickSaveAndWait200(): Promise<PWResponse> {
    const [resp] = await Promise.all([
      this.page.waitForResponse(r => {
        try {
          const u = new URL(r.url());
          return EyeglassesOrder.SAVE_QUOTE_PATH.test(u.pathname) &&
                 r.request().method() === 'POST' &&
                 r.status() === 200;
        } catch {
          return false;
        }
      }),
      this.clickRxOrderActionButton('Save')
    ]);
    return resp;
  }
}
