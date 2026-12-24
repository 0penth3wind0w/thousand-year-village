/** The paper takes its temper, and its name, from what the village believes when it is printed. */
import type { Person, WorldState } from '../engine/types.ts';
import { faithName } from './angles.ts';
import { activeCustoms, type Village } from './known.ts';
import type { Archive, Paper, Voice } from './types.ts';
import { type Desk, fullName, hash } from './write.ts';

/** A living villager edits each issue, and prints stories as their own house tells them. */
export function chooseEditor(w: WorldState, year: number): Person | null {
  let best: Person | null = null, score = -1;
  for (const id of w.alive) {
    const p = w.people[id]!, age = year - p.born;
    if (age < 22 || age > 72) continue;
    const s = hash(w.seed, year, id, 'editor') / 4294967296 + (p.traits.some((t) => t === 'curious' || t === 'boastful' || t === 'stern') ? 0.6 : 0) + Math.min(0.5, p.memory.length * 0.07);
    if (s > score) { score = s; best = p; }
  }
  return best ?? w.alive.map((id) => w.people[id]!).sort((a, b) => a.born - b.born)[0] ?? null;
}

export function temper(v: Village, archive: Archive): Voice {
  const now = activeCustoms(v), count = (test: (kind: string, moral: string) => boolean): number => now.filter((c) => test(c.kind, c.moral.kind)).length;
  const recent = (types: string[], years: number): number => v.w.events.filter((e) => types.includes(e.type) && v.year - e.year <= years).length;
  const deaths = v.w.events.filter((e) => ['storm', 'plague', 'famine', 'boat-lost'].includes(e.type) && v.year - e.year <= 15).reduce((n, e) => n + Number(e.data['deaths'] ?? 0), 0);
  const s: Record<Voice, number> = {
    plain: 2.6 + (v.year <= 100 ? 1.5 : 0),
    pious: count((k) => k === 'religion') * 4.6,
    fearful: count((k, m) => k === 'taboo' && m !== 'unname') * 1.5 + count((_, m) => m === 'close-doors' || m === 'wash') * 1.2 + recent(['sign', 'red-tide', 'scapegoat'], 20) * 0.8,
    legal: count((k) => k === 'law') * 1.7 + recent(['execution', 'exile'], 25) * 0.4,
    festive: count((k, m) => k === 'holiday' && m !== 'remember' && m !== 'empty-seat') * 1.9 + (v.w.famine ? -2 : 0),
    mourning: count((_, m) => m === 'remember' || m === 'empty-seat') * 2.2 + Math.min(3, deaths / 9),
    feuding: v.w.feuds.length * 2.3 + recent(['war', 'schism'], 25) * 1.2,
    hungry: v.w.famine ? 5.5 : recent(['famine'], 6) * 2.4,
  };
  // A paper that has sounded the same for two centuries is ready to hear itself differently.
  archive.papers.slice(-2).forEach((p, i, all) => { s[p.voice] -= all.length === 2 && all[0]!.voice === all[1]!.voice ? 1.4 : i === all.length - 1 ? 0.5 : 0; });
  return (Object.keys(s) as Voice[]).sort((a, b) => s[b] - s[a] || (a < b ? -1 : 1))[0]!;
}

export function paperFor(v: Village, desk: Desk): Paper {
  const old = desk.archive.papers.at(-1), faith = faithName(v);
  const say = (part: string): string => (desk.pick([`paper.${part}`, `paper.${part}@plain`], {}, part)?.text ?? '');
  // The name holds as long as the paper's temper does, and as long as the faith in its title.
  const keep = old && old.voice === desk.voice && (!/ of the /.test(old.name) || (faith !== undefined && old.name.includes(faith)));
  const name = keep ? old.name : say('name').replace(/^the /, 'The ');
  return {
    name, motto: say('motto'), price: say('price'), voice: desk.voice, formerly: old && old.name !== name ? old.name : null,
    editor: v.editor.id, editorName: fullName(v, v.editor.id),
  };
}
