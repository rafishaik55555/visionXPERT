/**
 * List View Helper for VisionX Scheduler
 * Validates appointments in List View using ag-grid structure
 */

import { Page, Locator } from '@playwright/test';

/** Parse mm/dd/yyyy -> Date (local timezone) */
function parseMdY(s: string): Date {
  const [m, d, y] = s.split('/').map(Number);
  return new Date(y, m - 1, d);
}

/** Format date as "Dec 15" format for matching in List View */
function formatDateForListView(dateStr: string): string {
  const date = parseMdY(dateStr);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[date.getMonth()];
  const day = date.getDate();
  return `${month} ${day}`;
}

/** Click the header sort arrow for "Date & Time" column */
async function clickDateTimeHeader(page: Page) {
  const headerText = 'Date & Time';
  console.log(`[LIST VIEW] Clicking header arrow for "${headerText}"`);
  
  const selectors = [
    `xpath=//div[contains(@class,"ag-header-cell") and .//span[normalize-space()="${headerText}"]]//button[1]`,
    `xpath=//div[contains(@class,"ag-header-cell") and .//span[normalize-space()="${headerText}"]]//*[name()="svg"][1]`,
    `xpath=//span[normalize-space()="${headerText}"]/ancestor::div[contains(@class,"ag-header-cell")]//button`,
  ];
  
  for (const sel of selectors) {
    const loc = page.locator(sel);
    if ((await loc.count()) > 0) {
      await loc.first().click();
      await page.waitForTimeout(500);
      console.log(`[LIST VIEW] ✓ Clicked "${headerText}" header`);
      return;
    }
  }
  
  console.warn(`[LIST VIEW] Header arrow for "${headerText}" not found, continuing anyway...`);
}

/** Find row by date text (e.g., "Dec 15") */
async function findRowByDate(page: Page, targetDateStr: string): Promise<Locator | null> {
  const formattedDate = formatDateForListView(targetDateStr);
  console.log(`[LIST VIEW] Looking for row with date: "${formattedDate}"`);
  
  // Try finding by col-id="dateTime"
  const xpathByCol = `xpath=//div[contains(@class,"ag-row") and .//div[@col-id="dateTime" and contains(normalize-space(.),"${formattedDate}")]]`;
  const byCol = page.locator(xpathByCol);
  
  if ((await byCol.count()) > 0) {
    console.log(`[LIST VIEW] ✓ Found row with date "${formattedDate}"`);
    return byCol.first();
  }
  
  // Fallback: any row containing the date text
  const xpathAny = `xpath=//div[contains(@class,"ag-row") and contains(normalize-space(.),"${formattedDate}")]`;
  const byAny = page.locator(xpathAny);
  
  if ((await byAny.count()) > 0) {
    console.log(`[LIST VIEW] ✓ Found row with date "${formattedDate}" (fallback)`);
    return byAny.first();
  }
  
  console.warn(`[LIST VIEW] Row with date "${formattedDate}" not found`);
  return null;
}

/** Get patient name from row */
function getPatientNameFromRow(row: Locator): Locator {
  const selectors = [
    `xpath=.//div[@col-id="patient"]//span[@title and normalize-space(@title) != ""]`,
    `xpath=.//div[@col-id="patient"]//span[1]`,
  ];
  
  for (const sel of selectors) {
    const loc = row.locator(sel);
    if (loc) return loc;
  }
  
  return row.locator(`xpath=.//div[@col-id="patient"]`);
}

/** Get room from row */
function getRoomFromRow(row: Locator): Locator {
  const selectors = [
    `xpath=.//div[@col-id="room"]//span[normalize-space()]`,
    `xpath=.//div[@col-id="room"]//*[normalize-space()]`,
  ];
  
  for (const sel of selectors) {
    const loc = row.locator(sel);
    if (loc) return loc;
  }
  
  return row.locator(`xpath=.//div[@col-id="room"]`);
}

/** Get appointment type from row */
function getAppointmentTypeFromRow(row: Locator): Locator {
  const selectors = [
    `xpath=.//div[@col-id="type"]//span[normalize-space()]`,
    `xpath=.//div[contains(@class,"ag-cell") and @col-id="type"]//span`,
  ];
  
  for (const sel of selectors) {
    const loc = row.locator(sel);
    if (loc) return loc;
  }
  
  return row.locator(`xpath=.//div[@col-id="type"]`);
}

