/** Looking things up in an event or a claim. No words here: every language uses these. */
import { readingOf, type Reading } from '../engine/objects.ts';
import { KIND_OF } from '../engine/memory/customs.ts';
import type { Custom, Id, TrueEvent, WorldState } from '../engine/types.ts';

export const role = (e: TrueEvent, r: string): Id | null => e.who.find((x) => x.role === r)?.person ?? null;
export const roles = (e: TrueEvent, r: string): Id[] => e.who.filter((x) => x.role === r).map((x) => x.person);
export const readingAs = (w: WorldState, thing: Id, key: string): Reading => readingOf(w.things[thing]!.kind, key);
export const customKind = (c: Custom): string => (c.kind === 'religion' ? 'religion' : KIND_OF[c.moral.kind]);
