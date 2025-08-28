import { Page, Locator } from '@playwright/test';

export interface LocatorStrategy {
  testId?: string;
  css?: string;
  text?: string;
  role?: string;
  label?: string;
  placeholder?: string;
  xpath?: string;
}

export class LocatorBuilder {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Build a robust locator with multiple fallback strategies
   */
  build(strategies: LocatorStrategy): Locator {
    const selectors: string[] = [];

    // Priority order: testId > role > text > css > xpath
    if (strategies.testId) {
      selectors.push(`[data-testid="${strategies.testId}"]`);
    }

    if (strategies.role) {
      selectors.push(`[role="${strategies.role}"]`);
    }

    if (strategies.label) {
      selectors.push(`[aria-label="${strategies.label}"]`);
      selectors.push(`label:has-text("${strategies.label}") >> input`);
    }

    if (strategies.placeholder) {
      selectors.push(`[placeholder*="${strategies.placeholder}" i]`);
    }

    if (strategies.text) {
      selectors.push(`text="${strategies.text}"`);
      selectors.push(`*:has-text("${strategies.text}")`);
    }

    if (strategies.css) {
      selectors.push(strategies.css);
    }

    if (strategies.xpath) {
      selectors.push(`xpath=${strategies.xpath}`);
    }

    // Combine all selectors with fallback strategy
    const combinedSelector = selectors.join(', ');
    return this.page.locator(combinedSelector);
  }

  /**
   * Build button locator with common patterns
   */
  buildButton(text: string, additionalStrategies?: Partial<LocatorStrategy>): Locator {
    return this.build({
      testId: `${text.toLowerCase().replace(/\s+/g, '-')}-button`,
      role: 'button',
      text,
      css: `button:has-text("${text}"), input[type="submit"][value="${text}"]`,
      ...additionalStrategies
    });
  }

  /**
   * Build input field locator with common patterns
   */
  buildInput(fieldName: string, additionalStrategies?: Partial<LocatorStrategy>): Locator {
    const normalizedName = fieldName.toLowerCase().replace(/\s+/g, '');
    
    return this.build({
      testId: `${normalizedName}-input`,
      label: fieldName,
      placeholder: fieldName,
      css: `input[name*="${normalizedName}" i], input[id*="${normalizedName}" i]`,
      ...additionalStrategies
    });
  }

  /**
   * Build dropdown/select locator with common patterns
   */
  buildDropdown(fieldName: string, additionalStrategies?: Partial<LocatorStrategy>): Locator {
    const normalizedName = fieldName.toLowerCase().replace(/\s+/g, '');
    
    return this.build({
      testId: `${normalizedName}-select`,
      role: 'combobox',
      label: fieldName,
      css: `select[name*="${normalizedName}" i], [role="combobox"]:near(:text("${fieldName}"))`,
      ...additionalStrategies
    });
  }

  /**
   * Build table cell locator with common patterns
   */
  buildTableCell(columnName: string, rowValue: string): Locator {
    return this.build({
      css: `table tr:has-text("${rowValue}") td[data-column="${columnName}"]`,
      xpath: `//table//tr[contains(., "${rowValue}")]//td[@data-column="${columnName}" or contains(@class, "${columnName}")]`
    });
  }

  /**
   * Build modal locator with common patterns
   */
  buildModal(modalTitle?: string): Locator {
    const strategies: LocatorStrategy = {
      role: 'dialog',
      css: '.modal, .dialog, [role="dialog"]'
    };

    if (modalTitle) {
      strategies.text = modalTitle;
      strategies.css += `, .modal:has-text("${modalTitle}"), .dialog:has-text("${modalTitle}")`;
    }

    return this.build(strategies);
  }

  /**
   * Build form field locator that works with various form structures
   */
  buildFormField(fieldLabel: string, fieldType: 'input' | 'select' | 'textarea' = 'input'): Locator {
    const normalizedLabel = fieldLabel.toLowerCase().replace(/\s+/g, '');
    
    return this.build({
      testId: `${normalizedLabel}-${fieldType}`,
      label: fieldLabel,
      css: [
        `${fieldType}[name*="${normalizedLabel}" i]`,
        `${fieldType}[id*="${normalizedLabel}" i]`,
        `label:has-text("${fieldLabel}") >> ${fieldType}`,
        `.field:has-text("${fieldLabel}") ${fieldType}`,
        `.form-group:has-text("${fieldLabel}") ${fieldType}`
      ].join(', ')
    });
  }
}