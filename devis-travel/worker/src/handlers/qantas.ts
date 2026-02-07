import { chromium } from 'playwright';
import { Quote } from '../types.js';

export async function handleQantas(q: Quote){
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  try {
    await page.goto('https://www.qantas.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    // TODO: remplacer par les bons sélecteurs Qantas
    // await page.fill('#from-input', q.origin);
    // await page.fill('#to-input', q.destination);
    // await page.fill('#departure-date', q.departure_date);
    // await page.fill('#return-date', q.arrival_date);
    // if(q.classes.includes('first')) { /* select first */ } else if(q.classes.includes('business')) { /* business */ }
    // await page.click('#search-button');
    // await page.waitForSelector('.results', { timeout: 120000 });

    await page.screenshot({ path: `artifacts/qantas-${q.id}.png`, fullPage: true });
    return { provider: 'qantas', note: 'TODO sélecteurs' };
  } finally {
    await ctx.close();
    await browser.close();
  }
}
