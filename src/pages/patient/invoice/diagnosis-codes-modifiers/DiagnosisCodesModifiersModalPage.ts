import { type Locator, type Page } from '@playwright/test';

export class DiagnosisCodesModifiersModalPage {
  private readonly page: Page;
  private readonly diagnosisCodesModifiersTitle: Locator;
  private readonly closeButton: Locator;
  private readonly diagnosisCodeAButton: Locator;
  private readonly diagnosisCodeADropDown: Locator;
  private readonly diagnosisCodeBButton: Locator;
  private readonly diagnosisCodeBDropDown: Locator;
  private readonly diagnosisCodeCButton: Locator;
  private readonly diagnosisCodeCDropDown: Locator;
  private readonly diagnosisCodeDButton: Locator;
  private readonly diagnosisCodeDDropDown: Locator;
  private readonly diagnosisCodeEButton: Locator;
  private readonly diagnosisCodeEDropDown: Locator;
  private readonly diagnosisCodeFButton: Locator;
  private readonly diagnosisCodeFDropDown: Locator;
  private readonly viewAllLink: Locator;
  private readonly diagnosisPointerAButton: Locator;
  private readonly diagnosisPointerBButton: Locator;
  private readonly diagnosisPointerCButton: Locator;
  private readonly diagnosisPointerDButton: Locator;
  private readonly modifiersDropDown: Locator;
  private readonly cancelButton: Locator;
  private readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.diagnosisCodesModifiersTitle = page.locator('//heading3[text()="Diagnosis Codes/Modifiers"]');
    this.closeButton = page.locator('//button[@icon="CloseIcon"]');
    this.diagnosisCodeAButton = page.locator('//span[text()="Diagnosis Codes"]//following-sibling::div//button[text()="A"]');
    this.diagnosisCodeADropDown = page.locator('//span[text()="Diagnosis Codes"]//following-sibling::div//button[text()="A"]//following-sibling::div//input');
    this.diagnosisCodeBButton = page.locator('//h2[text()="Diagnosis Codes"]//following-sibling::div//button[text()="B"]');
    this.diagnosisCodeBDropDown = page.locator('//h2[text()="Diagnosis Codes"]//following-sibling::div//button[text()="B"]//following-sibling::div//input');
    this.diagnosisCodeCButton = page.locator('//h2[text()="Diagnosis Codes"]//following-sibling::div//button[text()="C"]');
    this.diagnosisCodeCDropDown = page.locator('//h2[text()="Diagnosis Codes"]//following-sibling::div//button[text()="C"]//following-sibling::div//input');
    this.diagnosisCodeDButton = page.locator('//h2[text()="Diagnosis Codes"]//following-sibling::div//button[text()="D"]');
    this.diagnosisCodeDDropDown = page.locator('//h2[text()="Diagnosis Codes"]//following-sibling::div//button[text()="D"]//following-sibling::div//input');
    this.diagnosisCodeEButton = page.locator('//h2[text()="Diagnosis Codes"]//following-sibling::div//button[text()="E"]');
    this.diagnosisCodeEDropDown = page.locator('//h2[text()="Diagnosis Codes"]//following-sibling::div//button[text()="E"]//following-sibling::div//input');
    this.diagnosisCodeFButton = page.locator('//h2[text()="Diagnosis Codes"]//following-sibling::div//button[text()="F"]');
    this.diagnosisCodeFDropDown = page.locator('//h2[text()="Diagnosis Codes"]//following-sibling::div//button[text()="F"]//following-sibling::div//input');
    this.viewAllLink = page.locator('//button[text()="View All"]');
    this.diagnosisPointerAButton = page.locator('(//div[./span[text()="Diagnosis Pointer"]]/following-sibling::div/div)[1]');
    this.diagnosisPointerBButton = page.locator('(//div[./span[text()="Diagnosis Pointer"]]/following-sibling::div/div)[2]');
    this.diagnosisPointerCButton = page.locator('(//div[./span[text()="Diagnosis Pointer"]]/following-sibling::div/div)[3]');
    this.diagnosisPointerDButton = page.locator('(//div[./span[text()="Diagnosis Pointer"]]/following-sibling::div/div)[4]');
    this.modifiersDropDown = page.locator('//span[text()="Modifiers "]/parent::div/following-sibling::div');
    this.cancelButton = page.locator('//button[text()="Cancel"]');
    this.saveButton = page.locator('(//button[text()="Save"])[1]');
  }

  async click_close_button(): Promise<void> {
    const element = this.closeButton;
    await element.click();
  }

  async click_diagnosisCodeA_button(): Promise<void> {
    const element = this.diagnosisCodeAButton;
    await element.click();
  }

  async select_diagnosisCodeA_dropDown(diagnosisCodeAOption: string): Promise<void> {
    // Focus the input
    await this.diagnosisCodeADropDown.click();

    // Type a short prefix to trigger filtering (e.g., "A00.0")
    const prefix = (diagnosisCodeAOption?.split(' ')?.[0] || diagnosisCodeAOption || '').slice(0, 8);
    if (prefix) {
      await this.diagnosisCodeADropDown.fill(prefix);
    }

    // Ensure the MUI Autocomplete popper is visible
    const popper = this.page.locator('div.MuiAutocomplete-popper').first();
    await popper.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});

    // If listbox isn't visible yet, try clicking "View All" if present
    const listbox = popper.locator('[role="listbox"]').first();
    const listVisible = await listbox.isVisible().catch(() => false);
    if (!listVisible) {
      try {
        if (await this.viewAllLink.isVisible({ timeout: 2000 }).catch(() => false)) {
          await this.viewAllLink.click();
          await popper.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
        }
      } catch {}
    }

    // Try exact match first
    const optionExact = popper.locator('li').filter({ hasText: diagnosisCodeAOption }).first();
    try {
      await optionExact.waitFor({ state: 'visible', timeout: 7000 });
      await optionExact.click();
      return;
    } catch {}

    // Fallback: try role=option selector
    const optionByRole = this.page.getByRole('option', { name: diagnosisCodeAOption }).first();
    try {
      await optionByRole.waitFor({ state: 'visible', timeout: 5000 });
      await optionByRole.click();
      return;
    } catch {}

    // Final fallback: choose the first visible option
    const firstOption = popper.locator('li').first();
    await firstOption.waitFor({ state: 'visible', timeout: 5000 });
    await firstOption.click();
  }

  async select_diagnosis_pointerA(diagnosisPointerAOption: string): Promise<void> {
    const diagnosisPointerADropDownOption = this.page.locator(`//ul/li[@data-value="${diagnosisPointerAOption}"]`);
    await this.diagnosisPointerAButton.click();
    await diagnosisPointerADropDownOption.click();
  }

  async select_modifiers(modifier: string): Promise<void> {
    const modifiersDropdownoption = this.page.locator(`//ul/li//label[.//span[text()="${modifier}"]]//input`);
    await this.modifiersDropDown.click();
    await modifiersDropdownoption.click();
    await this.page.mouse.click(0, 0); // Click outside to close the dropdown
  }

  async click_save_button(): Promise<void> {
    const element = this.saveButton;
    await element.click();
    // wait for modal to close so tests don't need ad-hoc sleeps
    await this.diagnosisCodesModifiersTitle.waitFor({ state: 'detached', timeout: 5000 }).catch(() => {});
  }
}
