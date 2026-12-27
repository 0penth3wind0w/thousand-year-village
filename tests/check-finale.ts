/** What every finale has to keep to. Used by the tests over many seeds. */
import { expect } from 'vitest';
import { allLines } from '../src/finale/index.ts';
import type { Finale, Line } from '../src/finale/types.ts';
import { type Choose } from '../src/news/play.ts';
import type { Press } from '../src/news/press.ts';
import { objectKind } from '../src/engine/objects.ts';
import type { Id } from '../src/engine/types.ts';
import type { Issue } from '../src/news/types.ts';
import { en, finaleOf, LINES, playGame } from './en.ts';

export function finaleFor(seed: number, choose?: Choose): { press: Press; f: Finale } {
  const { press } = playGame(seed, choose);
  return { press, f: finaleOf(press) };
}

const QUIET: readonly string[] = LINES['silence']!, allOf = (i: Issue): string => [...i.stories.flatMap((y) => [y.headline, ...y.paragraphs]), ...i.items.flatMap((y) => y.lines)].join(' ');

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
    // Whom a custom was about, in each of its forms.
    for (const c of w.customs) if (l.events.includes(c.event) || l.events.some((id) => w.events[id]!.type === 'custom-changed' && w.events[id]!.data['custom'] === c.id)) for (const m of [c.moral, ...c.was.map((x) => x.moral)]) if (m.figure?.person !== undefined) ids.add(m.figure.person);
    l.versions.forEach(add);
    return ids;
  };
  for (const x of f.sections.flatMap((s) => s.entries)) {
    const t = /^thing-(\d+)$/.exec(x.id) ? w.things[Number(x.id.slice(6))]! : null;
    if (!t) continue;
    const names = objectKind(t.kind)!.readings.map((r) => r.name), papers = press.issues.flatMap((i) => (i?.items ?? []).flatMap((y) => y.lines)).join(' ');
    const stories = press.issues.flatMap((i) => (i?.stories ?? []).flatMap((y) => [y.headline, ...y.paragraphs])).join(' ');
    if (/Never named/.test(x.kicker)) for (const n of names) expect(en.news.uses(papers, n), `seed ${w.seed}: ${n}, ${x.kicker}`).toBe(false);
    if (/Never named|small print/.test(x.kicker)) for (const n of names) expect(en.news.uses(stories, n), `seed ${w.seed}: ${n}, ${x.kicker}`).toBe(false);
    // And what was in print is not said to have been passed over.
    for (const b of x.blocks) if (b.type === 'rows') for (const row of b.rows) if (row.headline === null && row.lines.some((l) => QUIET.includes(l.text))) {
      for (const i of press.issues) if (i && i.year >= row.from && i.year <= row.to) expect(names.some((n) => en.news.uses(allOf(i), n)), `seed ${w.seed}: ${names[0]}, ${i.year}`).toBe(false);
    }
    if (/Only in the small print/.test(x.kicker)) expect(a.printed.some((y) => y.thing === t.id), `seed ${w.seed}: ${x.kicker}`).toBe(false);
    // Holy is only what a faith was about, and not what got the blame in its story.
    for (const b of x.blocks) if (b.type === 'text') for (const l of b.lines) if (/\bfaith about it|\bholy for|\bIt was holy/.test(l.text)) {
      expect(w.customs.some((c) => c.kind === 'religion' && (c.moral.thing === t.id || a.versions[c.founding]?.claim.lore?.thing === t.id)), `seed ${w.seed}: ${l.text}`).toBe(true);
    }
  }
  for (const x of f.sections.flatMap((y) => y.entries)) for (const b of x.blocks) if (b.type === 'text') for (const l of b.lines) {
    const at = `seed ${w.seed}: ${l.text}`;
    // A name was left out only if it was in no story about it.
    if (LINES['murder.asked']!.includes(l.text as never)) {
      const killing = b.lines.flatMap((y) => y.events).find((id) => w.events[id]!.type === 'murder')!;
      expect(a.printed.filter((y) => y.roots.includes(killing) && y.version !== null && a.versions[y.version]!.claim.who !== null), at).toEqual([]);
    }
    if (/as a good neighbor/.test(l.text)) expect(['fed', 'saved', 'taught', 'made-peace', 'took-for-poor', 'guarded'], at).toContain(a.versions[l.versions[0]!]!.claim.act);
  }
  for (const l of lines) {
    const at = `seed ${w.seed}: ${l.text}`;
    expect(l.text, at).not.toMatch(/undefined|null|NaN|[{}\u0001\u0002\u2014]| {2}|\.\.| \./);
    expect(l.text, at).toMatch(/^[\u201cA-Z\d]/);
    // An event without a short name is no reason worth giving.
    expect(l.text, at).not.toMatch(/what happened in year/);
    expect(l.text, at).not.toMatch(/people of them|\ba [aeio][a-z]|\ban [bcdfgjklmnpqrstvwxyz][a-z]|\b(?!had |that )(\w+) \1\b/);
    // Number words and pronouns that lost their place at the head of a sentence. Somebody may be called One.
    expect(l.people.reduce((t, id) => t.replaceAll(w.people[id]!.name, '-'), l.text), at).not.toMatch(/[a-z,] (One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve|[A-Z][a-z]+teen|Twenty|Thirty|Forty|Fifty|Sixty|Seventy|Eighty|Ninety|Once|Twice|It|He|She|They) [a-z]/);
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
    // A person is not set right by the same person, a theft that came out is not said to be hidden, and whoever lived in a hunger was in it.
    if (/had nothing to do with it|never found it|not in it anywhere/.test(l.text) && l.kind === 'true') expect(new Set(l.people).size === l.people.length && !/^(.+) (?:had nothing to do with it|never found it)\. (?:It was \1|\1 did)\./.test(l.text), at).toBe(true);
    if (/never came out|not come out yet|Nobody suspected|never thought of/.test(l.text)) expect(w.events.some((e) => e.type === 'secret-out' && e.causes.some((c) => c.kind === 'event' && l.events.includes(c.event) && w.events[c.event]!.type === 'theft')), at).toBe(false);
    if (/was not there, and/.test(l.text)) expect(l.events.some((id) => ['plague', 'famine', 'storm'].includes(w.events[id]!.type)), at).toBe(false);
    // What must be done with a thing that is gone cannot be done with it.
    if (/It is still held there that everyone must/.test(l.text) && !/has been gone since/.test(l.text)) expect(w.customs.some((c) => l.events.includes(c.event) && c.moral.thing !== undefined && w.things[c.moral.thing]!.state === 'gone'), at).toBe(false);
    if (l.kind === 'retold') {
      const v = a.versions[l.versions[0]!]!;
      expect(v.change, at).not.toBeNull();
      // What happened to an object later is news of it, and nobody's distortion.
      expect(v.change!.op, at).not.toBe('sequel');
      expect(l.people, at).toContain(v.teller);
      expect(l.text.includes(`year ${v.year}`) || !/year \d/.test(l.text), at).toBe(true);
    }
    // Nobody was left who knew better: then there must not be one.
    if (/otherwise was dead|was left who could|nobody could check/.test(l.text)) {
      const v = a.versions[l.versions[0]!]!, then = w.events[v.roots[0]!]!.year;
      expect(w.people.filter((x) => x.born <= then - 8 && (x.died ?? Infinity) >= v.year && (x.left ?? Infinity) >= v.year), at).toEqual([]);
    }
    if (l.kind === 'told') expect(l.versions.length, at).toBeGreaterThan(0);
    // A remark names nobody and gives no year, so that it can never be a fact without a source.
    if (l.kind === 'voice') { expect(l.people, at).toEqual([]); expect(l.text, at).not.toMatch(/\byear \d/); }
  }
  // The true name of a thing stands in the title, and after that hardly ever: the entry is not a refrain.
  for (const s of f.sections) for (const e of s.entries) {
    const t = /^thing-(\d+)$/.exec(e.id) && w.things[Number(e.id.slice(6))];
    if (!t) continue;
    const name = objectKind(t.kind)!.name.replace("'", '\u2019'), body = e.blocks.flatMap((b) => (b.type === 'text' ? b.lines : b.type === 'rows' ? b.rows.flatMap((x) => x.lines) : [])).filter((l) => /was |is |to |of |for /.test(l.text)).map((l) => l.text).join(' ');
    expect(body.split(name).length - 1, `${w.seed} ${name}: ${body}`).toBeLessThanOrEqual(2);
  }
  // No remark is made twice in one entry. "A line in the small print" can be true of two years.
  for (const e of f.sections.flatMap((s) => s.entries)) {
    const texts = e.blocks.flatMap((b) => (b.type === 'text' ? b.lines : b.type === 'rows' ? b.rows.flatMap((x) => x.lines) : [])).filter((l) => l.kind === 'voice').map((l) => l.text);
    expect(texts.filter((x, i) => texts.indexOf(x) !== i), `seed ${w.seed}: ${e.id}`).toEqual([]);
  }
  // Headlines that are called right told of no wonder, and of the one who truly did it.
  for (const e of f.sections.flatMap((s) => s.entries)) if (e.id === 'heads-right') for (const b of e.blocks) if (b.type === 'rows') for (const row of b.rows) {
    const x = a.printed.find((y) => y.year === row.from && row.headline?.includes(y.headline)), c = x && x.version !== null ? a.versions[x.version]!.claim : null, at = `seed ${w.seed}: ${row.headline}`;
    expect(c, at).not.toBeNull();
    expect(c!.marvel, at).toBeNull();
    if (c!.who?.person !== undefined) expect(w.events[x!.roots[0]!]!.who.some((y) => y.person === c!.who!.person), at).toBe(true);
  }
  // Every object is there, once, by its true name, and every mark on the map leads somewhere.
  const entries = f.sections.flatMap((s) => s.entries), ids = entries.map((e) => e.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const t of w.things) expect(ids).toContain(`thing-${t.id}`);
  for (const m of f.marks) { expect(ids, m.says).toContain(m.entry); expect(w.places[m.place], m.says).toBeDefined(); expect(w.places[m.place]!.kind, `${w.seed} ${m.says} is not on the map`).not.toBe('stone'); }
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
