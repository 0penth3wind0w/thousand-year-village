/** The game in English, for the tests that were written for it. Shared code takes its language as an argument and has none of its own. */
import type { WorldState } from '../src/engine/types.ts';
import * as last from '../src/finale/index.ts';
import * as pens from '../src/finale/pen.ts';
import * as map from '../src/island/draw.ts';
import { language as en } from '../src/lang/en/index.ts';
import * as plays from '../src/news/play.ts';
import * as presses from '../src/news/press.ts';
import type { Archive, Issue } from '../src/news/types.ts';
import * as games from '../src/save/game.ts';
import * as shelves from '../src/save/shelf.ts';
import * as cards from '../src/talk/card.ts';
import * as hearing from '../src/talk/hear.ts';
import * as prompts from '../src/talk/prompt.ts';
import * as visits from '../src/talk/visits.ts';

export { en };
export { OBJECT_LINES } from '../src/lang/en/news/bank/objects/index.ts';
export { HINTS } from '../src/lang/en/news/bank/objects/hints.ts';
export { BANK } from '../src/lang/en/news/bank/index.ts';
export { LINES } from '../src/lang/en/finale/index.ts';
export { TRUTHS } from '../src/lang/en/finale/bank/objects.ts';
export { MARVELS } from '../src/lang/en/finale/bank/legends.ts';
export { MARVEL_FAITH, marvelText } from '../src/lang/en/report/marvels.ts';
export { tell, whyText } from '../src/lang/en/report/tell.ts';
export { describe as say, full } from '../src/lang/en/report/words.ts';
export { MOOD, TOPIC, TRAIT, WANT } from '../src/lang/en/talk/bank.ts';
export { openers, profileOf } from '../src/lang/en/talk/profile.ts';
export { character } from '../src/lang/en/talk/prompt.ts';

type Rest<T extends unknown[]> = T extends [unknown, ...infer R] ? R : never;
export const { trouble: explain, signInTrouble: explainSignIn } = en.ui;
export const playGame = (seed: number, choose?: plays.Choose): ReturnType<typeof plays.playGame> => plays.playGame(seed, en, choose);
export const printAll = (seed: number, inputs?: Parameters<typeof presses.printAll>[2]): ReturnType<typeof presses.printAll> => presses.printAll(seed, en, inputs);
export const nextIssue = (p: presses.Press): ReturnType<typeof presses.nextIssue> => presses.nextIssue(p, en);
export const advance = (p: presses.Press, years: number): ReturnType<typeof presses.advance> => presses.advance(p, years, en);
export const printIssue = (w: WorldState, a: Archive, n: number): ReturnType<typeof presses.printIssue> => presses.printIssue(w, a, n, en);
export const finaleOf = (o: Parameters<typeof last.finaleOf>[0]): ReturnType<typeof last.finaleOf> => last.finaleOf(o, en);
export const drawIsland = (seed: number, places: Parameters<typeof map.drawIsland>[1], village: string, options?: map.MapOptions): map.Drawing => map.drawIsland(seed, places, village, en, options);
export const cardOf = (...a: Rest<[0, ...(Parameters<typeof cards.cardOf> extends [...infer R, unknown] ? R : never)]>): cards.Card => cards.cardOf(...a, en);
export const atHome = (w: WorldState, year: number, editor: number | null): ReturnType<typeof cards.atHome> => cards.atHome(w, year, editor, en);
export const messagesFor = (c: cards.Card, before: Parameters<typeof prompts.messagesFor>[1], q: string): prompts.Message[] => prompts.messagesFor(c, before, q, en);
export const visitKey = (seed: number, engine: string, road: string, century: number): string => visits.visitKey(seed, engine, road, century, 'en');
export const tidyAnswer = (raw: string, first: string): ReturnType<typeof hearing.tidyAnswer> => hearing.tidyAnswer(raw, first);
export class Pen extends pens.Pen { constructor(w: WorldState, a: Archive, issues: readonly (Issue | null)[]) { super(w, a, issues, en); } }
export class Game extends games.Game { constructor(from: ConstructorParameters<typeof games.Game>[0], clock: () => number) { super(from, clock, en); } }
export class Shelf extends shelves.Shelf { constructor(store: shelves.Store | null) { super(store, 'en'); } }
export class Visits extends visits.Visits { constructor(store: shelves.Store | null) { super(store, en); } }
