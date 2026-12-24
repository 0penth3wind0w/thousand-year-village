/** What became of the things a player left, counted for reports. */
import { objectKind } from '../engine/objects.ts';
import type { Id, Thing, TrueEvent, WorldState } from '../engine/types.ts';

/** Strongest first: a thing that founded a faith and was also a tool counts as a faith. */
export const FATES = ['faith', 'war', 'law', 'feast', 'relic', 'tool', 'curiosity', 'forgotten', 'never found'] as const;
export type Fate = (typeof FATES)[number];
export interface ThingFate {
  kind: string; left: number; found: number | null; heard: number | null; fate: Fate;
  /** Everything it was, not only the strongest. */
  all: Fate[];
  readings: string[]; threads: number; events: number; state: string;
}

const eventsOf = (w: WorldState, t: Thing): TrueEvent[] => w.events.filter((e) => e.data['thing'] === t.id && e.type !== 'input');

/** Blood or open feud that goes back to the thing, at most three steps away. */
function blood(w: WorldState, own: TrueEvent[]): boolean {
  let level: Id[] = own.map((e) => e.id);
  const seen = new Set(level);
  for (let i = 0; i < 3; i++) {
    const next: Id[] = [];
    for (const id of level) for (const c of w.events[id]!.consequences) if (c.kind === 'event' && !seen.has(c.event)) { seen.add(c.event); next.push(c.event); }
    if (next.some((id) => ['war', 'murder', 'feud', 'scapegoat'].includes(w.events[id]!.type))) return true;
    level = next;
  }
  return false;
}

export function fateOf(w: WorldState, t: Thing): ThingFate {
  const own = eventsOf(w, t), o = objectKind(t.kind)!;
  const customs = w.customs.filter((c) => c.moral.thing === t.id || w.versions[c.founding]?.claim.lore?.thing === t.id || w.versions[c.founding]?.claim.because?.thing === t.id);
  const finds = own.filter((e) => e.type === 'find'), told = Object.values(w.versions).filter((v) => v.claim.lore?.thing === t.id);
  const all: Fate[] = [];
  if (t.since === null) all.push('never found');
  else {
    if (customs.some((c) => c.kind === 'religion')) all.push('faith');
    if (blood(w, own)) all.push('war');
    if (customs.some((c) => c.kind === 'law' || c.kind === 'taboo')) all.push('law');
    if (customs.some((c) => c.kind === 'holiday')) all.push('feast');
    if (t.years.awe >= 60) all.push('relic');
    if (t.years.use >= 50) all.push('tool');
    // Kept because somebody liked it, or did not dare to throw it out.
    if (t.years.delight + t.years.dread >= 60) all.push('curiosity');
    if (all.length === 0) all.push('forgotten');
  }
  return {
    kind: o.id, left: w.events[t.left]!.year, found: t.since, heard: t.heard, fate: all[0]!, all, events: own.length, state: t.state,
    threads: finds.filter((e) => !e.data['known']).length, readings: [...new Set([...finds.map((e) => String(e.data['reading'])), ...told.map((v) => v.claim.lore!.reading)])],
  };
}
