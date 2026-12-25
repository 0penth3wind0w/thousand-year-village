/** What never came out, and a few headlines looked at again. */
import { accountOf, DISASTER } from '../engine/memory/claims.ts';
import type { Id, TrueEvent, Version } from '../engine/types.ts';
import type { Printed } from '../news/types.ts';
import { num } from '../news/vars.ts';
import { mark, type Vars } from '../news/write.ts';
import { signName } from '../report/marvels.ts';
import { MARVELS } from './bank/legends.ts';
import { LIES, OVER } from './bank/secrets.ts';
import { causeOf, truth } from './legends.ts';
import { about, chainOf, type Fault, faults, strangers, trueCount, trueWho, turnedTitle } from './retold.ts';
import type { Entry, Line, MapMark } from './types.ts';
import { listed, type Pen, r, type Slot, some, text, years } from './pen.ts';

interface Secret { kind: string; s: number; people: Id[]; entry: (id: string) => { entry: Entry; place: Id | null; says: string } | null }
const goods = (e: TrueEvent): string => { const x = String(e.data['what']); return x === 'food' ? 'food' : x === 'land' ? 'land' : `the ${x}`; };
const leadsTo = (e: TrueEvent, id: Id): boolean => e.causes.some((c) => c.kind === 'event' && c.event === id);

