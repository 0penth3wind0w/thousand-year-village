/** What `check-paper.ts` and `check-finale.ts` ask of the English game, asked of the French one: whole games, by the words of this language. */
import { expect } from 'vitest';
import { OBJECTS } from '../../../src/engine/objects.ts';
import type { Id, WorldState } from '../../../src/engine/types.ts';
import { allLines, finaleOf, type Finale, type Line } from '../../../src/finale/index.ts';
import { language as L } from '../../../src/lang/fr/index.ts';
import { seedChoice } from '../../../src/news/offer.ts';
import { leave } from '../../../src/news/play.ts';
import { ISSUES, nextIssue, openPress, type Press } from '../../../src/news/press.ts';
import type { Issue, Source } from '../../../src/news/types.ts';
import { cardOf, mayBeAsked } from '../../../src/talk/card.ts';
import { messagesFor } from '../../../src/talk/prompt.ts';
import { checkIssue, checkWords } from '../sample.ts';
import { rules } from './rules.ts';

const NAME = (w: WorldState, id: Id): string => { const p = w.people[id]!; return L.names.full(p.name, w.families[p.family]!.name, 1, null, p.sex); };
/** Nobody of the same name may be meant instead: "Seja Reirnun II" is somebody else. */
const exact = (w: WorldState, id: Id): string => `(?<!\\p{L})${NAME(w, id)}(?! [IVX]+(?!\\p{L}))(?!\\p{L})`;
const has = (w: WorldState, text: string, id: Id): boolean => new RegExp(exact(w, id), 'u').test(text);
/** Slips that only show once the holes are filled. */
export const FILLED = new RegExp([
  '[{}\\u0001\\u0002]|undefined|\\[object', ',\\s*,|,\\.|\\.,|;\\.|:\\s*[:.]|\\?\\?', '(?<!\\p{L})(?:de (?:du|des|aux?)|à aux?|(?:de|à) un une)(?!\\p{L})', '(?<!\\p{L})(?:du|des|aux?) (?:l’|d’|le |la |les |un |une )',
  '(?<!\\p{L})d’(?:l’|le |les )(?!\\p{L}+(?:er|ir|re)(?!\\p{L}))', '(?<![\\d\\p{L}])(?:0|1) ans', '(l’an \\d+), (?:en )?\\1(?!\\d)', '(?<!\\p{L})famille famille', '(?<![\\p{L}’])une? (?:le|la|les|l’|un|une)(?!\\p{L})(?! par)', '(?<!\\p{L})si ils?(?!\\p{L})', '[.!?…] \\p{Ll}(?<!…[\u00a0\u202f ]\\p{Ll})(?<!»[\u00a0\u202f ]\\p{Ll})(?<![!?] \\p{Ll})',
].join('|'), 'u');
/** A past participle right after a name. Each entry is the man's form and the woman's. */
const PAST: readonly (readonly [string, string])[] = ['né', 'arrivé', 'allé', 'resté', 'tombé', 'rentré', 'entré', 'monté', 'enterré', 'noyé', 'marié', 'tué', 'accusé', 'jugé', 'banni', 'parti', 'sorti', 'puni', 'chassé', 'venu', 'devenu', 'revenu', 'descendu', 'pendu', 'perdu', 'choisi', 'élu', 'trouvé', 'mort'].map((x) => [x, `${x}e`] as const);
/** Women and men alike: "Seja Reirnun est morte", "Zern Reirnun est mort". */
function agrees(w: WorldState, text: string, at: string): void {
  for (const m of text.matchAll(/(\p{Lu}\p{Ll}+ \p{Lu}\p{Ll}+)(?: [IVX]+)?(?:, \p{Ll}[^,.]{2,30},)? (?:est|était|fut|a été|avait été|s’est|serait) (?:jamais |presque |donc |aussi |ensuite |enfin |encore )?(\p{Ll}+)(?!\p{L})/gu)) {
    const sexes = new Set(w.people.filter((p) => NAME(w, p.id) === m[1]).map((p) => p.sex));
    if (sexes.size !== 1 || /(?: et | ni |, )$/.test(text.slice(0, m.index))) continue;
    for (const [he, she] of PAST) if (m[2] === (sexes.has('f') ? he : she)) expect.fail(`${at}: ${m[0]}`);
  }
}
export function checkPaper(seed: number, objects = true): { press: Press; issues: Issue[] } {
  const press = openPress(seed), w = press.world, out: Issue[] = [];
  while (press.issues.length < ISSUES) {
    const issue = nextIssue(press, L);
    if (!issue) break;
    out.push(issue);
    one(w, issue, seed, press.issues);
    visits(w, issue, seed);
    if (objects && issue.number < ISSUES) leave(w, issue.number, seedChoice(w, issue.number));
  }
  expect(out).toHaveLength(w.over === null ? ISSUES : Math.floor(w.over / 100));
  return { press, issues: out };
}
/** Everybody who can be visited: the profile, what could be asked, and what a language model would be told. */
function visits(w: WorldState, issue: Issue, seed: number): void {
  for (const id of w.alive) {
    if (!mayBeAsked(w, id, issue.year)) continue;
    const card = cardOf(w, id, issue.year, { ...issue.paper }, L), p = L.talk.profile(card), ask = L.talk.openers(card);
    for (const line of [p.line, ...p.paragraphs, ...(p.stories ? [p.stories.heading, ...p.stories.lines] : []), ...ask, ...messagesFor(card, [], ask[0]!, L).flatMap((m) => m.content.split('\n').map((x) => x.replace(/^- /, '')))]) {
      const at = `${seed} ${issue.year} visit to ${p.name}: ${line}`;
      checkWords(line, rules, at);
      expect(line, at).not.toMatch(FILLED);
      agrees(w, line, at);
    }
  }
}
function one(w: WorldState, issue: Issue, seed: number, earlier: Press['issues']): void {
  checkIssue(L, issue, w, rules, earlier);
  expect(issue.stories.length).toBeGreaterThanOrEqual(3);
  const pieces: { lines: string[]; sources: readonly Source[]; name: string }[] = [
    ...issue.stories.map((s) => ({ lines: [s.kicker, s.headline, ...(s.deck ? [s.deck] : []), ...s.paragraphs], sources: s.sources, name: s.id })),
    ...issue.items.map((x) => ({ lines: [x.heading, ...x.lines], sources: x.sources, name: x.kind }))];
  for (const p of pieces) {
    expect(p.sources.length, p.name).toBeGreaterThan(0);
    for (const line of p.lines) { expect(line, `${seed} ${issue.year} ${p.name}`).not.toMatch(FILLED); agrees(w, line, `${seed} ${issue.year} ${p.name}: ${line}`); }
  }
  for (const s of issue.stories) {
    expect(s.headline, `${seed} ${issue.year}`).not.toMatch(/(?<!\.\.)\.$/);
    for (const p of s.paragraphs) {
      expect(p, `${seed} ${issue.year}`).toMatch(/[.!?…»]$/);
      for (const m of p.matchAll(/l’an (\d+)/g)) expect(Number(m[1]), `${seed} ${s.headline}: ${p}`).toBeLessThanOrEqual(issue.year);
    }
    // The dead, and those who rowed away, say nothing today.
    const text = s.paragraphs.join('\n').replace(/«[^»]*»/g, '«»');
    const named = w.people.filter((p) => has(w, text, p.id));
    for (const p of named) {
      if (p.died === null && p.left === null || named.some((x) => x.id !== p.id && NAME(w, x.id).endsWith(NAME(w, p.id)))) continue;
      expect(text, `${seed} ${issue.year} ${s.headline}: ${NAME(w, p.id)} is dead or gone`).not.toMatch(new RegExp(`(?:dit|dit-on|répond|prévient|soutient|explique|ajoute|assure|selon|d’après) ${exact(w, p.id)}, \\d+|${exact(w, p.id)}, \\d+\u00a0ans, (?:dit|soutient|assure|raconte)`, 'u'));
    }
  }
}

