/**
 * The engine writes down what a rule asks for in English: "argues over which square is whose". Another language finds its own words by
 * looking up where the engine has them from: which object, taken as what, and whether it is forbidden, required or done at a feast.
 */
import { OBJECTS } from '../engine/objects.ts';

export interface Asked { kind: string; reading: string; as: 'ban' | 'duty' | 'feast' }
const ALL = new Map<string, Asked>(OBJECTS.flatMap((o) => o.readings.flatMap((r) => ([['ban', r.ban], ['duty', r.duty], ['feast', r.feast?.act]] as const)
  .flatMap(([as, act]): [string, Asked][] => (act === undefined ? [] : [[act, { kind: o.id, reading: r.key, as }]])))));
/** Nothing for a habit that has to do with no object. The engine has a few of those, in `src/engine/memory/retell.ts`. */
export const asked = (act: string | undefined): Asked | null => (act === undefined ? null : ALL.get(act) ?? null);
