/** The great stories: what happened, what was told, and the few people in between. Also how it all began, and the rules. */
import { DISASTER, moralKey } from '../engine/memory/claims.ts';
import { customKind, customName, tell } from '../report/tell.ts';
import { capital, describe } from '../report/words.ts';
import type { Custom, Id, TrueEvent, Version } from '../engine/types.ts';
import type { Printed } from '../news/types.ts';
import { num } from '../news/vars.ts';
import { mark, type Vars } from '../news/write.ts';
import { MARVELS } from './bank/legends.ts';
import { about, chainOf, type Fault, faults, inClaim, strangers, trueCount, trueWho, turnedTitle } from './retold.ts';
import { beganWith, changes, type Phase, phases, ruleWords, spanOf } from './things.ts';
import type { Block, Entry, Line, MapMark, Row, Section } from './types.ts';
import { type Pen, r, some, text, times, years } from './pen.ts';

/** One plain sentence of what happened. */
export function truth(p: Pen, e: TrueEvent): Line | null {
  // Whose child it was is the half of it that people did talk about.
  if (e.type === 'secret-out' && e.data['secret'] === 'child' && r(e, 'father') !== null) return p.line('true', `It came out that ${mark(r(e, 'other')!)}, the child of ${mark(r(e, 'keeper')!)}, was really the child of ${mark(r(e, 'father')!)}.`, { events: [e] });
  const s = p.try(() => describe(p.w, e));
  return s === null ? null : p.line('true', p.marked(spell(s), e.who.map((x) => x.person), e), { events: [e] });
}
/** Numbers in words, but not years, ages or the names of places. */
const spell = (s: string): string => s.replace(/(year |of |aged )?\b(\d{1,3})\b(?= (?:people|nights|deaths|years|others))/g, (all: string, before: string | undefined, n: string) => (before ? all : num(Number(n))));
export const told = (p: Pen, v: Version, moral = true): Line | null => {
  const s = p.try(() => tell(p.w, moral ? v.claim : { ...v.claim, moral: null }));
  return s === null ? null : p.line('told', p.marked(spell(s), inClaim(v.claim)), { versions: [v] });
};

/** Customs that rest on a belief of this story. */
const customsOf = (p: Pen, v: Version): Custom[] => p.w.customs.filter((c) => c.thread === v.thread && p.version(c.founding) && p.version(c.story));

export interface Legend { v: Version; printed: Printed[]; faults: Fault[]; customs: Custom[]; root: TrueEvent; score: number }
/** Every story the paper printed that was not about an object, in the form it was printed last, the strangest first. */
export function legends(p: Pen): Legend[] {
  const threads = new Map<Id, Printed[]>();
  for (const x of p.archive.printed) {
    const v = p.version(x.version);
    if (v && !v.claim.lore) threads.set(v.thread, [...(threads.get(v.thread) ?? []), x]);
  }
  const out: Legend[] = [];
  for (const printed of threads.values()) {
    const vs = printed.map((x) => p.version(x.version)!), v = vs.reduce((a, b) => (faults(p, b).length >= faults(p, a).length ? b : a)), root = p.event(v.roots[0]!), f = faults(p, v);
    if (root.type === 'founding' || f.length === 0) continue;
    const customs = customsOf(p, v), chain = chainOf(p, v), wronged = strangers(p, v);
    const why = chain.flatMap((x) => x.change?.why ?? []);
    const score = (f.includes('turned') ? 5 : 0) + (f.includes('marvel') ? 3 : 0) + (f.includes('swap') || f.includes('reversed') ? 2.5 : 0) + (f.includes('blame') || f.includes('crime') ? 2.5 : 0) + (f.includes('ended') ? 2 : 0) + (f.includes('omen') ? 1.5 : 0) + (f.includes('count') ? 0.8 : 0)
      + wronged.filter((x) => x.bad).length * 2 + Math.min(4, customs.length * 1.6) + Math.min(2, new Set(printed.map((x) => x.issue)).size * 0.7) + Math.min(1.5, chain.length * 0.25) + (why.some((y) => y.kind === 'grudge' || y.kind === 'ancestor') ? 1 : 0) + Math.min(6, root.weight) * 0.15
      + (printed.some((x) => x.lead) ? 0.6 : 0) - (['plague', 'famine', 'storm', 'harvest-failure'].includes(root.type) && !f.includes('blame') && !f.includes('crime') && !f.includes('ended') ? 1.2 : 0);
    out.push({ v, printed, faults: f, customs, root, score });
  }
  return out.sort((a, b) => b.score - a.score || a.v.id - b.v.id);
}