export function secrets(p: Pen, letters: string[], most: number): { entries: Entry[]; marks: MapMark[] } {
  const w = p.w, opts: Secret[] = [], printed = (id: Id): Printed | undefined => p.archive.printed.find((x) => x.roots.includes(id));
  const out = { has: (id: Id): boolean => p.out(p.event(id)) };
  const make = (id: string, kicker: string, title: Line | null, ...lines: (Line | null | undefined)[]): Entry | null => (title ? { id, mark: null, kicker, title, blocks: text(...lines), brief: false } : null);

  for (const e of w.events) {
    if (e.type === 'murder' && e.data['hidden'] && !out.has(e.id)) {
      const k = r(e, 'killer')!, v = r(e, 'victim')!, x = p.person(k), end = x.died ?? x.left, gap = (end ?? p.now) - e.year;
      const paper = printed(e.id), saw = w.events.find((y) => y.type === 'blackmail' && leadsTo(y, e.id)), elder = w.events.find((y) => (y.type === 'elder' || y.type === 'elder-contest') && y.who[0]!.person === k && y.year > e.year);
      const story = paper && p.version(paper.version), blamed = story ? strangers(p, story).find((s) => s.bad)?.id : undefined;
      const death = w.events.findLast((y) => y.type === 'death' && y.who[0]!.person === k), obit = death && p.issues.find((i) => i?.items.some((it) => it.kind === 'obituary' && it.sources.some((s) => s.kind === 'event' && s.event === death.id)));
      const cause = causeOf(p, e);
      opts.push({
        kind: 'murder', people: [k, v], s: 3 + (paper ? 2.4 : 0) + (saw ? 1.6 : 0) + (elder ? 2.2 : 0) + (blamed !== undefined ? 2.5 : 0) + (obit ? 2 : 0) + (cause ? 0.6 : 0) + Math.min(1, gap / 50),
        entry: (id) => {
          const vars: Vars = { ...p.who('k', k, e.year), ...p.who('v', v, e.year), his: x.sex === 'f' ? 'her' : 'his', y: String(e.year), place: p.place(e.place) }, cite = { events: [e] };
          const entry = make(id, paper ? `Year ${paper.year}: \u201c${paper.headline.replace(/[\u201c\u201d]/g, '\u2019')}\u201d` : `Year ${e.year}. Never in the paper`, p.say('true', 'murder.title', vars, cite),
            p.say('true', 'murder.did', vars, cite), cause && p.say('true', 'murder.why', { cause: cause.text }, { events: [e, cause.event] }),
            blamed !== undefined ? p.say('true', 'murder.blamed', { x: mark(blamed) }, { events: [e], versions: [story!], not: blamed }) : null,
            saw ? p.say('true', 'murder.saw', { ...vars, s: mark(r(saw, 'blackmailer')!) }, { events: [e, saw] }) : null,
            elder ? p.say('true', 'murder.elder', { ...vars, ey: String(elder.year) }, { events: [elder] }) : null,
            x.died !== null && death ? p.say('true', gap > 3 ? 'murder.lived' : 'murder.soon', { ...vars, gap: years(gap), dage: String(x.died - x.born), dy: String(x.died) }, { events: [e, death] })
              : x.left !== null ? p.say('true', 'murder.gone', { ...vars, dy: String(x.left) }, { events: w.events.filter((y) => ['departure', 'exile'].includes(y.type) && y.year === x.left && y.who.some((z) => z.person === k)) }) : p.say('true', 'murder.now', { ...vars, kage2: String(p.now - x.born) }, cite),
            obit ? p.say('paper', 'murder.obituary', { ...vars, oy: String(obit.year) }) : null);
          return entry && { entry, place: e.place, says: `Where ${p.name(v)} was killed` };
        },
      });
    }
    if (e.type === 'false-accusation' && e.data['what'] !== undefined) {
      const t = r(e, 'thief')!, x = r(e, 'accused')!, a = r(e, 'accuser')!, theft = e.causes.flatMap((c) => (c.kind === 'event' ? [c.event] : []))[0];
      // It came out, or a visitor saw the thing in the thief's house.
      if (theft !== undefined && (out.has(theft) || w.events.some((y) => y.type === 'find' && y.data['why'] === 'visiting' && leadsTo(y, theft)))) continue;
      const after = w.events.find((y) => leadsTo(y, e.id) && ['murder', 'beating', 'arson', 'feud', 'war'].includes(y.type) && !(y.type === 'murder' && y.data['hidden'])), led = after && about(p, after.id);
      opts.push({ kind: 'framed', people: [t, x, a], s: 2.6 + (led ? 2.6 : 0) + (printed(e.id) ? 1.4 : 0), entry: (id) => {
        const vars: Vars = { x: mark(x), a: mark(a), t: mark(t), y: String(e.year), what: goods(e) }, cite = { events: [e] };
        const entry = make(id, `Year ${e.year}`, p.say('true', 'framed.title', vars, cite), p.say('true', 'framed.did', vars, cite), led ? p.say('true', 'framed.led', { after: led }, { events: [e, after!] }) : null);
        return entry && { entry, place: null, says: '' };
      } });
    }
    if (e.type === 'birth' && e.data['hidden'] && !out.has(e.id)) {
      const c = r(e, 'child')!, m = r(e, 'mother')!, child = p.person(c), f = child.father, rep = child.reputedFather;
      if (f === null || rep === null || f === rep || !p.w.people[f]) continue;
      const now = w.over === null ? living(p, c) : 0, mum = p.person(m), affair = e.causes.flatMap((y) => (y.kind === 'event' ? [p.event(y.event)] : [])).find((y) => y.type === 'affair' && y.who.some((z) => z.person === f));
      if (!affair) continue;
      opts.push({ kind: 'child', people: [c, m, f, rep], s: 2.4 + Math.min(3, now / 9) + (w.elder === c ? 1 : 0), entry: (id) => {
        const lived = (x: Id): boolean => (p.person(x).died ?? p.now) >= e.year + 8 && (p.person(x).left ?? p.now) >= e.year + 8;
        const vars: Vars = { brought: lived(c) && lived(rep) ? 'brought' : undefined, c: mark(c), chim: child.sex === 'f' ? 'her' : 'him', m: mark(m), f: mark(f), r: mark(rep), y: String(e.year), dy: mum.died === null ? undefined : String(mum.died) }, cite = { events: [e, affair, ...w.events.filter((y) => y.type === 'death' && y.who[0]!.person === m)] };
        const entry = make(id, `Year ${e.year}`, p.say('true', 'child.title', vars, cite), p.say('true', 'child.did', vars, cite), p.say('true', 'child.kept', vars, cite), now > 2 ? p.say('true', 'child.now', { ...vars, n: num(now) }, cite) : null);
        return entry && { entry, place: null, says: '' };
      } });
    }
    if (e.type === 'moved-stones' && !e.data['noticed'] && !out.has(e.id)) opts.push({ kind: 'stones', people: [], s: 2.3, entry: (id) => {
      const entry = make(id, `Year ${e.year}. Never in the paper`, p.say('voice', 'stones.title'), p.say('true', 'stones.did', { t: mark(r(e, 'thief')!), v: mark(r(e, 'victim')!), y: String(e.year), place: p.place(e.place) }, { events: [e] }));
      return entry && { entry, place: e.place, says: 'Where the boundary stones were moved' };
    } });
    if (e.type === 'plot') {
      const s = r(e, 'schemer')!, x = r(e, 'elder')!, fall = w.events.find((y) => y.type === 'elder-fall' && y.who.some((z) => z.person === x && z.role === 'elder') && leadsTo(y, e.id));
      opts.push({ kind: 'plot', people: [s, x], s: 2.2 + (fall ? 3 : 0) + (printed(e.id) ? 1.5 : 0), entry: (id) => {
        const vars: Vars = { s: mark(s), e: mark(x), y: String(e.year), lie: LIES[String(e.data['lie'])] };
        const entry = make(id, `Year ${e.year}`, p.say('voice', 'plot.title'), p.say('true', 'plot.did', vars, { events: [e] }), fall ? p.say('true', 'plot.fell', { ...vars, ey: String(fall.year) }, { events: [e, fall] }) : p.say('true', 'plot.held', vars, { events: [e] }));
        return entry && { entry, place: null, says: '' };
      } });
    }
    if (e.type === 'blackmail' && e.data['thing'] === undefined && e.data['over'] !== 'murder') opts.push({ kind: 'squeeze', people: [r(e, 'blackmailer')!, r(e, 'squeezed')!], s: 1.9, entry: (id) => {
      const o = r(e, 'other'), over = OVER[String(e.data['over'])]?.replace('{o}', o === null ? 'somebody' : mark(o));
      const entry = make(id, `Year ${e.year}. Never in the paper`, p.say('voice', 'squeeze.title'), p.say('true', 'squeeze.did', { b: mark(r(e, 'blackmailer')!), q: mark(r(e, 'squeezed')!), y: String(e.year), over, what: goods(e) }, { events: [e] }));
      return entry && { entry, place: null, says: '' };
    } });
  }
  // Somebody who took things again and again, and was never thought of.
  const by = new Map<Id, TrueEvent[]>();
  for (const e of w.events) if (e.type === 'theft' && r(e, 'thief') !== r(e, 'victim')) by.set(e.who[0]!.person, [...(by.get(e.who[0]!.person) ?? []), e]);
  for (const [t, es] of by) {
    const from = [...new Set(es.map((e) => r(e, 'victim')!))];
    if (es.length < 3 || es.some((e) => e.data['caught'] || out.has(e.id)) || from.length > 5) continue;
    opts.push({ kind: 'thief', people: [t, ...from], s: 2 + es.length * 0.7, entry: (id) => {
      const vars: Vars = { ...p.who('t', t), vs: listed(from.map(mark)), n: num(es.length), y: String(es[0]!.year), y2: String(es.at(-1)!.year) }, cite = { events: es };
      const entry = make(id, `Years ${es[0]!.year} to ${es.at(-1)!.year}`, p.say('true', 'thief.title', vars, cite), p.say('true', 'thief.did', vars, cite));
      return entry && { entry, place: null, says: '' };
    } });
  }

  const entries: Entry[] = [], marks: MapMark[] = [], kinds: Record<string, number> = {}, met = new Set<Id>();
  while (entries.length < most && opts.length > 0) {
    const worth = (o: Secret): number => o.s - (kinds[o.kind] ?? 0) * (o.kind === 'framed' || o.kind === 'stones' || o.kind === 'squeeze' ? 9 : 2.4);
    opts.sort((a, b) => worth(b) - worth(a));
    const o = opts.shift()!;
    if (entries.length >= 2 && worth(o) < 2) break;
    if (o.people.some((x) => met.has(x))) continue;
    const got = o.entry(`secret-${entries.length}`);
    if (!got) continue;
    kinds[o.kind] = (kinds[o.kind] ?? 0) + 1;
    for (const x of o.people) met.add(x);
    entries.push(got.entry);
    if (got.place !== null) { got.entry.mark = letters.shift()!; marks.push({ place: got.place, label: got.entry.mark, entry: got.entry.id, says: got.says }); }
  }
  return { entries, marks };
}

