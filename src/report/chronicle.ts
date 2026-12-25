import type { TrueEvent, WorldState } from '../engine/types.ts';
import { lifeLines, lives } from './lives.ts';
import { causesText, describe, SEASONS } from '../lang/en/report/words.ts';

/** Weight of an event plus the weight of what grew out of it. */
export function importance(w: WorldState, e: TrueEvent): number {
  let after = 0;
  for (const c of e.consequences) if (c.kind === 'event') after += Math.min(3, w.events[c.event]!.weight) * 0.25;
  return e.weight + Math.min(3, after);
}

/** Disasters share one allowance, so a century is mostly about what people did. */
const KIND = (e: TrueEvent): string => (['famine', 'storm', 'plague', 'boat-lost', 'harvest-failure'].includes(e.type) ? 'disaster' : e.type);

export const PER_CENTURY = 10;

/** The most important events of a century, avoiding too many of one kind. */
export function highlights(w: WorldState, from: number, to: number, count: number): TrueEvent[] {
  const pool = w.events.filter((e) => e.year >= from && e.year <= to && e.weight >= 2 && e.type !== 'death').map((e) => ({ e, s: importance(w, e) }));
  const taken: TrueEvent[] = [];
  const seen: Record<string, number> = {};
  while (taken.length < count && pool.length > 0) {
    let best = -1, bestScore = -1;
    pool.forEach(({ e, s }, i) => {
      const near = taken.some((t) => Math.abs(t.year - e.year) < 4) ? 0.8 : 1;
      // An event that continues a chosen one makes the page read as a story.
      const linked = taken.some((t) => e.causes.some((c) => c.kind === 'event' && c.event === t.id) || t.causes.some((c) => c.kind === 'event' && c.event === e.id)) ? 1.6 : 1;
      // A feud that merely follows from the line above adds little.
      const echo = e.type === 'feud' && taken.some((t) => t.year === e.year && e.causes.some((c) => c.kind === 'event' && c.event === t.id)) ? 0.3 : 1;
      const score = (s * linked * near * echo) / (1 + (seen[e.type] ?? 0) * 0.8 + (KIND(e) === 'disaster' ? (seen['disaster'] ?? 0) * 0.35 : 0));
      if (score > bestScore) { bestScore = score; best = i; }
    });
    const [got] = pool.splice(best, 1);
    taken.push(got!.e);
    seen[got!.e.type] = (seen[got!.e.type] ?? 0) + 1;
    if (KIND(got!.e) === 'disaster') seen['disaster'] = (seen['disaster'] ?? 0) + 1;
  }
  return taken.sort((a, b) => a.id - b.id);
}

export function chronicle(w: WorldState, perCentury = PER_CENTURY): string {
  const out: string[] = [];
  const last = w.census.length;
  out.push(`THE CHRONICLE OF ${w.village.toUpperCase()}, on the island of ${w.island}  (seed ${w.seed}, ${last} years)`, '');
  for (let from = 1; from <= last; from += 100) {
    const to = Math.min(last, from + 99);
    const c = w.census.slice(from - 1, to);
    out.push(`Years ${from}-${to}. Population ${from === 1 ? 20 : w.census[from - 2]} to ${c[c.length - 1]} (low ${Math.min(...c)}, high ${Math.max(...c)}).`);
    let above: TrueEvent | null = null;
    const chosen = highlights(w, from, to, perCentury);
    for (const e of chosen) {
      out.push(`  ${String(e.year).padStart(4)} ${SEASONS[e.season].padEnd(6)}  ${describe(w, e)}`);
      // The line above is an obvious cause, so it is not repeated.
      const rest = e.causes.filter((c) => !(c.kind === 'event' && c.event === above?.id));
      // Without that cause beside it, a trait alone would look like the whole reason.
      const partial = rest.length < e.causes.length && rest.every((c) => c.kind === 'condition');
      const why = partial ? [] : causesText(w, { ...e, causes: rest }).slice(0, 3);
      above = e;
      if (why.length > 0) out.push(`                 why: ${why.join('; ')}`);
    }
    // One person to follow, told through what the list above left out.
    const shown = new Set(chosen.map((e) => e.id));
    const life = lives(w, from, to).slice(0, 12).find((l) => l.events.filter((e) => !shown.has(e.id)).length >= 3);
    if (life) out.push('', ...lifeLines(w, life, 5, shown).map((l, i) => (i === 0 ? `       A LIFE. ${l}` : `       ${l}`)));
    out.push('');
  }
  const families = w.families.filter((f) => f.ended === null).map((f) => f.name);
  if (w.over !== null) out.push(`The village died out in year ${w.over}.`);
  else out.push(`After ${last} years ${w.alive.length} people live in ${w.village}. Families: ${families.join(', ')}.`);
  return out.join('\n');
}
