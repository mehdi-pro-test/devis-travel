import { rules } from './rules.config.js';
import { Quote } from '../types.js';

export function selectHandler(q: Quote): string {
  const r = rules.find(r => r.when(q));
  return r?.use ?? 'pointme';
}
