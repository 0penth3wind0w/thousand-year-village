/** Playing a game from outside the page: what the reports and the tests use. */
import { addInput, createWorld, runThrough } from '../engine/index.ts';
import type { WorldState } from '../engine/types.ts';
import type { Language } from '../lang/language.ts';
import { inputFor, seedChoice, type Choice } from './offer.ts';
import { ISSUES, nextIssue, openPress, YEARS_PER_ISSUE, type Press } from './press.ts';

export type Choose = (w: WorldState, issue: number) => Choice;

/** Put an object on the island after this issue, or nothing. */
export function leave(w: WorldState, issue: number, c: Choice): void {
  const input = inputFor(issue, c);
  if (input && w.over === null) addInput(w, input);
}

/** All ten issues, with something chosen after each but the last. The seed chooses unless told otherwise. */
export function playGame(seed: number, L: Language, choose: Choose = seedChoice): { press: Press; choices: Choice[] } {
  const press = openPress(seed), choices: Choice[] = [];
  while (press.issues.length < ISSUES) {
    nextIssue(press, L);
    const n = press.issues.length;
    if (n === ISSUES) break;
    const c = press.world.over === null ? choose(press.world, n) : null;
    choices.push(c);
    leave(press.world, n, c);
  }
  return { press, choices };
}

/** The history alone, without printing anything. */
export function playWorld(seed: number, years = ISSUES * YEARS_PER_ISSUE, choose: Choose = seedChoice, look?: (w: WorldState, issue: number) => void): WorldState {
  const w = createWorld(seed);
  for (let n = 1; ; n++) {
    runThrough(w, Math.min(years, n * YEARS_PER_ISSUE));
    if (w.over !== null) return w;
    look?.(w, n);
    if (n * YEARS_PER_ISSUE >= years) return w;
    if (n < ISSUES) leave(w, n, choose(w, n));
  }
}