/** How many of the living come down from this person. */
export function living(p: Pen, from: Id): number {
  const down = new Set<Id>([from]);
  for (const x of p.w.people) if ((x.mother !== null && down.has(x.mother)) || (x.father !== null && down.has(x.father))) down.add(x.id);
  return p.w.alive.filter((id) => down.has(id)).length;
}

// ---------- headlines ----------

/** A story as printed, judged: right, wrong, or about an object, which is never quite right. */
export function judge(p: Pen, x: Printed): 'right' | 'wrong' | 'thing' {
  if (x.thing !== undefined) return 'thing';
  const v = p.version(x.version);
  return v && !v.claim.lore && faults(p, v).length > 0 ? 'wrong' : 'right';
}

const headline = (x: Printed): string => x.headline.replace(/[\u201c\u201d]/g, '\u2019');
export function headlines(p: Pen, taken: ReadonlySet<Id>): { wrong: Entry | null; right: Entry | null } {
  // A headline about a rule or a faith does not say what the story behind it was.
  const free = p.archive.printed.filter((x) => { const v = p.version(x.version); return x.thing === undefined && v !== null && !v.claim.lore && !taken.has(v.thread) && !['custom', 'faith', 'keepsake', 'taboo'].includes(x.kind); });
  const wrong = free.filter((x) => judge(p, x) === 'wrong').map((x) => ({ x, v: p.version(x.version)!, f: inHeadline(p, x) })).filter((o) => o.f.length > 0);
  const seen = new Set<string>(), used: Record<string, number> = {}, rows: Entry['blocks'] = [];
  const bad: { from: number; to: number; headline: string; lines: Line[] }[] = [];
  const weight: Record<Fault, number> = { turned: 6, marvel: 4, reversed: 5, swap: 3.6, nameless: 1.5, blame: 4, crime: 3, ended: 3, omen: 2.4, count: 1.5 };
  while (bad.length < 4 && wrong.length > 0) {
    const s = (o: (typeof wrong)[number]): number => Math.max(...o.f.map((y) => weight[y] - (used[y] ?? 0) * 2)) + (o.x.lead ? 0.5 : 0);
    wrong.sort((a, b) => s(b) - s(a) || a.x.year - b.x.year);
    const o = wrong.shift()!;
    if (seen.has(String(o.v.thread))) continue;
    seen.add(String(o.v.thread));
    const lines = wrongLines(p, o.v, o.f);
    if (lines.length === 0) continue;
    for (const y of o.f) used[y] = (used[y] ?? 0) + 1;
    bad.push({ from: o.x.year, to: o.x.year, headline: headline(o.x), lines });
  }
  if (bad.length > 0) rows.push({ type: 'rows', rows: bad.sort((a, b) => a.from - b.from) });

  const good: typeof bad = [], sorts = new Set<string>();
  const right = free.filter((x) => judge(p, x) === 'right').map((x) => ({ x, ...surprise(p, x) })).filter((o) => o.s > 0).sort((a, b) => b.s - a.s || a.x.year - b.x.year);
  for (const o of right) {
    if (good.length === 3) break;
    const thread = String(p.version(o.x.version)!.thread);
    if (seen.has(thread) || sorts.has(o.slot)) continue;
    const root = p.event(o.x.roots[0]!), t = truth(p, root);
    if (!t) continue;
    seen.add(thread); sorts.add(o.slot);
    const gap = o.x.year - root.year;
    good.push({ from: o.x.year, to: o.x.year, headline: headline(o.x), lines: some(o.slot === 'right.old' || o.slot === 'right.twice' ? p.say('true', o.slot, { gap: years(gap) }, { events: [root], versions: [o.x.version!] }) : p.say('voice', o.slot, {}, {}, true), t) });
  }
  const entry = (id: string, title: Line, list: typeof bad): Entry | null => (list.length > 0 ? { id, mark: null, kicker: '', title, blocks: [{ type: 'rows', rows: list.sort((a, b) => a.from - b.from) }], brief: false } : null);
  return { wrong: entry('heads-wrong', p.say('voice', bad.length === 1 ? 'heads.wrong-one' : 'heads.wrong')!, bad), right: entry('heads-right', p.say('voice', good.length === 1 ? 'heads.right-one' : 'heads.right')!, good) };
}

