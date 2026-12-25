/** What every finale has to keep to. Used by the tests over many seeds. */
import { expect } from 'vitest';
import { allLines, finaleOf } from '../src/finale/index.ts';
import type { Finale, Line } from '../src/finale/types.ts';
import { playGame, type Choose } from '../src/news/play.ts';
import type { Press } from '../src/news/press.ts';
import type { Id } from '../src/engine/types.ts';

export function finaleFor(seed: number, choose?: Choose): { press: Press; f: Finale } {
  const { press } = playGame(seed, choose);
  return { press, f: finaleOf(press) };
}

export function checkFinale(press: Press, f: Finale): void {
  const w = press.world, a = press.archive, lines = allLines(f);
  const said = (l: Line): Set<Id> => {
    const ids = new Set<Id>(l.events.flatMap((id) => w.events[id]!.who.map((x) => x.person))), add = (id: Id): void => {
      const v = a.versions[id]!, c = v.claim;
      ids.add(v.teller);
      for (const x of [c.who, c.to, c.because?.who, c.moral?.figure, c.lore?.turn?.who]) if (x?.person !== undefined) ids.add(x.person);
      for (const y of v.change?.why ?? []) for (const x of Object.values(y)) if (typeof x === 'number') ids.add(x);
      for (const e of v.roots) for (const x of w.events[e]!.who) ids.add(x.person);
    };
    l.versions.forEach(add);
    return ids;
  };
  for (const l of lines) {
    const at = `seed ${w.seed}: ${l.text}`;
    expect(l.text, at).not.toMatch(/undefined|null|NaN|[{}\u0001\u0002\u2014]| {2}|\.\.| \./);
    expect(l.text, at).toMatch(/^[\u201cA-Z\d]/);
    // Number words and pronouns that lost their place at the head of a sentence.
    expect(l.text, at).not.toMatch(/[a-z,] (One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve|[A-Z][a-z]+teen|Twenty|Thirty|Forty|Fifty|Sixty|Seventy|Eighty|Ninety|Once|Twice|It|He|She|They) [a-z]/);
    for (const id of l.events) expect(w.events[id], at).toBeDefined();
    for (const id of l.versions) expect(a.versions[id], at).toBeDefined();
    if (l.kind === 'true') {
      // What is said to be true rests on true events, and names nobody who was not in them.
      expect(l.events.length, at).toBeGreaterThan(0);
      const there = said(l);
      for (const id of l.people) expect(there.has(id) || heirs(press, l).has(id) || isHead(press, id), at).toBe(true);
      const years = new Set(l.events.map((id) => w.events[id]!.year)), own = new Set([...years, ...w.customs.flatMap((c) => [c.begun, c.ended ?? w.census.length]), w.census.length, ...l.people.flatMap((id) => [w.people[id]!.died, w.people[id]!.left])]);
      for (const m of l.text.matchAll(/\byear (\d+)/g)) expect(own.has(Number(m[1])) || causedIn(press, l, Number(m[1])), at).toBe(true);
    }
    if (l.kind === 'retold') {
      const v = a.versions[l.versions[0]!]!;
      expect(v.change, at).not.toBeNull();
      expect(l.people, at).toContain(v.teller);
      expect(l.text.includes(`year ${v.year}`) || !/year \d/.test(l.text), at).toBe(true);
    }
    if (l.kind === 'told') expect(l.versions.length, at).toBeGreaterThan(0);
    // A remark names nobody and gives no year, so that it can never be a fact without a source.
    if (l.kind === 'voice') { expect(l.people, at).toEqual([]); expect(l.text, at).not.toMatch(/\byear \d/); }
  }
  // Every object is there, once, by its true name, and every mark on the map leads somewhere.
  const entries = f.sections.flatMap((s) => s.entries), ids = entries.map((e) => e.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const t of w.things) expect(ids).toContain(`thing-${t.id}`);
  for (const m of f.marks) { expect(ids, m.says).toContain(m.entry); expect(w.places[m.place], m.says).toBeDefined(); }
  const labels = f.marks.filter((m) => !m.hollow).map((m) => m.label);
  expect(new Set(labels).size).toBe(labels.length);
  expect(f.ending.paragraphs.flat().length).toBeGreaterThan(1);
  // The finder it names is the one who truly found it.
  for (const t of w.things) {
    const first = w.events.find((e) => e.type === 'find' && e.data['thing'] === t.id && e.data['why'] !== 'visiting'), e = entries.find((x) => x.id === `thing-${t.id}`)!;
    const body = e.blocks.flatMap((b) => (b.type === 'text' ? b.lines : []));
    if (first) expect(body.some((l) => l.events.includes(first.id) && l.people.includes(first.who[0]!.person)), `${w.seed} ${t.kind}`).toBe(true);
    else expect(body.flatMap((l) => l.people), `${w.seed} ${t.kind}`).toEqual([]);
  }
}
/** People at the end of a line of true births that the line cites. */
function heirs(press: Press, l: Line): Set<Id> { return new Set(l.events.map((id) => press.world.events[id]!).filter((e) => e.type === 'birth').flatMap((e) => e.who.map((x) => x.person))); }
/** Who has a thing now is not an event but the state of the house it is in. */
const isHead = (press: Press, id: Id): boolean => press.world.things.some((t) => t.holder !== null && press.world.households[t.holder]?.head === id);
/** The nearest cause of an event that is cited. */
const causedIn = (press: Press, l: Line, year: number): boolean => l.events.some((id) => press.world.events[id]!.causes.some((c) => c.kind === 'event' && press.world.events[c.event]!.year === year));
