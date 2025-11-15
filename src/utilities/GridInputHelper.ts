import { Locator, Page } from '@playwright/test';

/**
 * Get a grid input by selector and index; if not attached yet, invoke `addRowOnce`
 * and wait again. Keeps logic simple, readable, and reusable across pages.
 */
export async function getOrCreateGridInput(
  page: Page,
  selector: string,
  indexZeroBased: number,
  addRowOnce: () => Promise<void>,
  attachTimeoutMs = 3000,
  visibleTimeoutMs = 500,
): Promise<Locator> {
  const input = page.locator(selector).nth(indexZeroBased);
  try {
    await input.waitFor({ state: 'attached', timeout: attachTimeoutMs });
  } catch {
    try { await addRowOnce(); } catch {}
    await input.waitFor({ state: 'attached', timeout: attachTimeoutMs });
  }
  await input.waitFor({ state: 'visible', timeout: visibleTimeoutMs }).catch(() => {});
  return input;
}