/** The faults that can be seen in the headline itself. "Fifteen people dead of hunger" is right, whatever stood below it. */
function inHeadline(p: Pen, x: Printed): Fault[] {
  const v = p.version(x.version)!, c = v.claim, f = faults(p, v), has = (id: Id | undefined): boolean => id !== undefined && x.headline.includes(p.person(id).name);
  return f.filter((y) => y === 'marvel' || y === 'turned' ? true : y === 'count' ? c.count !== null && x.headline.toLowerCase().includes(`${num(c.count)} `)
    : y === 'swap' || y === 'reversed' ? has(c.who?.person) : y === 'blame' || y === 'ended' ? has(c.because?.who.person) || has(c.act === 'plague' ? c.to?.person : undefined) : false);
}

/** What is wrong with it, said shortly. */
function wrongLines(p: Pen, v: Version, f: Fault[]): Line[] {
  const c = v.claim, root = p.event(v.roots[0]!), a = trueWho(p, v), cite = { events: [root], versions: [v] }, fact = truth(p, root);
  const first = f[0] === 'turned' && turnedTitle(p, v) === null ? 'marvel' : f[0]!;
  const who = c.because?.who.person ?? (c.act === 'plague' ? c.to?.person : undefined);
  const line = first === 'turned' ? p.say('voice', turnedTitle(p, v)!)
    : first === 'marvel' ? p.marvel(c.marvel!, MARVELS[c.marvel!]![0])
    : first === 'reversed' ? p.say('true', 'wrong.reversed', { a: a === undefined ? undefined : mark(a), b: c.who?.person === undefined ? undefined : mark(c.who.person) }, cite)
    : first === 'swap' || first === 'nameless' ? p.say('true', 'wrong.swap', { a: a === undefined ? undefined : mark(a), b: c.who?.person === undefined ? undefined : mark(c.who.person) }, cite)
    : first === 'count' ? p.say('true', 'wrong.count', { n: trueCount(p, root), k: accountOf(p.w, root)!.count! > 1 ? num(accountOf(p.w, root)!.count!) : undefined, bad: DISASTER.has(c.act) || c.act === 'warred' ? 'bad' : undefined }, cite)
    : first === 'omen' ? p.say('voice', 'wrong.omen', { sign: signName(c.because?.sign) })
    : first === 'crime' ? p.say('voice', 'wrong.crime')
    : who !== undefined && !root.who.some((x) => x.person === who) ? p.say('true', `wrong.${first}` as Slot, { x: mark(who) }, { ...cite, not: who }) : p.say('voice', first === 'ended' ? 'title.ended' : 'title.blame');
  // A short correction says enough when the event itself is only a number.
  return some(line, first === 'count' ? null : fact);
}