/** "There was no bird." The most telling thing that is wrong with it. */
export function correction(p: Pen, l: Pick<Legend, 'v' | 'faults' | 'root'>): Line {
  const { v, root } = l, first = trueWho(p, v), cite = { events: [root], versions: [v] };
  const order: Fault[] = ['turned', 'marvel', 'reversed', 'swap', 'nameless', 'blame', 'crime', 'ended', 'omen', 'count'];
  for (const f of order) {
    if (!l.faults.includes(f)) continue;
    let line: Line | null = null;
    if (f === 'turned') { const t = turnedTitle(p, v); line = t && p.say('voice', t); }
    else if (f === 'marvel') line = p.marvel(v.claim.marvel!, MARVELS[v.claim.marvel!]![0]);
    else if (f === 'swap' || f === 'nameless') line = first === undefined ? null : p.say('true', `title.${f}`, { a: mark(first) }, cite);
    else if (f === 'count') { const n = trueCount(p, root); line = n ? p.say('true', 'title.count', { n }, cite) : null; }
    else line = p.say('voice', `title.${f}`);
    if (line) return line;
    if (f === 'swap') return p.say('voice', 'title.somebody')!;
  }
  return p.say('voice', 'title.moral')!;
}

/** What became of it: a rule, a faith, somebody punished, or nothing. */
function became(p: Pen, l: Legend): Line[] {
  // The same story can teach different things to different people. A rule beside the wrong lesson would only puzzle the reader.
  const known = new Set([...inClaim(l.v.claim), ...l.root.who.map((x) => x.person)]), m = l.v.claim.moral, key = m && moralKey(m);
  const out: (Line | null)[] = [], cs = l.customs.filter((c) => c.kind === 'religion' || (key ? phases(p, c).some((x) => moralKey(x.moral) === key) : c.moral.figure?.person === undefined || known.has(c.moral.figure.person))).sort((a, b) => (b.kind === 'religion' ? 1 : 0) - (a.kind === 'religion' ? 1 : 0) || (b.ended ?? p.now) - b.begun - ((a.ended ?? p.now) - a.begun))
    .filter((c, i, all) => all.findIndex((x) => x.kind === 'religion' ? c.kind === 'religion' : c.kind !== 'religion' && x.moral.kind === c.moral.kind) === i).slice(0, 2);
  for (const c of cs) {
    const all = phases(p, c), x: Phase = c.kind === 'religion' ? { moral: c.moral, from: c.begun, to: c.ended } : all.find((y) => key && moralKey(y.moral) === key) ?? all[0]!;
    const start = beganWith(p, c, x), now = x.to === null && p.w.over === null, span = years(spanOf(p, x)), cite = { events: [start], versions: [c.founding, c.story] };
    if (c.kind === 'religion') { const by = r(p.event(c.event), 'prophet'); out.push(by === null ? null : p.say('true', now ? 'became.faith-now' : 'became.faith', { y: String(c.begun), span, p: mark(by) }, cite)); } else {
      const words = ruleWords(p, x.moral);
      out.push(now ? p.say('true', 'became.now', { must: words.must }, cite) : p.say('true', 'became.custom', { rule: words.rule, span }, cite));
    }
  }
  const chain = new Set(chainOf(p, l.v).map((v) => v.id));
  const hit = p.w.events.find((e) => e.type === 'scapegoat' && e.causes.some((c) => c.kind === 'belief' && chain.has(c.version)));
  if (hit) out.push(p.say('true', 'became.punished', { y: String(hit.year), v: mark(r(hit, 'blamed')!) }, { events: [hit] }));
  // The same lesson can come out of another story.
  if (out.length === 0 && l.customs.length === 0 && !(key && p.w.customs.some((c) => phases(p, c).some((x) => moralKey(x.moral) === key)))) out.push(p.say('voice', 'became.story', {}, {}, true));
  return some(...out);
}

/** The people it was pinned on. */
function cleared(p: Pen, v: Version, root: TrueEvent): Line[] {
  return some(...strangers(p, v).slice(0, 1).map(({ id }) => {
    const x = p.person(id), cite = { events: v.roots, versions: [v], not: id }, vars: Vars = { x: mark(id) };
    if (x.born > root.year) return p.say('true', 'unborn', { ...vars, gap: years(x.born - root.year) }, cite);
    if (x.died !== null && x.died < root.year) return p.say('true', 'dead', { ...vars, gap: years(root.year - x.died) }, cite);
    if (root.consequences.some((y) => y.kind === 'death' && y.person === id)) return p.say('true', 'innocent.died', vars, cite);
    // A hunger or a sickness came to everybody. Whoever lived then was there.
    return p.say('true', 'innocent', { ...vars, there: DISASTER.has(v.claim.act) || root.type === 'founding' ? undefined : 'there' }, cite);
  }));
}

