import type { WorldState } from '../types.ts';
import { collectDebts, hoarding, thefts, violence } from './conflict.ts';

export function crimesAndViolence(w: WorldState): void {
  hoarding(w);
  thefts(w);
  collectDebts(w);
  violence(w);
}
