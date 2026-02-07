import { chromium } from 'playwright';
import { Quote } from '../types.js';

export async function handlePointMe(q: Quote){
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  try {
    await page.goto('https://www.point.me/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    // TODO: sélecteurs point.me (login ? paywall ?)
    await page.screenshot({ path: `artifacts/pointme-${q.id}.png`, fullPage: true });
    return { provider: 'point.me', note: 'TODO sélecteurs' };
  } finally { await ctx.close(); await browser.close(); }
}
