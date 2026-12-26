/** The sample every language has: the issue of the year 200 in village 910071, one villager, and the cube in the finale. */
import { expect } from 'vitest';
import { CRAFTS } from '../../src/engine/crafts.ts';
import { OBJECTS } from '../../src/engine/objects.ts';
import type { WorldState } from '../../src/engine/types.ts';
import { allLines, finaleOf, type Entry, type Finale } from '../../src/finale/index.ts';
import type { Language } from '../../src/lang/language.ts';
import { lacks } from '../../src/lang/lacks.ts';
import { GAP } from '../../src/lang/missing.ts';
import type { Village } from '../../src/news/known.ts';
import { seedChoice } from '../../src/news/offer.ts';
import { ISSUES, nextIssue, openPress } from '../../src/news/press.ts';
import { leave, playGame } from '../../src/news/play.ts';
import { issueText } from '../../src/news/text.ts';
import type { Issue, Source } from '../../src/news/types.ts';
import { cardOf } from '../../src/talk/card.ts';
import { messagesFor } from '../../src/talk/prompt.ts';
import { language as en } from '../../src/lang/en/index.ts';
import { things } from './names.ts';
import { BROKEN, type Rules } from './rules.ts';

const SEED = 910071, CUBE = { object: 'cube', place: 7 };
const pieces = (i: Issue): { name: string; lines: string[]; sources: readonly Source[] }[] => [
  { name: 'head', lines: [i.paper.name, i.paper.motto, i.paper.price], sources: [] },
  ...i.stories.map((s) => ({ name: s.id, lines: [s.kicker, s.headline, ...(s.deck ? [s.deck] : []), ...s.paragraphs], sources: s.sources })),
  ...i.items.map((x) => ({ name: x.kind, lines: [x.heading, ...x.lines], sources: x.sources })),
];
/** No gap, no broken hole, no slip. */
export function checkWords(text: string, r: Rules, where: string): void {
  expect(text, where).not.toMatch(GAP);
  expect(text, where).not.toMatch(BROKEN);
  expect(text, where).not.toMatch(r.slips);
}
/** `earlier`: the issues before this one. An old headline is quoted as it was printed, whoever has the credit by now. */
export function checkIssue(L: Language, i: Issue, w: WorldState, r: Rules, earlier: readonly (Issue | null)[] = []): void {
  const old = earlier.flatMap((x) => (x && x.year < i.year ? x.stories.map((s) => s.headline) : [])), quotes = (s: string): boolean => old.some((h) => L.news.cites(s, h));
  for (const p of pieces(i)) for (const line of p.lines) checkWords(line, r, `${i.year} ${p.name}: ${line}`);
  const text = pieces(i).flatMap((p) => p.lines).join('\n');
  expect(text).not.toMatch(r.truth);
  for (const [id, word] of Object.entries(r.modern)) expect(text, `${i.year}: names the ${id}`).not.toMatch(word);
  // As in English: the engine knows who did it, and the village does not.
  const cited = pieces(i).flatMap((p) => p.sources.flatMap((s) => (s.kind === 'event' ? [w.events[s.event]!] : [])));
  for (const e of cited) expect(['affair', 'blackmail', 'jilted', 'loan', 'false-accusation'].includes(e.type) || (e.type === 'theft' && !e.data['caught']) || (e.type === 'birth' && !!e.data['hidden']), `${i.year}: ${e.type}`).toBe(false);
  const name = (id: number): string => { const p = w.people[id]!; return L.names.full(p.name, w.families[p.family]!.name, 1, null, p.sex); };
  // What is told is what the living remember, and what a feast or a rule goes on telling when nobody does any more. The issue cites it then.
  const told = new Set([...w.alive.flatMap((id) => w.people[id]!.memory.map((m) => m.version)), ...pieces(i).flatMap((p) => p.sources.flatMap((s) => (s.kind === 'belief' && w.versions[s.version] ? [s.version] : [])))]), sentences = text.split(/(?<=[.!?\u2026][\s\u00a0\u202f\u00bb]*)\s|(?<=[\u3002\uff01\uff1f]\u300d?)|\n/);
  for (const e of w.events) {
    if (e.type !== 'murder' || !e.data['hidden'] || i.year - e.year > 100) continue;
    const killer = e.who.find((x) => x.role === 'killer')!.person, victim = e.who.find((x) => x.role === 'victim')!.person, both = (xs: readonly (number | undefined)[]): boolean => xs.includes(killer) && xs.includes(victim);
    if ([...told].some((v) => { const c = w.versions[v]!.claim; return c.act === 'killed' && both([c.who?.person, c.to?.person]); }) || w.events.some((x) => x.type === 'secret-out' && x.data['secret'] === 'murder' && x.year <= i.year && x.who.some((q) => q.person === killer))) continue;
    for (const s of sentences) if (s.includes(name(killer)) && s.includes(name(victim))) expect(s, `${i.year}: names a hidden killer`).not.toMatch(r.killed);
  }
  // Whoever the finding is no longer credited to is not named beside it.
  for (const t of w.things) {
    const about = [...told].map((v) => w.versions[v]!).filter((v) => v.claim.lore?.thing === t.id);
    if (about.length === 0) continue;
    // A story about something else may name who brought the thing home, and be believed.
    const credited = new Set([...about.flatMap(({ claim: c }) => [c.who?.person, c.lore!.turn?.who?.person]), ...[...told].flatMap((x) => { const b = w.versions[x]!.claim.because; return b?.thing === t.id ? [b.who.person] : []; })]), shown = about.map((v) => L.names.reading(t.kind, v.claim.lore!.reading));
    for (const root of new Set(about.map((v) => v.roots[0]!))) {
      const finder = w.events[root]!.who[0]!.person;
      if (![...credited].some((x) => x !== undefined && name(x) === name(finder))) for (const s of sentences) if (s.includes(name(finder)) && shown.some((n) => s.includes(n)) && !quotes(s)) expect(s, `${i.year}: gives the finder away`).not.toMatch(r.found);
    }
  }
}
const strings = (e: Entry): string[] => [e.kicker, e.title.text, ...e.blocks.flatMap((b) => (b.type === 'rows' ? b.rows.flatMap((x) => [x.headline ?? '', ...x.lines.map((l) => l.text)]) : b.type === 'pair' ? [...b.truth, ...b.told].map((l) => l.text) : b.lines.map((l) => l.text)))];

