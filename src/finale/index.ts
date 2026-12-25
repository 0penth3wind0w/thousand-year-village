/**
 * The finale: the one page the paper would never have printed. It sets what truly happened beside what the ten
 * issues said. Pure, and kept apart from src/news, which must never know any of this.
 */
import type { WorldState } from '../engine/types.ts';
import { ISSUES } from '../news/press.ts';
import type { Archive, Issue } from '../news/types.ts';
import { num } from '../news/vars.ts';
import { beginning, legendEntry, legendMark, legends, rules } from './legends.ts';
import { lastMoment } from './last.ts';
import { entryLines, Pen, putNames, some } from './pen.ts';
import { headlines, judge, secrets } from './secrets.ts';
import { factsOf, thingEntry, thingMarks } from './things.ts';
import type { Entry, Finale, Line, MapMark, Section } from './types.ts';

export type { Block, Entry, Finale, Line, LineKind, MapMark, Row, Section } from './types.ts';

export interface Over { world: WorldState; archive: Archive; issues: readonly (Issue | null)[] }
/** The last issue has been printed, or there is nobody left to print one. Until then there is nothing to show. */
export const finished = (o: Over): boolean => o.issues.length >= ISSUES || o.world.over !== null;

/** How many things are told in full. The rest get a few lines each. */
const FULL = 4;

export function finaleOf(o: Over): Finale {
  if (!finished(o)) throw new Error('The last issue has not been printed yet');
  const p = new Pen(o.world, o.archive, o.issues), w = p.w, over = w.over;
  const sections: Section[] = [], marks: MapMark[] = [], letters = [...'ABCDEFGHIJKLM'];

  // ---------- the tally ----------
  const all = p.archive.printed, right = all.filter((x) => judge(p, x) === 'right').length, things = all.filter((x) => x.thing !== undefined).length, wrong = all.length - right - things;
  const opening = some(
    p.say('voice', over === null ? 'open' : 'open.over'), p.say('paper', right > 1 ? 'tally' : right === 1 ? 'tally.right-one' : 'tally.right-none', { all: num(all.length), right: num(right) }),
    things > 1 ? p.say('paper', 'tally.things', { things: num(things) }) : things === 1 ? p.say('paper', 'tally.thing-one') : null, wrong > 0 ? p.say('paper', wrong > 1 ? 'tally.wrong' : 'tally.wrong-one', { wrong: num(wrong) }) : null, p.say('voice', 'open.you'),
  );

  // ---------- what you left ----------
  const facts = w.things.map((t) => factsOf(p, t));
  if (facts.length > 0) {
    const best = new Set([...facts].filter((f) => f.first).sort((a, b) => b.score - a.score).slice(0, facts.length <= FULL + 1 ? facts.length : FULL));
    const entries = facts.map((f) => thingEntry(p, f, best.has(f)));
    const [long, short] = [entries.filter((e) => !e.brief), entries.filter((e) => e.brief)];
    sections.push({ id: 'things', title: 'What you left', intro: some(facts.length === 1 ? p.say('paper', 'things.one') : p.say('paper', 'things.intro', { n: num(facts.length) })), entries: long });
    if (short.length > 0) sections.push({ id: 'things-rest', title: long.length > 0 ? 'And also' : 'What nobody made much of', intro: [], entries: short });
    marks.push(...facts.flatMap(thingMarks));
  }

  // ---------- what they believed ----------
  const great = legends(p), told: typeof great = [], faultsUsed: Record<string, number> = {};
  const wanted = facts.length === 0 ? 4 : 3;
  while (told.length < wanted && great.length > 0) {
    // Not three whales in a row.
    const s = (l: (typeof great)[number]): number => l.score - l.faults.reduce((n, f) => n + (faultsUsed[f] ?? 0) * 0.7, 0) - told.filter((t) => t.root.type === l.root.type).length * 2.2;
    great.sort((a, b) => s(b) - s(a));
    const l = great.shift()!;
    told.push(l);
    for (const f of l.faults) faultsUsed[f] = (faultsUsed[f] ?? 0) + 1;
  }
  const usedThreads = new Set(told.map((l) => l.v.thread));
  if (told.length > 0) {
    const entries = told.sort((a, b) => a.root.year - b.root.year).map((l, i) => {
      const id = `legend-${i}`, letter = l.root.place === null ? null : letters.shift()!, entry = legendEntry(p, l, id, letter), m = letter && legendMark(l, id, letter, `Where this truly happened: ${entry.kicker.replace(/^Year \d+: /, '')}`);
      if (m) marks.push(m);
      return entry;
    });
    sections.push({ id: 'legends', title: 'What they believed', intro: some(facts.length === 0 ? p.say('voice', 'legends.none') : p.say('voice', 'legends.intro')), entries });
  }

  // ---------- how it began, and the rules ----------
  const began = beginning(p);
  if (began) {
    const place = w.events.find((e) => e.type === 'founding')!.place, letter = place === null ? null : letters.shift()!;
    if (place !== null && letter) { marks.push({ place, label: letter, entry: 'began-0', says: 'Where the first of them came ashore' }); began.entries[0]!.mark = letter; }
    sections.push(began);
  }
  for (const v of Object.values(p.archive.versions)) if (p.event(v.roots[0]!).type === 'founding') usedThreads.add(v.thread);
  const covered = new Set([...usedThreads, ...facts.flatMap((f) => f.customs.map((c) => c.thread))]);
  const laws = rules(p, covered, 2);
  if (laws.length > 0) sections.push({ id: 'rules', title: 'Rules', intro: some(p.say('voice', 'rules.intro', { longer: laws.every((l) => l.span >= 120) ? 'longer' : undefined, wrong: laws.some((l) => l.exact) ? undefined : 'wrong', theright: laws.some((l) => l.exact) ? undefined : 'the right', everybody: laws.some((l) => l.broken) ? undefined : 'everybody' })), entries: laws.map((l) => l.entry) });
  for (const l of laws) usedThreads.add(l.thread);

  // ---------- what never came out, and the headlines ----------
  const dark = secrets(p, letters, facts.length === 0 ? 4 : 3);
  if (dark.entries.length > 0) sections.push({ id: 'secrets', title: 'Never found out', intro: some(p.say('voice', 'secrets.intro', { ever: dark.entries.some((e) => /\u201c|\bpaper\b/i.test([e.kicker, ...entryLines(e).map((l) => l.text)].join(' ').replace('Never in the paper', ''))) ? undefined : 'ever' })), entries: dark.entries });
  marks.push(...dark.marks);
  const heads = headlines(p, usedThreads), pages = [heads.wrong, heads.right].filter((e): e is Entry => e !== null);
  if (pages.length > 0) sections.push({ id: 'heads', title: 'Headlines', intro: some(p.say('voice', 'heads.intro')), entries: pages });

  const ending = lastMoment(p, facts);
  for (const s of sections) for (const e of s.entries) putNames(p, entryLines(e));
  putNames(p, opening);
  for (const s of sections) putNames(p, s.intro);
  putNames(p, ending.paragraphs.flat());
  // A stone that somebody raised is a place of its own in the world, but not on the map: there it is part of where it stands.
  for (const m of marks) if (w.places[m.place]!.kind === 'stone') m.place = w.places[m.place]!.size;
  return { format: 1, village: w.village, island: w.island, seed: w.seed, over, opening, marks, sections, ending };
}

/** Every line on the page, in reading order. */
export const allLines = (f: Finale): Line[] => [...f.opening, ...f.sections.flatMap((s) => [...s.intro, ...s.entries.flatMap(entryLines)]), ...f.ending.paragraphs.flat()];