const strings = (f: Finale): string[] => f.sections.flatMap((s) => [s.title, ...s.entries.flatMap((e) => [e.kicker, e.title.text])]);
export function checkLast(press: Press): Finale {
  const f = finaleOf(press, L), w = press.world, a = press.archive, lines = allLines(f);
  for (const t of [...strings(f), ...f.marks.map((m) => m.says)]) checkWords(t, rules, `${w.seed}: ${t}`);
  const said = (l: Line): Set<Id> => {
    const ids = new Set<Id>(l.events.flatMap((id) => [...w.events[id]!.who.map((x) => x.person), ...(typeof w.events[id]!.data['dead'] === 'number' ? [Number(w.events[id]!.data['dead'])] : [])]));
    // An insult can be an old story about somebody else. Whose it was is told with it.
    for (const m of l.text.matchAll(/histoire[^.]*? (?:de |d’)([^,.]+)/g)) for (const p of w.people) if (m[1]!.includes(NAME(w, p.id))) ids.add(p.id);
    for (const c of w.customs) if (l.events.includes(c.event) || l.events.some((id) => w.events[id]!.type === 'custom-changed' && w.events[id]!.data['custom'] === c.id)) for (const m of [c.moral, ...c.was.map((x) => x.moral)]) if (m.figure?.person !== undefined) ids.add(m.figure.person);
    for (const id of l.versions) {
      const v = a.versions[id]!, c = v.claim;
      ids.add(v.teller);
      for (const x of [c.who, c.to, c.because?.who, c.moral?.figure, c.lore?.turn?.who]) if (x?.person !== undefined) ids.add(x.person);
      for (const y of v.change?.why ?? []) for (const x of Object.values(y)) if (typeof x === 'number') ids.add(x);
      for (const e of v.roots) for (const x of w.events[e]!.who) ids.add(x.person);
    }
    for (const id of l.events) for (const c of [w.events[id]!]) if (c.type === 'birth') for (const x of c.who) ids.add(x.person);
    return ids;
  };
  const causedIn = (l: Line, year: number): boolean => l.events.some((id) => w.events[id]!.causes.some((c) => c.kind === 'event' && w.events[c.event]!.year === year));
  for (const l of lines) {
    const at = `seed ${w.seed}: ${l.kind} ${l.text}`;
    checkWords(l.text, rules, at);
    expect(l.text, at).not.toMatch(FILLED);
    agrees(w, l.text, at);
    expect(l.text, at).not.toMatch(/\u2014/);
    if (l.kind === 'true') {
      expect(l.events.length, at).toBeGreaterThan(0);
      const there = said(l), own = new Set([...l.events.map((id) => w.events[id]!.year), ...w.customs.flatMap((c) => [c.begun, c.ended ?? w.census.length]), w.census.length, ...l.people.flatMap((id) => [w.people[id]!.died, w.people[id]!.left])]);
      for (const id of l.people) expect(there.has(id) || w.things.some((t) => t.holder !== null && w.households[t.holder]?.head === id), at).toBe(true);
      for (const m of l.text.replace(/«[^»]*»/g, '').matchAll(/l’an (\d+)/g)) expect(own.has(Number(m[1])) || causedIn(l, Number(m[1])), at).toBe(true);
    }
    if (l.kind === 'told') expect(l.versions.length, at).toBeGreaterThan(0);
    if (l.kind === 'voice') { expect(l.people, at).toEqual([]); expect(l.text, at).not.toMatch(/l’an \d/); }
    if (l.kind === 'retold') { expect(a.versions[l.versions[0]!]!.change, at).not.toBeNull(); expect(l.people, at).toContain(a.versions[l.versions[0]!]!.teller); }
  }
  const entries = f.sections.flatMap((s) => s.entries), ids = entries.map((e) => e.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const m of f.marks) expect(ids, m.says).toContain(m.entry);
  for (const t of w.things) {
    const e = entries.find((x) => x.id === `thing-${t.id}`)!, body = e.blocks.flatMap((b) => (b.type === 'text' ? b.lines : []));
    expect(e, `${w.seed} ${t.kind}`).toBeDefined();
    expect(e.title.text, `${w.seed}`).toContain(L.finale.objects[t.kind]!.head);
    const first = w.events.find((x) => x.type === 'find' && x.data['thing'] === t.id && x.data['why'] !== 'visiting');
    if (first) expect(body.some((l) => l.events.includes(first.id) && l.people.includes(first.who[0]!.person)), `${w.seed} ${t.kind}`).toBe(true);
    else expect(body.flatMap((l) => l.people), `${w.seed} ${t.kind}`).toEqual([]);
    // The name in the paper is the name here, and what never was named is not said to have been.
    const names = OBJECTS.find((o) => o.id === t.kind)!.readings.map((r) => L.names.reading(t.kind, r.key)), stories = press.issues.flatMap((i) => (i?.stories ?? []).flatMap((y) => [y.headline, ...y.paragraphs])).join('\n');
    if (!a.printed.some((y) => y.thing === t.id) && !e.kicker.includes('seulement en passant')) for (const n of names) expect(stories.includes(n) && press.world.things.filter((x) => x.kind === t.kind).length === 1, `${w.seed}: ${n}, ${e.kicker}`).toBe(false);
  }
  return f;
}
