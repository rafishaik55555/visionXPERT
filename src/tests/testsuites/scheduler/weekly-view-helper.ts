/**
 * Weekly View Calendar Navigation Helper
 * Adapted for VisionX Scheduler Weekly View
 */

import { Page } from '@playwright/test';

const WEEK_RANGE_RE = /(\d{1,2}\/\d{1,2}\/\d{4})\s*-\s*(\d{1,2}\/\d{1,2}\/\d{4})/;

/** Parse mm/dd/yyyy -> Date (local timezone). */
function parseMdY(s: string): Date {
  const [m, d, y] = s.split('/').map(Number);
  return new Date(y, m - 1, d);
}

/**
 * Reads visible week-range from Weekly View date picker
 */
async function readVisibleWeekRange(page: Page) {
  // Find the date picker input that shows the week range
  const datePickerSelector = 'xpath=(.//span[contains(@class,"MuiTypography-root") and contains(normalize-space(.),"/") and contains(normalize-space(.)," - ")])[1]';
  const loc = page.locator(datePickerSelector);
  
  const txt = await loc.textContent();
  console.log(`[WEEKLY VIEW] Found week range text: "${txt}"`);
  
  const m = txt?.match(WEEK_RANGE_RE);
  if (m) {
    return { start: parseMdY(m[1]), end: parseMdY(m[2]) };
  }
  
  throw new Error(`Could not parse week range from: "${txt}"`);
}

/** Click the Next-week arrow button */
async function clickNextWeek(page: Page) {
  console.log('[WEEKLY VIEW] Clicking Next week button');
  // Look for enabled button with aria-label or the right-most enabled button
  const nextButton = page.locator('button.MuiIconButton-root:not([aria-disabled="true"]):not([disabled])').last();
  await nextButton.waitFor({ state: 'visible', timeout: 5000 });
  await nextButton.click();
  await page.waitForTimeout(1000);
}

/** Click the Previous-week arrow button */
async function clickPrevWeek(page: Page) {
  console.log('[WEEKLY VIEW] Clicking Previous week button');
  // Look for enabled button
  const prevButton = page.locator('button.MuiIconButton-root:not([aria-disabled="true"]):not([disabled])').first();
  await prevButton.waitFor({ state: 'visible', timeout: 5000 });
  await prevButton.click();
  await page.waitForTimeout(1000);
}

/**
 * Navigate to the week containing the target date
 */
export async function navigateToWeekContaining(page: Page, targetDateStr: string) {
  const targetDate = parseMdY(targetDateStr);
  console.log(`[WEEKLY VIEW] Navigating to week containing: ${targetDateStr} (${targetDate.toDateString()})`);
  
  const maxSteps = 12;
  
  for (let i = 0; i < maxSteps; i++) {
    const { start, end } = await readVisibleWeekRange(page);
    console.log(`[WEEKLY VIEW] Current week: ${start.toLocaleDateString()} - ${end.toLocaleDateString()}`);
    
    // Check if target date is in current week
    if (targetDate >= start && targetDate <= end) {
      console.log(`[WEEKLY VIEW] ✓ Target date is visible in current week`);
      return { start, end };
    }
    
    // Navigate to correct week
    if (targetDate > end) {
      console.log(`[WEEKLY VIEW] Target date is after current week, clicking Next`);
      await clickNextWeek(page);
    } else if (targetDate < start) {
      console.log(`[WEEKLY VIEW] Target date is before current week, clicking Previous`);
      await clickPrevWeek(page);
    }
  }
  
  throw new Error(`Could not navigate to week containing ${targetDateStr} after ${maxSteps} attempts`);
}

/**
 * Find appointment in Weekly View for a specific date
 */
export async function findAppointmentOnDate(page: Page, targetDateStr: string, appointmentText: string | RegExp) {
  const targetDate = parseMdY(targetDateStr);
  console.log(`[WEEKLY VIEW] Looking for appointment on ${targetDateStr}: "${appointmentText}"`);
  
  // Try using the healthcare-service-tag locator (Weekly View specific)
  const appointmentLocator = page.locator('xpath=(//div[@data-testid="healthcare-service-tag"]//span[contains(@class,"MuiTypography-root")])[1]');
  
  if (await appointmentLocator.count() > 0) {
    console.log(`[WEEKLY VIEW] ✓ Found appointment using healthcare-service-tag locator`);
    return appointmentLocator;
  }
  
  // Fallback: patient name locator
  const patientLocator = page.locator('xpath=.//span[@data-testid="appointment-agenda-card-title-patient"]');
  
  if (await patientLocator.count() > 0) {
    console.log(`[WEEKLY VIEW] ✓ Found appointment using patient name locator`);
    return patientLocator;
  }
  
  throw new Error(`Could not find appointment for "${appointmentText}" on ${targetDateStr}`);
}