export function legendEntry(p: Pen, l: Legend, id: string, letter: string | null): Entry {
  const { v, root } = l, last = l.printed.find((x) => x.version === v.id && !['faith', 'custom'].includes(x.kind)) ?? l.printed.findLast((x) => x.version === v.id)!, cause = root.type === 'false-accusation' ? null : causeOf(p, root);
  const blocks: Block[] = [{
    type: 'pair', year: root.year, toldYear: last.year,
    truth: some(truth(p, root), cause && !(root.type === 'feud-end' && cause.event.type === 'feud') && p.say('true', 'behind', { cause: cause.text }, { events: [root, cause.event] })), told: some(told(p, v)),
  }];
  const steps = changes(p, [v], 4, true);
  if (steps.length > 0) blocks.push({ type: 'steps', lines: steps });
  blocks.push(...text(...cleared(p, v, root), ...became(p, l)));
  return { id, mark: letter, kicker: `Year ${last.year}: \u201c${last.headline.replace(/[\u201c\u201d]/g, '\u2019')}\u201d`, title: correction(p, l), blocks, brief: false };
}

/** The nearest cause that is a thing people did or suffered, not the weather. */
export function causeOf(p: Pen, e: TrueEvent): { event: TrueEvent; text: string } | null {
  for (const c of e.causes) {
    if (c.kind !== 'event') continue;
    const x = p.event(c.event);
    if (['death', 'birth', 'inheritance', 'harvest-failure', 'loan', 'input', 'elder', 'fish-gone', 'famine-end'].includes(x.type) || x.year > e.year) continue;
    // What came out is not what brought it out.
    if (e.type === 'secret-out' && ['affair', 'murder', 'theft', 'false-accusation'].includes(x.type)) continue;
    const s = about(p, x.id);
    if (s) return { event: x, text: s };
  }
  return null;
}

// ---------- how it began ----------

const ORIGIN: Record<string, string> = { wreck: 'off a ship that had broken up on the rocks', war: 'who had run from a war', banished: 'who had been told to leave somewhere else', hunger: 'who had nothing left to eat at home', drifted: 'who had been adrift for eleven days', debt: 'who owed more than they could pay' };

export function beginning(p: Pen): Section | null {
  const root = p.w.events.find((e) => e.type === 'founding');
  if (!root) return null;
  const rows: Row[] = [], seen: Version[] = [];
  for (const issue of p.issues) {
    if (!issue) break;
    const ids = [...issue.stories, ...issue.items.filter((x) => x.kind === 'founding')].flatMap((x) => x.sources.flatMap((s) => (s.kind === 'belief' ? [s.version] : [])));
    const v = ids.map((id) => p.version(id)).find((x): x is Version => x !== null && x.roots[0] === root.id && !x.claim.lore) ?? null, last = rows.at(-1);
    if (!v && !issue.items.some((x) => x.kind === 'founding')) continue;
    const key = v ? told(p, v, false)?.text ?? '' : 'lost';
    if (last && (last as Row & { key?: string }).key === key) { last.to = issue.year; continue; }
    if (v) seen.push(v);
    rows.push(Object.assign({ from: issue.year, to: issue.year, headline: null, lines: some(v ? told(p, v, false) : p.say('paper', 'began.lost')) }, { key }));
  }
  const leader = r(root, 'leader')!, count = Number(root.data['count']);
  const open = p.say('true', 'began.true', { count: num(count), l: mark(leader), origin: ORIGIN[String(root.data['origin'])], place: p.place(root.place) }, { events: [root] });
  const wrong = seen.some((v) => faults(p, v).length > 0), blocks: Block[] = text(open, wrong ? p.say('voice', 'began.close', { count: num(count) }, {}, true) : null);
  if (rows.length > 0) blocks.push({ type: 'rows', rows: rows.map(({ from, to, headline, lines }) => ({ from, to, headline, lines })) });
  const steps = changes(p, seen, 3, false, false);
  if (steps.length > 0) blocks.push({ type: 'steps', lines: steps });
  const worst = [...seen].sort((a, b) => faults(p, b).length - faults(p, a).length)[0];
  const title = worst && wrong ? correction(p, { v: worst, faults: faults(p, worst), root }) : p.say('voice', 'title.moral')!;
  return { id: 'began', title: 'How it began', intro: some(rows.length > 1 && wrong ? p.say('voice', 'began.intro', { still: rows[0]!.from === 100 && seen[0] && p.issues[0]!.year === 100 && faults(p, seen[0]).length > 0 ? 'still' : undefined }) : null), entries: [{ id: 'began-0', mark: null, kicker: `${p.w.village}, year ${root.year}`, title, blocks, brief: false }] };
}

