/** What you left: what each thing truly was, who truly found it, what the papers called it, and where it is now. */
import { objectKind, readingOf } from '../engine/objects.ts';
import type { Custom, Id, Moral, Thing, TrueEvent, Version } from '../engine/types.ts';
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

export function factsOf(p: Pen, t: Thing): Facts {
  const life = p.life(t.id).filter((e) => e.type !== 'input'), left = p.event(t.left);
  const finds = life.filter((e) => e.type === 'find' && e.data['why'] !== 'visiting');
  const printed = p.archive.printed.filter((x) => x.thing === t.id);
  const customs = p.w.customs.filter((c) => c.moral.thing === t.id || p.version(c.founding)?.claim.lore?.thing === t.id || p.version(c.founding)?.claim.because?.thing === t.id).filter((c) => p.version(c.founding) && p.version(c.story));
  const blood = bloodOf(p, life), hidden = life.filter((e) => e.type === 'theft' && !e.data['caught']);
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

/** Who the paper said had found it, beside who did. */
function credit(p: Pen, f: Facts, v: Version): Line | null {
  const root = p.event(v.roots[0]!), finder = root.who[0]!.person, c = v.claim.who?.person, first = f.first!;
  const base: Vars = { ...p.who('f', first.who[0]!.person), r: mark(finder) }, versions = [v];
  if (c === undefined) return v.claim.who?.family !== undefined ? p.say('true', 'credit.family', base, { events: [root], versions }) : p.say('true', 'credit.nobody', base, { events: [root], versions });
  const who = p.person(c), vars: Vars = { ...base, ...p.who('c', c) };
  if (c === first.who[0]!.person) return p.say('true', 'credit.right', vars, { events: [first], versions });
  const own = f.finds.find((e) => e.who[0]!.person === c);
  if (own) return p.say('true', 'credit.later', { ...vars, gap: own.year - first.year > 0 ? years(own.year - first.year) : undefined }, { events: [first, own], versions });
  const not = c, stole = f.life.find((e) => e.type === 'theft' && e.who[0]!.person === c);
  if (stole) return p.say('true', 'credit.thief', { ...vars, cy: String(stole.year) }, { events: [stole], versions });
  const end = f.life.find((e) => e.type === 'thing-end' && e.who[0]?.person === c);
  const how = end && { broke: 'credit.broke', lost: 'credit.lost', buried: 'credit.cast', sunk: 'credit.cast', burned: 'credit.cast' }[String(end.data['how'])];
  if (end && how) return p.say('true', how as 'credit.broke', { ...vars, cy: String(end.year) }, { events: [end], versions });
  if (who.born > root.year) return p.say('true', 'credit.unborn', { ...vars, gap: years(who.born - root.year) }, { events: [root], versions, not });
  if (who.died !== null && who.died < root.year) return p.say('true', 'credit.dead', { ...vars, gap: years(root.year - who.died) }, { events: [root], versions, not });
  return p.say('true', 'credit.other', vars, { events: [root], versions, not });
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
        lines.push(c.marvel === 'keeps-young' && x && death ? p.say('true', 'young', { ...p.who('c', x.id), dy: String(death.year), dage: String(death.year - x.born) }, { events: [death], versions: [v] }) : p.line('voice', MARVELS[c.marvel]![0]));
      }
      if (l.brought && !met.brought) {
        met.brought = true;
        const blow = blowName(l.brought.act), found = f.first!, bad = v.roots.concat(p.version(v.parents[1] ?? null)?.roots ?? []).map((id) => p.event(id)).find((e) => e.year === l.brought!.year && e.data['thing'] === undefined);
        const early = found.year - l.brought.year;
        const cite = { events: [found, ...(bad ? [bad] : [])], versions: [v] };
        lines.push(early > 0 && bad ? p.say('true', 'brought.before', { blow, gap: years(early) }, cite) : p.say('voice', l.brought.good ? 'brought.good' : 'brought.after', { true: trueName(t), blow }, {}, true));
      }
      if (l.mate && !met.mate) {
        met.mate = true;
        const other = p.w.things[l.mate.thing]!, theirs = p.event(other.left);
        lines.push(p.say('true', 'mate', { other: trueName(other), gap: years(Math.abs(theirs.year - f.left.year)) }, { events: [f.left, theirs], versions: [v] }, true));
      }
      if (lines.filter(Boolean).length < 2) lines.push(near(p, f, l.reading));
    } else if (!story.lore) lines.push(p.say('voice', 'riddle', {}, {}, true));
    const got = lines.filter((x): x is Line => x !== null).slice(0, 2);
    out.push({ from: year, to: year, headline: story.headline, lines: got.length > 0 ? got : some(p.say('voice', 'still', { true: trueName(t) }, {}, true)) });
  }
  return out;
}

