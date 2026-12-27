/** What `check-paper.ts` and `check-finale.ts` ask of the English game, asked of the Chinese one: whole games, by the words of this language. */
import { expect } from 'vitest';
import { OBJECTS } from '../../../src/engine/objects.ts';
import type { Id, WorldState } from '../../../src/engine/types.ts';
import { allLines, finaleOf, type Finale, type Line } from '../../../src/finale/index.ts';
import { language as L } from '../../../src/lang/zh-hant/index.ts';
import { numeral } from '../../../src/lang/zh-hant/names.ts';
import { seedChoice } from '../../../src/news/offer.ts';
import { leave } from '../../../src/news/play.ts';
import { ISSUES, nextIssue, openPress, type Press } from '../../../src/news/press.ts';
import type { Issue, Source } from '../../../src/news/types.ts';
import { checkIssue, checkWords } from '../sample.ts';
import { rules } from './rules.ts';

const NAME = (w: WorldState, id: Id): string => { const p = w.people[id]!; return L.names.full(p.name, w.families[p.family]!.name, 1, null, p.sex); };
/** Nobody of the same name may be meant instead: 二世 is somebody else. */
const has = (w: WorldState, text: string, id: Id): boolean => new RegExp(`${NAME(w, id)}(?![\\p{Script=Han}]?世)`, 'u').test(text);
/** Slips that only show once the holes are filled. */
export const FILLED = new RegExp([
  '[{}\\u0001\\u0002]|undefined|null|NaN|\\[object', '的的', '(?<!現)在在', '了了', '和和(?!樂|氣)', '那那', '([年春夏秋冬天後前]，){2}', '年年年', '時候時候', '的時候的時候',
  '在(?:去年|隔年)', '(?<!最)後的時候', '。。|，，|，。|。，|：：|「」|『』', '\\d+年(?:春|夏|秋|冬)天的時候', '[一二三四五六七八九十]+[個隻條位年][個隻條位年](?<!一個個)(?!子|置)', '(?<![一二三四五六七八九十百千零第])二[個隻條位]', '人個人', '個人人', '。」。',
].join('|'), 'u');
/** 芮爾農家 has its 家 already. */
const twice = (w: WorldState, line: string, at: string): void => { if (line.includes('家家')) for (const f of w.families) expect(line, at).not.toContain(`${L.names.family(f.name)}家家`); };
export function checkPaper(seed: number, objects = true): { press: Press; issues: Issue[] } {
  const press = openPress(seed), w = press.world, out: Issue[] = [];
  while (press.issues.length < ISSUES) {
    const issue = nextIssue(press, L);
    if (!issue) break;
    out.push(issue);
    one(w, issue, seed, press.issues);
    if (objects && issue.number < ISSUES) leave(w, issue.number, seedChoice(w, issue.number));
  }
  expect(out).toHaveLength(w.over === null ? ISSUES : Math.floor(w.over / 100));
  return { press, issues: out };
}
function one(w: WorldState, issue: Issue, seed: number, earlier: Press['issues']): void {
  checkIssue(L, issue, w, rules, earlier);
  expect(issue.stories.length).toBeGreaterThanOrEqual(3);
  const pieces: { lines: string[]; sources: readonly Source[]; name: string }[] = [
    ...issue.stories.map((s) => ({ lines: [s.kicker, s.headline, ...(s.deck ? [s.deck] : []), ...s.paragraphs], sources: s.sources, name: s.id })),
    ...issue.items.map((x) => ({ lines: [x.heading, ...x.lines], sources: x.sources, name: x.kind }))];
  for (const p of pieces) {
    expect(p.sources.length, p.name).toBeGreaterThan(0);
    for (const line of p.lines) { expect(line, `${seed} ${issue.year} ${p.name}`).not.toMatch(FILLED); twice(w, line, `${seed} ${issue.year} ${p.name}: ${line}`); }
  }
  for (const s of issue.stories) {
    expect(s.headline, `${seed} ${issue.year}`).not.toMatch(/。$/);
    for (const p of s.paragraphs) {
      expect(p, `${seed} ${issue.year}`).toMatch(/[。！？…」』]$/);
      // Counting on from the last year named may not lead beyond the day the paper came out.
      let year = 0;
      for (const m of p.matchAll(/(\d+)年(?:春天|夏天|秋天|冬天)|([一二兩三四五六七八九十]+)年後/g)) {
        if (m[1]) year = Number(m[1]); else if (year > 0) year += Array.from({ length: 40 }, (_, i) => i).find((n) => numeral(n) === m[2] || (n === 2 && m[2] === '兩')) ?? 0;
        expect(year, `${seed} ${s.headline}: ${p}`).toBeLessThanOrEqual(issue.year);
      }
    }
    // The dead, and those who rowed away, say nothing today.
    const text = s.paragraphs.join('\n').replace(/「[^」]*」/g, '「」');
    const named = w.people.filter((p) => has(w, text, p.id));
    for (const p of named) {
      if (p.died === null && p.left === null || named.some((x) => x.id !== p.id && NAME(w, x.id).endsWith(NAME(w, p.id)))) continue;
      expect(text, `${seed} ${issue.year} ${s.headline}: ${NAME(w, p.id)} is dead or gone`).not.toMatch(new RegExp(`(?:」|今年)\\d+歲的(?:[\\p{Script=Han}]{2,5})?${NAME(w, p.id)}(?:說|點)|${NAME(w, p.id)}(?:到現在還是|今天還|現在還)`, 'u'));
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
    for (const m of l.text.matchAll(/拿([^，。]+?)的老故事笑/g)) for (const p of w.people) if (m[1]!.replace(/(?:[二三四五六七八九]|[二三四五六七八九]?十[一二三四五六七八九]?)世$/u, '').endsWith(NAME(w, p.id))) ids.add(p.id);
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
    twice(w, l.text, at);
    expect(l.text, at).not.toMatch(/\u2014/);
    if (l.kind === 'true') {
      expect(l.events.length, at).toBeGreaterThan(0);
      const there = said(l), own = new Set([...l.events.map((id) => w.events[id]!.year), ...w.customs.flatMap((c) => [c.begun, c.ended ?? w.census.length]), w.census.length, ...l.people.flatMap((id) => [w.people[id]!.died, w.people[id]!.left])]);
      for (const id of l.people) expect(there.has(id) || w.things.some((t) => t.holder !== null && w.households[t.holder]?.head === id), at).toBe(true);
      for (const m of l.text.replace(/『[^』]*』/g, '').matchAll(/(\d+)年/g)) expect(own.has(Number(m[1])) || causedIn(l, Number(m[1])), at).toBe(true);
    }
    if (l.kind === 'told') expect(l.versions.length, at).toBeGreaterThan(0);
    if (l.kind === 'voice') { expect(l.people, at).toEqual([]); expect(l.text, at).not.toMatch(/\d年/); }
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
    if (!a.printed.some((y) => y.thing === t.id) && !e.kicker.includes('順帶提到名字')) for (const n of names) expect(stories.includes(n) && press.world.things.filter((x) => x.kind === t.kind).length === 1, `${w.seed}: ${n}, ${e.kicker}`).toBe(false);
  }
  return f;
}