/** How little one would have expected this to be true. */
function surprise(p: Pen, x: Printed): { s: number; slot: Slot } {
  const v = p.version(x.version)!, root = p.event(v.roots[0]!), gap = x.year - root.year, act = v.claim.act;
  const whos = chainOf(p, v).map((y) => y.claim.who?.person), real = accountOf(p.w, root)?.who?.person;
  if (v.claim.act === 'founded') return { s: 0, slot: 'right.any' };
  if (real !== undefined && whos.some((y) => y !== undefined && y !== real)) return { s: 6, slot: 'right.twice' };
  if (gap >= 130) return { s: 3 + gap / 100, slot: 'right.old' };
  if (act === 'ashore') return { s: root.data['what'] === 'ship' ? 3.6 : 3.1, slot: 'right.ashore' };
  if (act === 'feat') return { s: 3.4, slot: r(root, 'loved') !== null ? 'right.feat-why' : root.data['what'] === 'row' ? 'right.any' : 'right.feat' };
  if (act === 'sign') return { s: root.type === 'wildfire' ? 0 : 3, slot: 'right.sign' };
  if (act === 'saved' && root.data['enemies']) return { s: 3.2, slot: 'right.saved' };
  return { s: ['fed', 'spared', 'wed'].includes(act) ? 1.4 : 0, slot: 'right.any' };
}
