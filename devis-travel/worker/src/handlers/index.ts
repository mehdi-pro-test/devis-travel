import { handleQantas } from './qantas.js';
import { handleKlm } from './klm.js';
import { handleAirFrance } from './airfrance.js';
import { handlePointMe } from './pointme.js';

export const handlers: Record<string, Function> = {
  qantas: handleQantas,
  klm: handleKlm,
  airfrance: handleAirFrance,
  pointme: handlePointMe,
};