/** The retellings that made the difference between the first account and what was printed. */
export function changes(p: Pen, versions: readonly Version[], most: number): Line[] {
  // A lesson that was later replaced by another one is not worth a line.
  const lessons = new Set(versions.map((v) => `${v.claim.moral?.kind}|${v.claim.moral?.act}`));
  const all = new Map<Id, Version>();
  for (const v of versions) for (const x of chainOf(p, v)) if (x.change && (x.change.op !== 'moral' || lessons.has(`${x.claim.moral?.kind}|${x.claim.moral?.act}`))) all.set(x.id, x);
  const worth = (v: Version): number => ({ turnabout: 4, 'swap-name': 3.4, blame: 3.6, marvel: 3, merge: 2.4, exaggerate: 1.8, moral: 0.8, sequel: -9 })[v.change!.op] + (v.change!.why.some((y) => ['ancestor', 'grudge', 'same-name', 'family'].includes(y.kind)) ? 1 : 0);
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
  return some(...chosen.sort((a, b) => a.year - b.year || a.id - b.id).map((v) => step(p, v)));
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
/** One custom in one sentence, with the true reason in it. */
function ruleLine(p: Pen, f: Facts, c: Custom): Line | null {
  const start = p.event(c.event), span = years(Math.max(1, (c.ended ?? p.now) - c.begun)), t = trueName(f.t), now = c.ended === null && p.w.over === null;
  const cite = { events: [start, f.left], versions: [c.founding, c.story] }, vars: Vars = { y: String(c.begun), y2: c.ended === null ? String(p.now) : String(c.ended), span, true: t };
  if (c.kind === 'religion') return p.say('true', now ? 'faith.now' : 'faith', vars, cite);
  const m = c.moral, words = ruleWords(p, m);
  if (now && m.kind === 'thing-feast' && m.name) return p.say('true', 'feast.now', { ...vars, name: m.name }, cite);
  // A duty can pass from the gnome to a thing that is nobody.
  const must = f.t.kind === 'gnome' ? words.must : words.must.replace(/\bgreet him\b/, 'greet it');
  return now ? p.say('true', 'rule.now', { ...vars, must }, cite) : p.say('true', 'rule', { ...vars, rule: words.rule }, cite);
}

// ---------- what nobody put together ----------

function also(p: Pen, f: Facts, most: number): Line[] {
  const { life, t } = f, opts: { s: number; line: () => (Line | null)[] }[] = [], name = trueName(t);
  const nth = (e: TrueEvent, role: string): string | undefined => { const id = r(e, role); return id === null ? undefined : mark(id); };
  const customs = [...f.customs].sort((a, b) => (b.kind === 'religion' ? 60 : 0) - (a.kind === 'religion' ? 60 : 0) + ((b.ended ?? p.now) - b.begun) - ((a.ended ?? p.now) - a.begun));
  if (customs[0]) opts.push({ s: 9, line: () => [ruleLine(p, f, customs[0]!)] });
  if (customs[1] && customs[1].moral.kind !== customs[0]!.moral.kind) opts.push({ s: 4.2, line: () => [ruleLine(p, f, customs[1]!)] });

  // Thefts, the ones that never came out first.
  const thefts = life.filter((e) => e.type === 'theft'), hidden = thefts.filter((e) => !e.data['caught']);
  const seen = (e: TrueEvent): TrueEvent | undefined => life.find((x) => x.type === 'find' && x.data['why'] === 'visiting' && x.causes.some((c) => c.kind === 'event' && c.event === e.id));
  const twice = hidden.find((e) => hidden.some((x) => x.id > e.id && x.who[0]!.person === e.who[0]!.person));
  if (twice) {
    const again = hidden.find((x) => x.id > twice.id && x.who[0]!.person === twice.who[0]!.person)!;
    opts.push({ s: 8, line: () => [p.say('true', 'theft.twice', { ...p.who('p', twice.who[0]!.person), y: String(twice.year), y2: String(again.year), two: r(twice, 'victim') !== r(again, 'victim') ? 'two different people' : undefined }, { events: [twice, again] })] });
  } else for (const e of hidden.slice(0, 1)) {
    const thief = e.who[0]!.person, vars: Vars = { ...p.who('p', thief), v: nth(e, 'victim'), y: String(e.year) }, found = seen(e);
    const blamed = p.w.events.find((x) => x.type === 'false-accusation' && x.causes.some((c) => c.kind === 'event' && c.event === e.id));
    if (blamed) opts.push({ s: 6.5, line: () => [p.say('true', 'theft.blamed', { ...vars, x: nth(blamed, 'accused') }, { events: [e, blamed] })] });
    else if (found && found.year > e.year) opts.push({ s: 5, line: () => [p.say('true', 'theft.seen', { ...vars, gap: years(found.year - e.year), g: nth(found, 'finder'), k: nth(found, 'keeper'), own: r(found, 'keeper') === thief ? vars['phis'] : undefined }, { events: [e, found] })] });
    else if (!found) opts.push({ s: 5.6, line: () => [p.say('true', 'theft.hidden', vars, { events: [e] })] });
  }
  if (f.blood) {
    const e = f.blood.event, cite = { events: f.blood.path }, vars: Vars = { y: String(e.year), true: name, fa: e.data['a'] === undefined ? undefined : String(e.data['a']), fb: e.data['b'] === undefined ? undefined : String(e.data['b']), p: nth(e, 'killer'), v: nth(e, 'victim') ?? nth(e, 'blamed') };
    if (e.type === 'murder' && !e.data['hidden']) opts.push({ s: 7.5, line: () => [p.say('true', 'blood.murder', vars, cite)] });
    else if (e.type === 'war' && Number(e.data['deaths']) > 0) opts.push({ s: 7.6, line: () => [p.say('true', 'blood.war', { ...vars, n: num(Number(e.data['deaths'])) }, cite)] });
    else if (e.type === 'feud') opts.push({ s: 6, line: () => [p.say('true', 'blood.feud', vars, cite)] });
    else if (e.type === 'scapegoat') opts.push({ s: 6.2, line: () => [p.say('true', 'blood.scapegoat', vars, cite)] });
  }
  const cast = life.filter((e) => e.type === 'thing-end' && ['buried', 'sunk', 'burned'].includes(String(e.data['how'])) && e.id !== t.last);
  for (const e of cast.slice(0, 1)) {
    const cause = e.causes.flatMap((c) => (c.kind === 'event' ? [p.event(c.event)] : [])).find((x) => ['plague', 'storm', 'famine', 'boat-lost'].includes(x.type));
    if (!cause) continue;
    opts.push({ s: 4.8, line: () => [p.say('true', 'cast', { ...p.who('p', e.who[0]!.person), y: String(e.year), n: num(Number(cause.data['deaths'])), died: diedOf(cause), threw: threw(e), true: name }, { events: [e, cause] })] });
  }
  const grave = life.find((e) => e.type === 'thing-end' && e.data['how'] === 'grave');
  if (grave) {
    const up = life.find((e) => e.type === 'find' && e.id > grave.id);
    opts.push({ s: 4.4, line: () => [p.say('true', up && up.year > grave.year ? 'grave.up' : 'grave', { ...p.who('p', grave.who[0]!.person), y: String(grave.year), gap: up ? years(up.year - grave.year) : undefined }, { events: up ? [grave, up] : [grave] })] });
  }
  const quarrels = life.filter((e) => e.type === 'thing-quarrel'), won = quarrels.filter((e) => e.data['won']).length;
  if (quarrels.length > 2) opts.push({ s: 3.6 + quarrels.length * 0.15, line: () => [p.say('true', 'quarrel', { times: times(quarrels.length), won: won === 0 ? 'Nobody got it that way' : `It changed houses ${won === 1 ? 'once' : times(won)} that way` }, { events: quarrels })] });
  const fresh = f.finds.filter((e) => !e.data['known']).length;
  if (f.finds.length > 3 && fresh > 1) opts.push({ s: 3.4 + f.finds.length * 0.12, line: () => [p.say('true', fresh === f.finds.length ? 'again.all' : 'again', { n: num(f.finds.length), k: num(fresh) }, { events: f.finds })] });
  const woke = life.filter((e) => e.type === 'thing-woke');
  if (woke.length > 2) opts.push({ s: 3 + woke.length * 0.08, line: () => [p.say('true', 'woke', { woke: TRUTHS[t.kind]!.woke, n: num(woke.length) }, { events: woke })] });
  const price = life.find((e) => e.type === 'blackmail');
  if (price) opts.push({ s: 5.2, line: () => [p.say('true', 'squeezed', { p: nth(price, 'blackmailer'), q: nth(price, 'squeezed'), y: String(price.year) }, { events: [price] })] });
  const debt = life.find((e) => e.type === 'seizure');
  if (debt) opts.push({ s: 2.6, line: () => [p.say('true', 'seized', { p: nth(debt, 'lender'), q: nth(debt, 'debtor'), y: String(debt.year), gap: Number(debt.data['years']) > 0 ? years(Number(debt.data['years'])) : undefined }, { events: [debt] })] });
  // The best of it, in the order in which it happened.
  const at = (l: Line): number => Math.min(...l.events.map((id) => p.event(id)).filter((e) => e.type !== 'input').map((e) => e.year));
  return some(...opts.sort((a, b) => b.s - a.s).slice(0, most).flatMap((o) => o.line())).sort((a, b) => at(a) - at(b));
}
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const threw = (e: TrueEvent): string => ({ buried: 'buried it', sunk: 'threw it into the sea', burned: 'burned it' })[String(e.data['how'])]!;
const diedOf = (e: TrueEvent): string => (e.type === 'plague' ? `died of ${String(e.data['name'])}` : { storm: 'died in a storm', famine: 'starved', 'boat-lost': 'drowned' }[e.type as string]!);

/** Where it is at the end, or how it ended. */
function ending(p: Pen, f: Facts, told: boolean): Line[] {
  const t = f.t, w = p.w;
  if (!f.first) return some(p.line('voice', TRUTHS[t.kind]!.stays), w.over === null ? null : p.say('voice', 'gone.after', {}, {}, true));
  const last = p.event(t.last ?? t.found!), who = last.who[0]?.person, spot = p.place(t.place);
  const vars: Vars = { ...(who === undefined ? {} : p.who('p', who)), y: String(last.year), span: years(last.year - f.left.year), spot }, cite = { events: [f.left, last] };
  const stays = p.line('voice', TRUTHS[t.kind]!.stays);
  if (t.state === 'gone') {
    // A rule that was printed above and went on without it.
    const c = f.customs.filter((x) => x.kind !== 'religion' && (x.ended ?? p.now) > last.year + 1).sort((a, b) => (b.ended ?? p.now) - (b.begun) - ((a.ended ?? p.now) - a.begun))[0], start = c && p.event(c.event);
    const after = !c || !start || !told || p.w.over !== null ? null : c.begun < last.year ? p.say('true', 'end.outlived', { over: years((c.ended ?? p.now) - last.year) }, { events: [last, start], versions: [c.founding] })
      : c.begun > last.year ? p.say('true', 'end.before-rule', { over: years(c.begun - last.year) }, { events: [last, start], versions: [c.founding] }) : null;
    return some(p.say('true', `end.${last.data['how']}` as 'end.broke', vars, cite), after);
  }
  const dead = w.over === null ? null : p.say('voice', 'gone.after', {}, {}, true);
  if (w.over === null && t.state === 'held') { const h = w.households[t.holder!]; return some(h ? p.say('true', 'end.held', p.who('k', h.head, p.now), cite) : null, stays); }
  if (w.over === null && t.state === 'common') return some(p.say('true', t.place === null ? 'end.elder' : 'end.stands', vars, cite), stays);
  if (t.state === 'buried') return some(p.say('true', 'end.buried', vars, cite), stays, dead);
  if (t.state === 'sunk') return some(p.say('true', 'end.sunk', vars, cite), stays, dead);
  if (t.state === 'lying') return some(p.say('true', last.data['how'] === 'lost' ? 'end.lost' : 'end.lying', vars, cite), stays, dead);
  return some(stays, dead);
}

/** What the village called it, from the first name in print to the last. */
function names(f: Facts): string {
  const all = [...new Set(f.printed.flatMap((x) => (x.lore ? [x.lore.name] : [])))].map((n) => `the ${n}`);
  if (all.length === 0) return f.first ? 'Never named in the paper' : 'Never found';
  return 'In print: '.concat(all.length === 1 ? all[0]! : all.length === 2 ? `${all[0]}, later ${all[1]}` : `${all[0]}, then ${all.slice(1, -1).join(', then ')}, and in the end ${all.at(-1)}`);
}

export function thingEntry(p: Pen, f: Facts, full: boolean): Entry {
  const k = TRUTHS[f.t.kind]!, blocks: Block[] = [];
  blocks.push(...text(...finding(p, f, full)));
  if (f.first && full) {
    if (f.printed.length > 0) blocks.push({ type: 'rows', rows: rows(p, f).map(({ from, to, headline, lines }) => ({ from, to, headline, lines })) });
    const versions = f.printed.flatMap((x) => { const v = p.version(x.version); return v ? [v] : []; }), steps = changes(p, versions, 2);
    if (steps.length > 0) blocks.push({ type: 'steps', lines: steps });
    blocks.push(...text(...also(p, f, 2), ...ending(p, f, f.customs.length > 0)));
  } else if (f.first) {
    (blocks[0] as { lines: Line[] }).lines.push(...also(p, f, 1), ...ending(p, f, f.customs.length > 0));
  } else (blocks[0] as { lines: Line[] }).lines.push(...ending(p, f, false));
  return { id: `thing-${f.t.id}`, mark: String(f.issue), kicker: `Left at ${p.place(f.left.place)}, year ${f.left.year}. ${names(f)}`, title: p.line('true', k.head, { events: [f.left] }), blocks, brief: !full || !f.first };
}

/** Where it was left, and where it is now if that is somewhere else. */
export function thingMarks(f: Facts): MapMark[] {
  const label = String(f.issue), entry = `thing-${f.t.id}`, name = theThing(f.t), out: MapMark[] = [];
  if (f.left.place !== null) out.push({ place: f.left.place, label, entry, says: `You left ${trueName(f.t)} here` });
  if (f.first && f.t.place !== null && f.t.state !== 'gone' && f.t.place !== f.left.place) out.push({ place: f.t.place, label, hollow: true, entry, says: `${cap(name)} is here now` });
  return out;
}
export { customName };