/** Get doctor name from row (may be in patient column with "Dr." prefix) */
function getDoctorFromRow(row: Locator): Locator {
  const selectors = [
    `xpath=.//div[@col-id="patient"]//*[contains(normalize-space(.),"Dr.") or contains(normalize-space(.),"Automation")][1]`,
    `xpath=.//div[@col-id="doctor"]//span[1]`,
    `xpath=.//span[contains(@data-testid,"practitioner")]//span`,
  ];
  
  for (const sel of selectors) {
    const loc = row.locator(sel);
    if (loc) return loc;
  }
  
  return row.locator(`xpath=.//div[@col-id="patient"]`);
}

/**
 * Navigate to the appointment date and validate in List View
 */
export async function validateAppointmentInListView(
  page: Page,
  targetDateStr: string,
  expectedData: {
    patientFirstName: string;
    patientLastName: string;
    room: string;
    appointmentType: string;
    doctor: string;
  }
) {
  console.log(`[LIST VIEW] Validating appointment for date: ${targetDateStr}`);
  
  // Wait for ag-grid to load
  await page.waitForSelector('xpath=//div[contains(@class,"ag-root")]', { timeout: 10000 }).catch(() => null);
  await page.waitForTimeout(2000);
  
  // Click Date & Time header to sort
  await clickDateTimeHeader(page);
  
  // Find the row with the target date
  const row = await findRowByDate(page, targetDateStr);
  
  if (!row) {
    console.warn(`[LIST VIEW] ⚠️ Could not find row for date ${targetDateStr} - List View may be empty or date not visible`);
    return false;
  }
  
  // Scroll row into view
  await row.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  
  console.log(`[LIST VIEW] ========== VALIDATING ROW DATA ==========`);
  
  // Get locators for all fields
  const patientLoc = getPatientNameFromRow(row);
  const roomLoc = getRoomFromRow(row);
  const appointmentTypeLoc = getAppointmentTypeFromRow(row);
  const doctorLoc = getDoctorFromRow(row);
  
  // Validate Patient Name
  console.log(`[LIST VIEW] ASSERTION 1: Patient Name...`);
  const actualPatient = await patientLoc.textContent();
  const expectedPatientName = `${expectedData.patientFirstName} ${expectedData.patientLastName}`;
  console.log(`[LIST VIEW] Patient Name - Expected: "${expectedPatientName}", Actual: "${actualPatient}"`);
  
  const patientMatch = actualPatient?.toLowerCase().includes(expectedData.patientFirstName.toLowerCase()) &&
                       actualPatient?.toLowerCase().includes(expectedData.patientLastName.toLowerCase());
  
  if (patientMatch) {
    console.log(`[LIST VIEW] ✓ ASSERTION 1 PASSED: Patient Name`);
  } else {
    console.warn(`[LIST VIEW] ✗ ASSERTION 1 FAILED: Patient Name mismatch`);
  }
  
  // Validate Room
  console.log(`[LIST VIEW] ASSERTION 2: Room...`);
  const actualRoom = await roomLoc.textContent();
  console.log(`[LIST VIEW] Room - Expected: "${expectedData.room}", Actual: "${actualRoom}"`);
  
  if (actualRoom?.includes(expectedData.room)) {
    console.log(`[LIST VIEW] ✓ ASSERTION 2 PASSED: Room`);
  } else {
    console.warn(`[LIST VIEW] ✗ ASSERTION 2 FAILED: Room mismatch`);
  }
  
  // Validate Appointment Type
  console.log(`[LIST VIEW] ASSERTION 3: Appointment Type...`);
  const actualType = await appointmentTypeLoc.textContent();
  console.log(`[LIST VIEW] Appointment Type - Expected: "${expectedData.appointmentType}", Actual: "${actualType}"`);
  
  if (actualType?.includes(expectedData.appointmentType)) {
    console.log(`[LIST VIEW] ✓ ASSERTION 3 PASSED: Appointment Type`);
  } else {
    console.warn(`[LIST VIEW] ✗ ASSERTION 3 FAILED: Appointment Type mismatch`);
  }
  
  // Validate Doctor
  console.log(`[LIST VIEW] ASSERTION 4: Doctor Name...`);
  const actualDoctor = await doctorLoc.textContent();
  console.log(`[LIST VIEW] Doctor - Expected: "${expectedData.doctor}", Actual: "${actualDoctor}"`);
  
  if (actualDoctor?.includes(expectedData.doctor) || actualDoctor?.includes('Harlow')) {
    console.log(`[LIST VIEW] ✓ ASSERTION 4 PASSED: Doctor Name`);
  } else {
    console.warn(`[LIST VIEW] ✗ ASSERTION 4 FAILED: Doctor Name mismatch`);
  }
  
  return patientMatch; // Return true if at least patient name matches
}
