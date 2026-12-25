/** What you left: what each thing truly was, who truly found it, what the papers called it, and where it is now. */
import { objectKind, readingOf } from '../engine/objects.ts';
import type { Claim, Custom, Id, Moral, Thing, TrueEvent, Version } from '../engine/types.ts';
import { BANK } from '../news/bank/index.ts';
import type { Issue, Printed } from '../news/types.ts';
import { num } from '../news/vars.ts';
import { mark, type Vars } from '../news/write.ts';
import { blowName } from '../report/things.ts';
import { customName, moralText } from '../report/tell.ts';
import { MARVELS, RULES } from './bank/legends.ts';
import { TRUTHS } from './bank/objects.ts';
import { chainOf, step } from './retold.ts';
import type { Block, Entry, Line, MapMark, Row } from './types.ts';
import { type Pen, r, some, text, times, years } from './pen.ts';

const ERRANDS: Record<string, string> = {
  water: 'fetching water', washing: 'washing clothes', plough: 'ploughing', hoeing: 'hoeing', tide: 'walking the tide line', net: 'pulling in a net', visit: 'visiting the graves', firewood: 'gathering firewood', goat: 'looking for a goat',
  shortcut: 'taking a shortcut', mussels: 'picking mussels', reeds: 'cutting reeds', stuck: 'pulling one foot out of the mud', eggs: 'collecting eggs', dare: 'climbing for a dare', playing: 'playing', digging: 'digging', rafters: 'clearing out the rafters', visiting: 'visiting',
};
export const errandOf = (e: TrueEvent): string => (e.data['why'] === 'visit' && e.data['again'] ? 'paying a visit' : ERRANDS[String(e.data['why'])] ?? 'passing by');
export const trueName = (t: Thing): string => objectKind(t.kind)!.name;
const theThing = (t: Thing): string => trueName(t).replace(/^an? /, 'the ');

/** Everything true about one object that the page may want to tell. */
export interface Facts {
  t: Thing; left: TrueEvent; issue: number;
  life: readonly TrueEvent[]; finds: TrueEvent[]; first: TrueEvent | null;
  printed: Printed[]; customs: Custom[];
  /** Blood that goes back to it, by way of the events named in `blood.path`. */
  blood: { event: TrueEvent; path: Id[] } | null;
  score: number;
}

/** The nearest killing, feud, fighting or hunt for a culprit that this led to, at most three steps on. */
function bloodOf(p: Pen, life: readonly TrueEvent[]): Facts['blood'] {
  let level: { id: Id; path: Id[] }[] = life.map((e) => ({ id: e.id, path: [e.id] }));
  const seen = new Set(level.map((x) => x.id)), found: { event: TrueEvent; path: Id[] }[] = [];
  for (let i = 0; i < 3; i++) {
    const next: typeof level = [];
    for (const { id, path } of level) for (const c of p.event(id).consequences) {
      if (c.kind !== 'event' || seen.has(c.event)) continue;
      seen.add(c.event);
      const e = p.event(c.event), at = { id: e.id, path: [...path, e.id] };
      next.push(at);
      if (['murder', 'war', 'feud', 'scapegoat'].includes(e.type)) found.push({ event: e, path: at.path });
    }
    level = next;
  }
  const rank = (e: TrueEvent): number => ({ war: 4, murder: 3, scapegoat: 2 })[e.type as string] ?? 1;
  return found.sort((a, b) => rank(b.event) - rank(a.event) || a.path.length - b.path.length || a.event.id - b.event.id)[0] ?? null;
}

/** The objects a custom is about: what it says itself comes before the story that it was made from. A faith is not about a thing that only got the blame in its story. */
function ownersOf(p: Pen, c: Custom): Id[] {
  const named = [c.moral, ...c.was.map((x) => x.moral)].flatMap((m) => (m.thing === undefined ? [] : [m.thing])), from = p.version(c.founding)?.claim, other = from?.lore?.thing ?? (c.kind === 'religion' ? undefined : from?.because?.thing);
  return named.length > 0 ? named : other === undefined ? [] : [other];
}
export function factsOf(p: Pen, t: Thing): Facts {
  // The world now and then lets somebody steal from their own house. There is nothing to tell about that.
  const life = p.life(t.id).filter((e) => e.type !== 'input' && !(e.type === 'theft' && r(e, 'thief') === r(e, 'victim'))), left = p.event(t.left);
  const finds = life.filter((e) => e.type === 'find' && e.data['why'] !== 'visiting');
  const printed = p.archive.printed.filter((x) => x.thing === t.id);
  const customs = p.w.customs.filter((c) => ownersOf(p, c).includes(t.id)).filter((c) => p.version(c.founding) && p.version(c.story));
  const blood = bloodOf(p, life), hidden = life.filter((e) => e.type === 'theft' && !e.data['caught'] && !p.out(e));
  const thieves = hidden.map((e) => e.who[0]!.person), first = finds[0] ?? null;
  const wrong = printed.some((x) => { const c = p.version(x.version)?.claim; return c?.who?.person !== undefined && c.who.person !== first?.who[0]!.person; });
  const score = printed.filter((x) => x.lore).length * 1.8 + Math.min(4, customs.length * 2) + (new Set(thieves).size < thieves.length ? 2 : hidden.length > 0 ? 0.8 : 0) + (blood ? 1.6 : 0) + (wrong ? 1.4 : 0)
    + (printed.some((x) => x.lore?.marvel) ? 1 : 0) + Math.min(1.5, finds.length * 0.2) + (first ? 0 : -6) + Math.min(1.5, new Set(printed.map((x) => x.lore?.reading)).size * 0.5);
  return { t, left, issue: Math.floor(left.year / 100), life, finds, first, printed, customs, blood, score };
}

