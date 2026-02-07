import { Quote } from '../types.js';

type Rule = { when: (q: Quote) => boolean; use: string };

export const rules: Rule[] = [
  // 1) DXB <-> AMS = Qantas
  { when: q => (q.origin === 'DXB' && q.destination === 'AMS') || (q.origin === 'AMS' && q.destination === 'DXB'), use: 'qantas' },
  // 2) Si DXB impliqué → Qantas
  { when: q => q.origin === 'DXB' || q.destination === 'DXB', use: 'qantas' },
  // 3) Si AMS impliqué (hors cas DXB) → KLM
  { when: q => q.origin === 'AMS' || q.destination === 'AMS', use: 'klm' },
  // 4) Si CDG impliqué → Air France
  { when: q => q.origin === 'CDG' || q.destination === 'CDG', use: 'airfrance' },
  // 5) Fallback → point.me
  { when: _ => true, use: 'pointme' },
];
