import fs from 'fs';
import path from 'path';
import { Page } from '@playwright/test';

/**
 * Set the value of a date input from a JSON file.
 * - Supports nested key path like "appointment.date".
 * - Falls back to top-level keys: "date" or "appointmentDate".
 * - Dispatches input/change and performs focus/blur to commit the value.
 */
export async function setDateFromJson(
  page: Page,
  jsonPath: string,
  inputSelector: string,
  keyPath: string = 'appointment.date'
): Promise<void> {
  const absPath = path.isAbsolute(jsonPath) ? jsonPath : path.resolve(jsonPath);
  if (!fs.existsSync(absPath)) throw new Error(`JSON not found: ${absPath}`);
  const raw = fs.readFileSync(absPath, 'utf8');
  const data: any = JSON.parse(raw);

  // Resolve nested key path if provided
  const getByPath = (obj: any, kp: string): any => kp.split('.').reduce((o, k) => (o && k in o ? o[k] : undefined), obj);
  let dateValue: string | undefined = getByPath(data, keyPath);
  if (!dateValue) {
    dateValue = data?.date || data?.appointmentDate;
  }
  if (!dateValue || typeof dateValue !== 'string') {
    throw new Error(`No date found in JSON at ${keyPath} or top-level date keys`);
  }

  // Normalize date to MM/DD/YYYY if possible (accepts YYYY-MM-DD or MM/DD/YYYY)
  const normalizeDate = (v: string): string => {
    const s = String(v).trim();
    const ymd = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (ymd) return `${ymd[2]}/${ymd[3]}/${ymd[1]}`;
    return s;
  };
  const target = normalizeDate(dateValue);

  const loc = page.locator(inputSelector).first();
  await loc.waitFor({ state: 'attached', timeout: 5000 }).catch(() => {});
  // Try user-like typing first so the component parses and commits
  try {
    await loc.scrollIntoViewIfNeeded().catch(() => {});
    // Ensure writable
    const h = await loc.elementHandle();
    if (!h) throw new Error('date input handle not found');
    await h.evaluate((el: Element) => {
      const inp = el as HTMLInputElement;
      try { inp.removeAttribute('disabled'); (inp as any).disabled = false; } catch {}
      try { inp.readOnly = false; } catch {}
    });
    await loc.click({ timeout: 1500 }).catch(() => {});
    await page.keyboard.press('Control+A').catch(() => {});
    await page.keyboard.type(target).catch(() => {});
    await page.keyboard.press('Tab').catch(() => {});
    await page.waitForTimeout(120).catch(() => {});
  } catch {}

  const readBack = async (): Promise<string> => {
    try { return (await loc.inputValue())?.trim(); } catch {}
    const v = await loc.getAttribute('value').catch(() => null);
    return (v ?? '').trim();
  };

  let uiVal = await readBack();
  if (uiVal !== target) {
    // Fallback: native setter + events so React/MUI controlled inputs see the change
    const handle = await loc.elementHandle();
    if (!handle) throw new Error(`Input selector not found: ${inputSelector}`);
    await handle.evaluate((inputEl: Element, value: string) => {
      const el = inputEl as HTMLInputElement;
      try {
        el.removeAttribute('disabled');
        (el as any).disabled = false;
        el.readOnly = false;
      } catch {}
      try {
        const proto = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
        if (proto && proto.set) proto.set.call(el, value); else el.value = value;
      } catch { el.value = value; }
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      (el as HTMLElement).focus();
      (el as HTMLElement).blur();
    }, target);
    await page.waitForTimeout(120).catch(() => {});
    uiVal = await readBack();
  }
  // As a last resort, leave a soft warning in the logs if still mismatched
  if (uiVal !== target) {
    // eslint-disable-next-line no-console
    console.warn('[DateHelper] UI value did not match target after injection', { uiVal, target });
  }
}