/** Something about it in an issue, apart from the stories. */
function inSmallPrint(issue: Issue | null, f: Facts, p: Pen): boolean {
  if (!issue) return false;
  const names = objectKind(f.t.kind)!.readings.map((x) => x.name), looks = BANK[`thing.${f.t.kind}.short`] ?? [], own = new Set(f.life.map((e) => e.id));
  return issue.items.some((x) => x.lines.some((l) => names.some((n) => l.includes(n)) || looks.some((s) => l.includes(s.replace(/'/g, '\u2019')) || l.includes(s)))
    || x.sources.some((s) => (s.kind === 'event' && own.has(s.event)) || (s.kind === 'belief' && p.version(s.version)?.claim.lore?.thing === f.t.id)));
}

// ---------- the parts of an entry ----------

function finding(p: Pen, f: Facts, full: boolean): Line[] {
  const { t, left, first } = f, k = TRUTHS[t.kind]!;
  const what = p.line('voice', k.what[p.w.seed % 2]!);
  if (!first) return some(what, p.say('true', 'never', { span: years(p.now - left.year) }, { events: [left] }), p.say('voice', 'never.after', {}, {}, true));
  const who = first.who[0]!.person, wait = first.year - left.year, g = readingOf(t.kind, String(first.data['reading']));
  const vars: Vars = { ...p.who('f', who, first.year), y: String(first.year), wait: wait > 0 ? years(wait) : undefined, errand: errandOf(first), gloss: g.gloss };
  const cite = { events: [left, first] };
  // The same person cannot be named as having found it and nothing more: what they made of it is the point.
  if (!full) return some(p.say('true', 'brief.find', vars, cite), near(p, f, g.key));
  return some(
    what, p.say('true', wait < 1 ? 'find.soon' : wait < 12 ? 'find.short' : 'find.long', vars, cite),
    p.say('voice', `aside.${first.data['why']}` as 'aside.water', {}, {}, true),
    p.say('true', 'took', vars, { events: [first] }), near(p, f, g.key), p.say('true', `then.${first.data['then']}` as 'then.kept', vars, { events: [first] }),
  );
}
/** One reading beside the truth, once for each entry. */
const said = new WeakMap<Pen, Set<string>>();
function near(p: Pen, f: Facts, key: string): Line | null {
  const done = said.get(p) ?? new Set<string>();
  said.set(p, done);
  if (done.has(`${f.t.id}.${key}`)) return null;
  done.add(`${f.t.id}.${key}`);
  return p.line('voice', TRUTHS[f.t.kind]!.near[key]!);
}

/** What it truly was, by name, once for each entry. The title has said it already. */
function called(p: Pen, t: Thing): string | undefined {
  const done = said.get(p) ?? new Set<string>(), key = `${t.id}.name`;
  said.set(p, done);
  if (done.has(key)) return undefined;
  done.add(key);
  return trueName(t);
}

/** Who the paper said had found it, beside who did. */
function credit(p: Pen, f: Facts, v: Version): Line | null {
  // The story may have grown from a later find, or from somebody who only saw it on a visit.
  const root = p.event(v.roots[0]!), c = v.claim.who?.person, first = f.first!, visit = root.type === 'find' && root.data['why'] === 'visiting';
  const finder = first.who[0]!.person, base: Vars = { ...p.who('f', finder), r: mark(finder) }, versions = [v];
  if (c === undefined) return v.claim.who?.family !== undefined ? p.say('true', 'credit.family', base, { events: [first], versions }) : p.say('true', 'credit.nobody', base, { events: [first], versions });
  // Somebody who kept it, broke it or quarreled over it was in it after all.
  const who = p.person(c), out = !f.life.some((e) => e.who.some((x) => x.person === c)), vars: Vars = { ...base, ...p.who('c', c), nothing: out ? 'nothing' : undefined, anywhere: out ? 'anywhere' : undefined };
  if (c === first.who[0]!.person) return p.say('true', 'credit.right', vars, { events: [first], versions });
  const own = f.finds.find((e) => e.who[0]!.person === c);
  if (own) return p.say('true', 'credit.later', { ...vars, gap: own.year - first.year > 0 ? years(own.year - first.year) : undefined }, { events: [first, own], versions });
  if (visit && root.who[0]!.person === c) return p.say('true', 'credit.visit', { ...vars, cy: String(root.year) }, { events: [root, first], versions });
  const not = c, stole = f.life.find((e) => e.type === 'theft' && e.who[0]!.person === c);
  if (stole) return p.say('true', 'credit.thief', { ...vars, cy: String(stole.year) }, { events: [stole], versions });
  const end = f.life.find((e) => e.type === 'thing-end' && e.who[0]?.person === c);
  const how = end && { broke: 'credit.broke', lost: 'credit.lost', buried: 'credit.cast', sunk: 'credit.cast', burned: 'credit.cast' }[String(end.data['how'])];
  if (end && how) return p.say('true', how as 'credit.broke', { ...vars, cy: String(end.year) }, { events: [end], versions });
  if (who.born > first.year) return p.say('true', 'credit.unborn', { ...vars, gap: years(who.born - first.year) }, { events: [first], versions, not });
  if (who.died !== null && who.died < first.year) return p.say('true', 'credit.dead', { ...vars, gap: years(first.year - who.died) }, { events: [first], versions, not });
  if (root.type === 'find' && !visit && root.id !== first.id && root.who[0]!.person !== finder) return p.say('true', 'credit.again', { ...vars, r: mark(root.who[0]!.person), ry: String(root.year) }, { events: [root], versions, not });
  return p.say('true', 'credit.other', vars, { events: [first], versions, not });
}

function rows(p: Pen, f: Facts): Row[] {
  const out: Row[] = [], t = f.t, met = { credit: new Set<string>(), marvel: new Set<string>(), brought: false, mate: false };
  let quiet: 'small' | 'silence' | 'quiet' = 'silence';
  for (let n = f.issue + 1; n <= p.issues.length; n++) {
    const year = n * 100, issue = p.issues[n - 1]!;
    if (!issue) break;
    const story = f.printed.find((x) => x.issue === n), v = p.version(story?.version ?? null);
    if (!story) {
      const last = out.at(-1), now = inSmallPrint(issue, f, p) ? 'small' : 'silence';
      // Quiet centuries in a row are one line.
      if (last?.headline === null) { last.to = year; if (quiet !== now) quiet = 'quiet'; last.lines = some(p.say('paper', quiet)); continue; }
      quiet = now;
      out.push({ from: year, to: year, headline: null, lines: some(p.say('paper', quiet)) });
      continue;
    }
    const lines: (Line | null)[] = [], c = v?.claim, l = c?.lore;
    if (v && c && l) {
      const who = `${c.who?.person ?? c.who?.family ?? 'nobody'}`;
      if (!met.credit.has(who) && f.first) { met.credit.add(who); lines.push(credit(p, f, v)); }
      if (c.marvel && !met.marvel.has(c.marvel)) {
        met.marvel.add(c.marvel);
        const x = c.who?.person === undefined ? null : p.person(c.who.person), death = x && p.w.events.findLast((e) => e.type === 'death' && e.who[0]!.person === x.id);
        lines.push(c.marvel === 'keeps-young' && x && death ? p.say('true', 'young', { ...p.who('c', x.id), dy: String(death.year), dage: String(death.year - x.born) }, { events: [death], versions: [v] }) : p.marvel(c.marvel, MARVELS[c.marvel]![0]));
      }
      if (l.brought && !met.brought) {
        met.brought = true;
        const blow = blowName(l.brought.act), found = f.first!, bad = v.roots.concat(p.version(v.parents[1] ?? null)?.roots ?? []).map((id) => p.event(id)).find((e) => e.year === l.brought!.year && e.data['thing'] === undefined);
        const early = found.year - l.brought.year;
        const cite = { events: [found, ...(bad ? [bad] : [])], versions: [v] };
        lines.push(early > 0 && bad ? p.say('true', 'brought.before', { blow, gap: years(early), you: bad.year >= f.left.year ? 'you' : undefined }, cite) : p.say('voice', l.brought.good ? 'brought.good' : 'brought.after', { true: called(p, t), blow }, {}, true));
      }
      if (l.mate && !met.mate) {
        met.mate = true;
        const other = p.w.things[l.mate.thing]!, theirs = p.event(other.left);
        lines.push(p.say('true', 'mate', { other: trueName(other), gap: years(Math.abs(theirs.year - f.left.year)) }, { events: [f.left, theirs], versions: [v] }, true));
      }
      if (lines.filter(Boolean).length < 2) lines.push(near(p, f, l.reading));
    } else if (!story.lore) lines.push(p.say('voice', 'riddle', {}, {}, true));
    const got = lines.filter((x): x is Line => x !== null).slice(0, 2);
    out.push({ from: year, to: year, headline: story.headline, lines: got.length > 0 ? got : some(p.say('voice', 'still', { true: called(p, t) }, {}, true)) });
  }
  return out;
}

/** The changes of name that were undone again further on: from Miv to Mava and back to Miv. */
function undone(chain: readonly Version[]): Set<Id> {
  const who = (v: Version): string => JSON.stringify([v.claim.who, v.claim.to]), out = new Set<Id>();
  for (let i = 0; i < chain.length; i++) {
    let j = chain.length - 1;
    while (j > i && who(chain[j]!) !== who(chain[i]!)) j--;
    for (const v of chain.slice(i + 1, j + 1)) if (v.change?.op === 'swap-name') out.add(v.id);
    i = j;
  }
  return out;
}
/**
 * The retellings that made the difference between the first account and what was printed. With `last`, only the last of
 * the versions is there to be compared, so a change that was undone before it is nobody's business. Without `morals`,
 * who added a lesson is left out: for places where the lesson itself is not shown.
 */
export function changes(p: Pen, versions: readonly Version[], most: number, last = false, morals = true): Line[] {
  // A lesson that was later replaced by another one is not worth a line.
  const lessons = new Set(versions.map((v) => `${v.claim.moral?.kind}|${v.claim.moral?.act}`));
  const all = new Map<Id, Version>();
  const chains = versions.map((v) => chainOf(p, v)), idle = new Set(last ? chains.flatMap((c) => [...undone(c)]) : []);
  // The last person to change a number or a name is the one whose number or name was printed.
  const final = new Set(chains.flatMap((c) => ['exaggerate', 'swap-name'].flatMap((op) => c.findLast((x) => x.change?.op === op && !idle.has(x.id))?.id ?? [])));
  for (const x of chains.flat()) if (x.change && !idle.has(x.id) && (x.change.op !== 'moral' || morals && lessons.has(`${x.claim.moral?.kind}|${x.claim.moral?.act}`))) all.set(x.id, x);
  const worth = (v: Version): number => (final.has(v.id) ? 1 : 0) + ({ turnabout: 4, 'swap-name': 3.4, blame: 3.6, marvel: 3, merge: 2.4, exaggerate: 1.8, moral: 0.8, sequel: -9 })[v.change!.op] + (v.change!.why.some((y) => ['ancestor', 'grudge', 'same-name', 'family'].includes(y.kind)) ? 1 : 0);
  const chosen: Version[] = [], ops: Record<string, number> = {};
  const pool = [...all.values()];
  while (chosen.length < most && pool.length > 0) {
    const s = (v: Version): number => worth(v) - (ops[v.change!.op] ?? 0) * 1.6;
    pool.sort((a, b) => s(b) - s(a) || a.id - b.id);
    const v = pool.shift()!;
    if (s(v) < 0) break;
    ops[v.change!.op] = (ops[v.change!.op] ?? 0) + 1;
    chosen.push(v);
  }
  let count: number | null = null, who: string | null = null;
  return some(...chosen.sort((a, b) => a.year - b.year || a.id - b.id).map((v) => {
    const line = step(p, v), start = chainOf(p, v)[0]!.claim, first = start.count, old = p.version(v.parents[0] ?? null)?.claim, before = old?.count ?? null;
    if (v.change!.op === 'swap-name' && line && old && !v.claim.lore) {
      const is = (f: Claim['who']): string => JSON.stringify(f), a = p.figure(start.who);
      // Once the deed itself has become another one, its people cannot be compared any more.
      if (who === null && a && start.act === v.claim.act && is(old.who) !== is(start.who) && is(v.claim.who) !== is(start.who)) {
        const more = p.say('retold', 'step.swap.start', { a })!;
        line.text += ` ${more.text}`; line.people.push(...more.people.filter((x) => !line.people.includes(x)));
      }
      who = is(v.claim.who);
    }
    if (v.change!.op !== 'exaggerate' || !line) return line;
    // Where the steps in between are left out, say where the number started.
    const gap = first !== null && before !== null && before !== (count ?? first);
    if (gap && count === null) line.text += ` ${p.say('voice', 'step.count.start', { n: num(first!) })!.text}`;
    count = v.claim.count;
    return line;
  }));
}

// ---------- rules ----------

const WATER = ['cove', 'reef', 'spring', 'marsh'];
/** What everybody did, in the past tense, and what is still held, in the present. */
export function ruleWords(p: Pen, m: Moral): { rule: string; must: string } {
  const sea = m.place !== undefined && WATER.includes(p.w.places[m.place]!.kind), boat = m.place !== undefined && ['cove', 'reef'].includes(p.w.places[m.place]!.kind);
  const f = m.figure, fam = f?.family ?? (f?.person === undefined ? undefined : p.person(f.person).family);
  const holes: Vars = { place: p.place(m.place ?? null), food: m.food, act: m.act, name: m.name?.replace(/^(?!the )/, ''), harvest: sea ? 'first catch' : 'harvest', x: p.figure(f) ?? undefined, fam: fam === undefined ? undefined : p.family(fam) };
  const rule = (RULES[m.kind === 'shun-place' && boat ? 'shun-water' : m.kind] ?? RULES['remember']!).replace(/\{(\w+)\}/g, (_, h: string) => holes[h] ?? '');
  return { rule, must: p.marked(moralText(p.w, m), f?.person === undefined ? [] : [f.person]) };
}
/**
 * What a custom was about, and from when until when. Its explanation can change, and then "nobody may marry a Ziland"
 * becomes "nobody may marry a Rilell". Nothing may be said of all its years that was only so in some of them.
 */
export interface Phase { moral: Moral; from: number; to: number | null }
export function phases(p: Pen, c: Custom): Phase[] {
  const out: Phase[] = [];
  let from = c.begun;
  for (const x of c.was) { out.push({ moral: x.moral, from, to: x.until }); from = x.until; }
  const all: Phase[] = [];
  for (const x of [...out, { moral: c.moral, from, to: c.ended }]) {
    const last = all.at(-1);
    // A change that nobody would notice from what they had to do is none.
    if (last && ruleWords(p, last.moral).rule === ruleWords(p, x.moral).rule) last.to = x.to;
    else if (c.was.length === 0 || (x.to ?? p.now) > x.from) all.push(x);
  }
  return all;
}
export const spanOf = (p: Pen, x: Phase): number => Math.max(1, (x.to ?? p.now) - x.from);
/** In these years it was about another object. */
const foreign = (x: Phase, t: Thing): boolean => x.moral.thing !== undefined && x.moral.thing !== t.id;
/** What it was for the longest time. A faith is one thing from beginning to end. */
const mostly = (p: Pen, c: Custom, t: Thing): Phase => (c.kind === 'religion' ? { moral: c.moral, from: c.begun, to: c.ended } : phases(p, c).sort((a, b) => Number(foreign(a, t)) - Number(foreign(b, t)) || spanOf(p, b) - spanOf(p, a) || a.from - b.from)[0]!);
/** The event that began a phase. */
export const beganWith = (p: Pen, c: Custom, x: Phase): TrueEvent => (x.from === c.begun ? undefined : p.w.events.find((e) => e.type === 'custom-changed' && e.data['custom'] === c.id && e.year === x.from)) ?? p.event(c.event);
/** One custom in one sentence, with the true reason in it: what it was about for the longest time. */
function ruleLine(p: Pen, f: Facts, c: Custom): Line | null {
  const faith = c.kind === 'religion', x = mostly(p, c, f.t);
  const start = beganWith(p, c, x), span = years(spanOf(p, x)), t = called(p, f.t), now = x.to === null && p.w.over === null;
  const cite = { events: [start, f.left, ...(x.to === null || x.to === c.ended ? [] : p.w.events.filter((e) => e.type === 'custom-changed' && e.data['custom'] === c.id && e.year === x.to))], versions: [c.founding, c.story] };
  const vars: Vars = { y: String(x.from), y2: String(x.to ?? p.now), span, true: t, law: c.kind === 'holiday' ? undefined : 'rule' };
  if (faith) return p.say('true', now ? 'faith.now' : 'faith', vars, cite);
  const m = x.moral, words = ruleWords(p, m);
  if (now && m.kind === 'thing-feast' && m.name) return p.say('true', 'feast.now', { ...vars, name: m.name }, cite);
  // A duty can pass from the gnome to a thing that is nobody.
  const must = f.t.kind === 'gnome' ? words.must : words.must.replace(/\bgreet him\b/, 'greet it');
  return now ? p.say('true', 'rule.now', { ...vars, must }, cite) : p.say('true', 'rule', { ...vars, rule: words.rule }, cite);
}

// ---------- what nobody put together ----------

interface Dated { at: number; lines: Line[] }
/** When it happened, and within a year in what order. */
const when = (e: TrueEvent): number => e.year + e.id / 1e7;
function also(p: Pen, f: Facts, most: number): Dated[] {
  const { life, t } = f, opts: { s: number; at?: number; line: () => (Line | null)[] }[] = [];
  const nth = (e: TrueEvent, role: string): string | undefined => { const id = r(e, role); return id === null ? undefined : mark(id); };
  const customs = [...f.customs].sort((a, b) => (b.kind === 'religion' ? 60 : 0) - (a.kind === 'religion' ? 60 : 0) + ((b.ended ?? p.now) - b.begun) - ((a.ended ?? p.now) - a.begun));
  if (customs[0]) {
    // The same rule can be dropped and made again.
    const c = customs[0], key = (m: Moral): string => `${m.kind}|${m.act}|${m.name}`, same = customs.find((x) => x !== c && x.kind === c.kind && c.kind !== 'religion' && key(x.moral) === key(c.moral));
    const cite = same && { events: [same.event], versions: [same.founding] };
    const twin = !same || !cite ? null : same.ended !== null && same.ended <= c.begun ? () => p.say('true', 'rule.earlier', { y: String(same.begun), y2: String(same.ended) }, cite) : c.ended !== null && same.begun >= c.ended ? () => p.say('true', 'rule.later', { y: String(same.begun) }, cite) : null;
    opts.push({ s: 9, at: when(beganWith(p, c, mostly(p, c, t))), line: () => [ruleLine(p, f, c), twin && twin()] });
  }
  if (customs[1] && customs[1].moral.kind !== customs[0]!.moral.kind) opts.push({ s: 4.2, at: when(beganWith(p, customs[1], mostly(p, customs[1], t))), line: () => [ruleLine(p, f, customs[1]!)] });

  // Thefts, the ones that never came out first.
  const thefts = life.filter((e) => e.type === 'theft'), hidden = thefts.filter((e) => !e.data['caught'] && !p.out(e));
  const seen = (e: TrueEvent): TrueEvent | undefined => life.find((x) => x.type === 'find' && x.data['why'] === 'visiting' && x.causes.some((c) => c.kind === 'event' && c.event === e.id));
  const never = hidden.filter((e) => !seen(e)), twice = never.find((e) => never.some((x) => x.id > e.id && x.who[0]!.person === e.who[0]!.person));
  if (twice) {
    const again = never.find((x) => x.id > twice.id && x.who[0]!.person === twice.who[0]!.person)!;
    opts.push({ s: 8, line: () => [p.say('true', 'theft.twice', { ...p.who('p', twice.who[0]!.person), y: String(twice.year), y2: String(again.year), two: r(twice, 'victim') !== r(again, 'victim') ? 'two different people' : undefined }, { events: [twice, again] })] });
  } else for (const e of hidden.slice(0, 1)) {
    const thief = e.who[0]!.person, vars: Vars = { ...p.who('p', thief), v: nth(e, 'victim'), y: String(e.year) }, found = seen(e);
    const blamed = p.w.events.find((x) => x.type === 'false-accusation' && x.causes.some((c) => c.kind === 'event' && c.event === e.id));
    if (blamed) opts.push({ s: 6.5, line: () => [p.say('true', 'theft.blamed', { ...vars, x: nth(blamed, 'accused') }, { events: [e, blamed] })] });
    else if (found && found.year > e.year) opts.push({ s: 5, line: () => [p.say('true', 'theft.seen', { ...vars, gap: years(found.year - e.year), g: nth(found, 'finder'), k: r(found, 'keeper') === thief ? undefined : nth(found, 'keeper'), own: r(found, 'keeper') === thief ? vars['phis'] : undefined }, { events: [e, found] })] });
    else if (!found) opts.push({ s: 5.6, line: () => [p.say('true', p.now - e.year > 15 ? 'theft.hidden' : 'theft.recent', vars, { events: [e] })] });
  }
  if (f.blood) {
    const e = f.blood.event, cite = { events: f.blood.path }, vars: Vars = { y: String(e.year), true: called(p, t), fa: e.data['a'] === undefined ? undefined : String(e.data['a']), fb: e.data['b'] === undefined ? undefined : String(e.data['b']), p: nth(e, 'killer'), v: nth(e, 'victim') ?? nth(e, 'blamed') };
    if (e.type === 'murder' && !e.data['hidden']) opts.push({ s: 7.5, at: e.year, line: () => [p.say('true', 'blood.murder', vars, cite)] });
    else if (e.type === 'war' && Number(e.data['deaths']) > 0) opts.push({ s: 7.6, at: e.year, line: () => [p.say('true', 'blood.war', { ...vars, n: num(Number(e.data['deaths'])) }, cite)] });
    else if (e.type === 'feud') opts.push({ s: 6, at: e.year, line: () => [p.say('true', 'blood.feud', vars, cite)] });
    else if (e.type === 'scapegoat') opts.push({ s: 6.2, at: e.year, line: () => [p.say('true', 'blood.scapegoat', vars, cite)] });
  }
  const cast = life.filter((e) => e.type === 'thing-end' && ['buried', 'sunk', 'burned'].includes(String(e.data['how'])) && e.id !== t.last);
  for (const e of cast.slice(0, 1)) {
    const cause = e.causes.flatMap((c) => (c.kind === 'event' ? [p.event(c.event)] : [])).find((x) => ['plague', 'storm', 'famine', 'boat-lost'].includes(x.type));
    if (!cause) continue;
    // The sea brings things back, and spades find them.
    const up = life.find((x) => x.type === 'find' && x.data['why'] !== 'visiting' && x.id > e.id);
    opts.push({ s: 4.8, line: () => [p.say('true', 'cast', { ...p.who('p', e.who[0]!.person), y: String(e.year), n: num(Number(cause.data['deaths'])), died: diedOf(cause), threw: threw(e), true: called(p, t) }, { events: [e, cause] }), up ? p.say('true', 'back', { g: nth(up, 'finder'), gy: String(up.year) }, { events: [up] }) : null] });
  }
  const grave = life.find((e) => e.type === 'thing-end' && e.data['how'] === 'grave');
  if (grave) {
    const up = life.find((e) => e.type === 'find' && e.id > grave.id);
    opts.push({ s: 4.4, line: () => [p.say('true', up && up.year > grave.year ? 'grave.up' : 'grave', { ...p.who('p', grave.who[0]!.person), y: String(grave.year), gap: up ? years(up.year - grave.year) : undefined }, { events: up ? [grave, up] : [grave] })] });
  }
  const quarrels = life.filter((e) => e.type === 'thing-quarrel'), won = quarrels.filter((e) => e.data['won']).length;
  if (quarrels.length > 2) opts.push({ s: 3.6 + quarrels.length * 0.15, line: () => [p.say('true', 'quarrel', { times: times(quarrels.length), won: won === 0 ? 'Nobody got it that way' : `It changed houses ${won === 1 ? 'once' : times(won)} that way` }, { events: quarrels })] });
  const fresh = f.finds.filter((e) => !e.data['known']).length;
  if (f.finds.length > 3 && fresh > 1) opts.push({ s: 3.4 + f.finds.length * 0.12, line: () => [p.say('true', fresh === f.finds.length ? 'again.all' : 'again', { n: num(f.finds.length), k: num(fresh), different: new Set(f.finds.map((e) => e.who[0]!.person)).size === f.finds.length ? 'different' : undefined }, { events: f.finds })] });
  const woke = life.filter((e) => e.type === 'thing-woke');
  if (woke.length > 2) opts.push({ s: 3 + woke.length * 0.08, line: () => [p.say('true', 'woke', { woke: TRUTHS[t.kind]!.woke, n: num(woke.length) }, { events: woke })] });
  const price = life.find((e) => e.type === 'blackmail');
  if (price) opts.push({ s: 5.2, line: () => [p.say('true', 'squeezed', { p: nth(price, 'blackmailer'), q: nth(price, 'squeezed'), y: String(price.year) }, { events: [price] })] });
  const debt = life.find((e) => e.type === 'seizure');
  if (debt) opts.push({ s: 2.6, line: () => [p.say('true', 'seized', { p: nth(debt, 'lender'), q: nth(debt, 'debtor'), y: String(debt.year), gap: Number(debt.data['years']) > 0 ? years(Number(debt.data['years'])) : undefined }, { events: [debt] })] });
  // The best of it, in the order in which it happened.
  const at = (l: Line): number => Math.min(...l.events.map((id) => p.event(id)).filter((e) => e.type !== 'input').map(when));
  return opts.sort((a, b) => b.s - a.s).slice(0, most).map((o) => ({ o, lines: some(...o.line()) })).filter((x) => x.lines.length > 0).map(({ o, lines }) => ({ at: o.at ?? at(lines[0]!), lines })).sort((a, b) => a.at - b.at);
}
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const threw = (e: TrueEvent): string => ({ buried: 'buried it', sunk: 'threw it into the sea', burned: 'burned it' })[String(e.data['how'])]!;
const diedOf = (e: TrueEvent): string => (e.type === 'plague' ? `died of ${String(e.data['name'])}` : { storm: 'died in a storm', famine: 'starved', 'boat-lost': 'drowned' }[e.type as string]!);

/** Where it is at the end, or how it ended. */
function ending(p: Pen, f: Facts): Line[] {
  const t = f.t, w = p.w;
  const dry = t.place !== null && ['lying', 'common'].includes(t.state) && !WATER.includes(p.w.places[t.place]!.kind), stays = p.line('voice', dry ? TRUTHS[t.kind]!.stays : TRUTHS[t.kind]!.away ?? TRUTHS[t.kind]!.stays);
  if (!f.first) return some(stays, w.over === null ? null : p.say('voice', 'gone.after', {}, {}, true));
  const last = p.event(t.last ?? t.found!), who = last.who[0]?.person, spot = p.place(t.place);
  const vars: Vars = { ...(who === undefined ? {} : p.who('p', who)), y: String(last.year), span: years(last.year - f.left.year), spot, the: trueName(t).replace(/^an? /, 'the ') }, cite = { events: [f.left, last] };
  if (t.state === 'gone') {
    return some(p.say('true', `end.${last.data['how']}` as 'end.broke', vars, cite));
  }
  const dead = w.over === null ? null : p.say('voice', 'gone.after', {}, {}, true);
  if (w.over === null && t.state === 'held') { const h = w.households[t.holder!]; 
    // Whoever got it not long ago knows very well that it was not always there.
    const moved = Math.max(...f.life.filter((e) => ['find', 'theft', 'seizure', 'blackmail'].includes(e.type) || (e.type === 'thing-quarrel' && e.data['won'])).map((e) => e.year));
    return some(h ? p.say('true', 'end.held', { ...p.who('k', h.head, p.now), always: p.now - moved >= 25 ? 'always' : undefined }, cite) : null, stays);
  }
  if (w.over === null && t.state === 'common') return some(p.say('true', t.place === null ? 'end.elder' : 'end.stands', vars, cite), stays);
  if (t.state === 'buried') return some(p.say('true', 'end.buried', vars, cite), stays, dead);
  if (t.state === 'sunk') return some(p.say('true', 'end.sunk', vars, cite), stays, dead);
  if (t.state === 'lying') return some(p.say('true', last.data['how'] === 'lost' ? 'end.lost' : 'end.lying', vars, cite), stays, dead);
  return some(stays, dead);
}

/** What else came of it and how it ended, in the order in which it happened. */
function rest(p: Pen, f: Facts, most: number): Line[] {
  const told = also(p, f, most), end = ending(p, f), last = f.t.state === 'gone' ? p.event(f.t.last!) : null;
  if (!last) return [...told.flatMap((x) => x.lines), ...end];
  const before = told.filter((x) => x.at <= when(last)), after = told.filter((x) => x.at > when(last));
  // A rule that was told above and went on without it.
  const c = p.w.over !== null ? undefined : f.customs.find((x) => x.begun <= last.year && (x.ended ?? p.now) > last.year + 1 && before.some((b) => b.lines.some((l) => l.events.includes(x.event))));
  const outlived = c && p.say('true', 'end.outlived', { over: years((c.ended ?? p.now) - last.year), custom: c.kind === 'religion' ? 'faith' : c.kind === 'holiday' ? 'feast' : 'rule' }, { events: [last, c.event], versions: [c.founding] });
  // The next thing has to be the next thing: nothing else on this page may lie between the two, and no rule may have gone on all the while.
  const next = Math.floor(after[0]?.at ?? 0), more = [...f.printed.map((x) => x.issue * 100), ...f.printed.flatMap((x) => { const v = p.version(x.version); return v ? chainOf(p, v).map((y) => y.year) : []; }), ...f.customs.map((x) => x.begun)];
  const quiet = next > last.year && !more.some((y) => y > last.year && y < next) && !f.customs.some((x) => x.begun <= last.year && (x.ended ?? p.now) > last.year);
  const gap = quiet && !outlived ? p.say('true', 'end.after', { over: years(next - last.year) }, { events: [last, ...after[0]!.lines[0]!.events] }) : null;
  return some(...before.flatMap((x) => x.lines), ...end, outlived ?? null, gap, ...after.flatMap((x) => x.lines));
}

/** What the village called it, from the first name in print to the last. */
function names(p: Pen, f: Facts): string {
  const all = [...new Set(f.printed.flatMap((x) => (x.lore ? [x.lore.name] : [])))].map((n) => `the ${n}`);
  if (all.length === 0) {
    if (!f.first) return 'Never found';
    const called = objectKind(f.t.kind)!.readings.map((x) => x.name), has = (lines: readonly string[]): boolean => lines.some((l) => called.some((n) => l.includes(n)));
    // Its own story may only have asked what it was.
    if (p.issues.some((x) => x?.stories.some((y) => has([y.headline, ...y.paragraphs])))) return 'Named only in passing';
    if (p.issues.some((x) => x?.items.some((y) => has(y.lines)))) return f.printed.length > 0 ? 'Named only in the small print' : 'Only in the small print';
    return f.printed.length === 0 && p.issues.some((x) => inSmallPrint(x, f, p)) ? 'Only in the small print' : 'Never named in the paper';
  }
  return 'In print: '.concat(all.length === 1 ? all[0]! : all.length === 2 ? `${all[0]}, later ${all[1]}` : `${all[0]}, then ${all.slice(1, -1).join(', then ')}, and in the end ${all.at(-1)}`);
}

export function thingEntry(p: Pen, f: Facts, full: boolean): Entry {
  const k = TRUTHS[f.t.kind]!, blocks: Block[] = [];
  blocks.push(...text(...finding(p, f, full)));
  if (f.first && full) {
    if (f.printed.length > 0) blocks.push({ type: 'rows', rows: rows(p, f).map(({ from, to, headline, lines }) => ({ from, to, headline, lines })) });
    const versions = f.printed.flatMap((x) => { const v = p.version(x.version); return v ? [v] : []; }), steps = changes(p, versions, 2);
    if (steps.length > 0) blocks.push({ type: 'steps', lines: steps });
    blocks.push(...text(...rest(p, f, 2)));
  } else if (f.first) {
    (blocks[0] as { lines: Line[] }).lines.push(...rest(p, f, 1));
  } else (blocks[0] as { lines: Line[] }).lines.push(...ending(p, f));
  return { id: `thing-${f.t.id}`, mark: String(f.issue), kicker: `Left at ${p.place(f.left.place)}, year ${f.left.year}. ${names(p, f)}`, title: p.line('true', k.head, { events: [f.left] }), blocks, brief: !full || !f.first };
}

/** Where it was left, and where it is now if that is somewhere else. */
export function thingMarks(f: Facts): MapMark[] {
  const label = String(f.issue), entry = `thing-${f.t.id}`, name = theThing(f.t), out: MapMark[] = [];
  if (f.left.place !== null) out.push({ place: f.left.place, label, entry, says: `You left ${trueName(f.t)} here` });
  if (f.first && f.t.place !== null && f.t.state !== 'gone' && f.t.place !== f.left.place) out.push({ place: f.t.place, label, hollow: true, entry, says: `${cap(name)} is here now` });
  return out;
}
export { customName };
