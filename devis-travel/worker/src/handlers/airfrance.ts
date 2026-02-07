import { chromium } from 'playwright';
import { Quote } from '../types.js';

export async function handleAirFrance(q: Quote){
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  try {
    await page.goto('https://wwws.airfrance.fr/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    // TODO: sélecteurs Air France
    await page.screenshot({ path: `artifacts/airfrance-${q.id}.png`, fullPage: true });
    return { provider: 'airfrance', note: 'TODO sélecteurs' };
  } finally { await ctx.close(); await browser.close(); }
}