export function checkSample(L: Language, r: Rules): void {
  const { press } = playGame(SEED, L, (_, n) => (n === 1 ? CUBE : null)), w = press.world, issue = press.issues[1]!;
  expect(issue.stories.map((s) => s.kind)).toEqual(['killing', 'find', 'custom']);
  checkIssue(L, issue, w, r);
  expect(issueText(issue)).toContain(L.names.reading('cube', 'fields'));

  const f = finaleOf(press, L), entry = f.sections[0]!.entries[0]!, all = strings(entry);
  expect(entry.title.text).toContain(L.finale.objects['cube']!.head);
  for (const line of all) checkWords(line, r, line);
  // The finale finds what was printed about it, although it looks for it in finished text.
  expect(all).toContain(issue.stories[1]!.headline);
  expect(entry.kicker).toContain(L.names.reading('cube', 'fields'));

  // The villager is visited in the year 200, so the world has to be the one of that year.
  const then = playGame(SEED, L, (_, n) => (n === 1 ? CUBE : null)).press;
  expect(then.issues[1]).toEqual(issue);
}
/** One villager, as the page would show them in the year 200. */
export function checkVisit(L: Language, r: Rules, w: WorldState, issue: Issue): void {
  const zern = w.people.find((p) => p.name === 'Zern' && w.families[p.family]!.name === 'Reirnun' && w.alive.includes(p.id))!, card = cardOf(w, zern.id, 200, { ...issue.paper }, L);
  const p = L.talk.profile(card), ask = L.talk.openers(card), said = [p.name, p.line, ...p.paragraphs, p.stories!.heading, ...p.stories!.lines, ...ask, ...messagesFor(card, [], ask[0]!, L).flatMap((m) => m.content.split('\n').map((x) => x.replace(/^- /, '')))];
  for (const line of said) checkWords(line, r, line);
  for (const [id, word] of Object.entries(r.modern)) expect(said.join('\n'), `names the ${id}`).not.toMatch(word);
  expect(p.name).toBe(L.report.name(w, zern.id));
  expect(p.stories!.lines.length).toBe(5);
}

/** A printer must leave the names of things as they are, or the finale would not find them. */
export function checkNamesInPrint(L: Language, r: Rules): void {
  for (const o of OBJECTS) for (const x of o.readings) {
    const name = L.names.reading(o.id, x.key);
    if (GAP.test(name)) continue;
    expect(L.news.finish(name)).toBe(name);
    expect(L.news.mentions(L.news.finish(name), name)).toBe(true);
    for (const word of Object.values(r.modern)) expect(name).not.toMatch(word);
  }
}
/** The words that come with the holes must be free to print, or the list of forbidden words forbids too much. */
function checkFixed(L: Language, r: Rules): void {
  const press = openPress(910071), v = { w: press.world, L, year: 0 } as unknown as Village;
  for (const word of [...things(L.names), ...CRAFTS.map((c) => L.news.hole('x', { x: { is: 'craft', id: c.id } }, v)!)]) {
    for (const [id, x] of Object.entries(r.modern)) expect(word, `the list for the ${id} forbids it`).not.toMatch(x);
    expect(word).not.toMatch(r.truth);
  }
}
/** Every line that the village could print, before any hole is filled. */
export function checkBank(L: Language, r: Rules): void {
  checkFixed(L, r);
  expect(Object.keys(r.modern).sort()).toEqual(OBJECTS.map((o) => o.id).sort());
  for (const [slot, lines] of Object.entries(L.news.bank)) for (const line of lines) {
    for (const [id, word] of Object.entries(r.modern)) expect(line, `${slot} names the ${id}`).not.toMatch(word);
    expect(line, slot).not.toMatch(r.truth);
    expect(line, slot).not.toMatch(/\u2014/);
  }
}
/** For a language that says it is finished: nothing is missing, and whole games read without a fault. */
export function checkWhole(L: Language, r: Rules, seeds: readonly number[]): void {
  expect(lacks(L, en)).toEqual([]);
  for (const seed of seeds) {
    const press = openPress(seed), w = press.world;
    // Each issue is held against the world it was printed from. Later on, the credit for a finding may have moved to somebody else.
    while (press.issues.length < ISSUES) {
      const i = nextIssue(press, L), n = press.issues.length;
      if (i) checkIssue(L, i, w, r, press.issues);
      if (n < ISSUES && w.over === null) leave(w, n, seedChoice(w, n));
    }
    const f: Finale = finaleOf(press, L);
    for (const line of [...allLines(f).map((l) => l.text), ...f.sections.flatMap((s) => [s.title, ...s.entries.flatMap(strings)]), ...f.marks.map((m) => m.says)]) checkWords(line, r, `${seed}: ${line}`);
  }
}
