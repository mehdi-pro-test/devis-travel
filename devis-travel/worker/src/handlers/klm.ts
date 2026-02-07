import { chromium } from 'playwright';
import { Quote } from '../types.js';

export async function handleKlm(q: Quote){
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  try {
    await page.goto('https://www.klm.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    // TODO: sélecteurs KLM
    await page.screenshot({ path: `artifacts/klm-${q.id}.png`, fullPage: true });
    return { provider: 'klm', note: 'TODO sélecteurs' };
  } finally { await ctx.close(); await browser.close(); }
}