// ---------- rules ----------

/** With what may be said of all of them together: how long the shortest was kept, whether one had the true reason, whether one was broken. */
export interface Rule { entry: Entry; thread: Id; span: number; exact: boolean; broken: boolean }
export function rules(p: Pen, taken: ReadonlySet<Id>, most: number): Rule[] {
  const ripe = p.w.customs.filter((c) => !taken.has(c.thread) && c.kind !== 'religion' && p.version(c.founding) && p.version(c.story)).map((c) => {
    const v = p.version(c.story)!, span = (c.ended ?? p.now) - c.begun, f = v.claim.lore ? ['object'] : faults(p, v);
    const s = Math.min(3, span / 90) + (f.length > 0 ? 1.4 : 0) + (v.claim.lore ? 1.5 : 0) + (['shun-act', 'must-act', 'thing-feast', 'shun-food', 'offering', 'empty-seat', 'wash', 'unname', 'shun-family'].includes(c.moral.kind) ? 1.6 : 0) + Math.min(1, c.breaches * 0.2);
    return { c, v, s };
  }).sort((a, b) => b.s - a.s || a.c.id - b.c.id);
  const out: Rule[] = [], kinds = new Set<string>(), threads = new Set<Id>();
  for (const { c, v } of ripe) {
    if (out.length === most) break;
    if (kinds.has(c.moral.kind) || threads.has(c.thread)) continue;
    const root = p.event(v.roots[0]!), start = p.event(c.event), by = r(start, 'champion'), all = phases(p, c), x = all[0]!, now = x.to === null && p.w.over === null, words = ruleWords(p, x.moral), then = all.findLast((y) => ruleWords(p, y.moral).rule !== words.rule) ?? null, happened = truth(p, root);
    if (!happened) continue;
    // Between what happened and the rule somebody had an idea.
    const steps = faults(p, v).length === 0 && !v.claim.moral ? [] : changes(p, [v], 2, true);
    kinds.add(c.moral.kind); threads.add(c.thread);
    const turn = then && beganWith(p, c, then), next = all[1] && beganWith(p, c, all[1]);
    const cite = { events: [start, ...(next ? [next] : [])], versions: [c.founding, c.story] }, vars: Vars = { ...words, y: String(x.from), y2: String(x.to ?? p.now), span: years(spanOf(p, x)) };
    const later = then && turn && p.say('true', then.to === null && p.w.over === null ? 'rule.then-now' : 'rule.then', { ...ruleWords(p, then.moral), y: String(then.from), span: years(spanOf(p, then)) }, { events: [turn], versions: [c.founding, c.story] });
    const broken = p.w.events.filter((e) => e.type === 'taboo-broken' && Number(e.data['custom']) === c.id);
    const name = p.marked(customName(p.w, c), c.moral.figure?.person === undefined ? [] : [c.moral.figure.person]);
    const tale = told(p, v, false), exact = faults(p, v).length === 0;
    out.push({ thread: c.thread, span: Math.min(...all.map((y) => spanOf(p, y))), exact, broken: broken.length > 0, entry: {
      id: `rule-${c.id}`, mark: null, kicker: capital(customKind(c)), title: p.line('told', `${capital(name)}.`, { versions: [c.founding] }), brief: false,
      blocks: [
        ...text(now ? p.say('true', 'rule.still', vars, cite) : p.say('true', 'rule.for', vars, cite), later, by === null ? null : p.say('true', 'rule.champion', { p: mark(by) }, { events: [start] }), broken.length > 0 ? p.say('true', 'rule.broken', { times: times(broken.length) }, { events: broken }) : null),
        ...(exact ? text(happened, p.say('voice', 'rule.exact', {}, {}, true)) : [{ type: 'pair' as const, year: root.year, toldYear: Math.max(c.begun, v.year), truth: [happened], told: some(tale) }]),
        ...(steps.length > 0 ? [{ type: 'steps' as const, lines: steps }] : []),
        ...text(exact ? null : c.moral.kind === 'wash' ? p.say('voice', 'rule.wash') : p.say('voice', 'rule.after', {}, {}, true)),
      ],
    } });
  }
  return out;
}

export const legendMark = (l: Legend, entry: string, label: string, says: string): MapMark | null => (l.root.place === null ? null : { place: l.root.place, label, entry, says });
