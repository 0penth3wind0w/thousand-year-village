/** What never came out, and a few headlines looked at again. */
import { accountOf, DISASTER } from '../engine/memory/claims.ts';
import type { Id, TrueEvent, Version } from '../engine/types.ts';
import type { Printed } from '../news/types.ts';
import type { Fact, Facts } from '../lang/facts.ts';
import { count, only, person, year, years } from '../news/vars.ts';
import { isNamed } from '../news/write.ts';
import { causeOf, truth } from './legends.ts';
import { about, chainOf, type Fault, faults, strangers, trueCount, trueWho, turnedTitle } from './retold.ts';
import type { Entry, Line, MapMark } from './types.ts';
import { type Pen, r, some, text } from './pen.ts';

interface Secret { kind: string; s: number; people: Id[]; entry: (id: string) => { entry: Entry; place: Id | null; says: string } | null }
const goods = (e: TrueEvent): Fact => ({ is: 'goods', what: String(e.data['what']) });
const leadsTo = (e: TrueEvent, id: Id): boolean => e.causes.some((c) => c.kind === 'event' && c.event === id);

/** What a neighbor is thanked for. */
const NEIGHBORLY: ReadonlySet<string> = new Set(['fed', 'saved', 'taught', 'made-peace', 'took-for-poor', 'guarded']);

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
      // Not one of the stories about it had a name in it. And the one who did it may have been in print for something else.
      const nameless = paper && p.issues.every((i) => (i?.stories ?? []).every((y) => y.sources.every((z) => { const c = z.kind === 'belief' ? p.version(z.version) : null; return !c?.roots.includes(e.id) || c.claim.who === null; })));
      const thanked = Object.values(p.archive.versions).findLast((y) => y.claim.who?.person === k && NEIGHBORLY.has(y.claim.act));
      opts.push({
        kind: 'murder', people: [k, v], s: 3 + (paper ? 2.4 : 0) + (saw ? 1.6 : 0) + (elder ? 2.2 : 0) + (blamed !== undefined ? 2.5 : 0) + (obit ? 2 : 0) + (cause ? 0.6 : 0) + (thanked ? 1 : 0) + Math.min(1, gap / 50),
        entry: (id) => {
          const vars: Facts = { ...p.who('k', k, e.year), ...p.who('v', v, e.year), y: year(e.year), place: p.place(e.place) }, cite = { events: [e] };
          const entry = make(id, p.kicker(paper ? { is: 'headline', year: paper.year, text: paper.headline } : { is: 'unprinted', year: e.year }), p.say('true', 'murder.title', vars, cite),
            p.say('true', 'murder.did', vars, cite), cause && p.say('true', 'murder.why', { cause: cause.text }, { events: [e, cause.event] }),
            nameless ? p.say('paper', 'murder.asked') : null,
            blamed !== undefined ? p.say('true', 'murder.blamed', { x: person(blamed) }, { events: [e], versions: [story!], not: blamed }) : null,
            saw ? p.say('true', 'murder.saw', { ...vars, s: person(r(saw, 'blackmailer')!) }, { events: [e, saw] }) : null,
            elder ? p.say('true', 'murder.elder', { ...vars, ey: year(elder.year) }, { events: [elder] }) : null,
            x.died !== null && death ? p.say('true', gap > 3 ? 'murder.lived' : 'murder.soon', { ...vars, gap: years(gap), dage: { is: 'age', n: x.died - x.born }, dy: year(x.died) }, { events: [e, death] })
              : x.left !== null ? p.say('true', 'murder.gone', { ...vars, dy: year(x.left) }, { events: w.events.filter((y) => ['departure', 'exile'].includes(y.type) && y.year === x.left && y.who.some((z) => z.person === k)) }) : p.say('true', 'murder.now', { ...vars, kage2: { is: 'age', n: p.now - x.born } }, cite),
            obit ? p.say('paper', 'murder.obituary', { ...vars, oy: year(obit.year) }) : null,
            thanked ? p.say('told', 'murder.praised', { k: person(k) }, { versions: [thanked] }) : null);
          return entry && { entry, place: e.place, says: p.label({ is: 'killed', person: v }) };
        },
      });
    }
    if (e.type === 'false-accusation' && e.data['what'] !== undefined) {
      const t = r(e, 'thief')!, x = r(e, 'accused')!, a = r(e, 'accuser')!, theft = e.causes.flatMap((c) => (c.kind === 'event' ? [c.event] : []))[0];
      // It came out, or a visitor saw the thing in the thief's house.
      if (theft !== undefined && (out.has(theft) || w.events.some((y) => y.type === 'find' && y.data['why'] === 'visiting' && leadsTo(y, theft)))) continue;
      const after = w.events.find((y) => leadsTo(y, e.id) && ['murder', 'beating', 'arson', 'feud', 'war'].includes(y.type) && !(y.type === 'murder' && y.data['hidden'])), led = after && about(p, after.id);
      opts.push({ kind: 'framed', people: [t, x, a], s: 2.6 + (led ? 2.6 : 0) + (printed(e.id) ? 1.4 : 0), entry: (id) => {
        const vars: Facts = { x: person(x), a: person(a), t: person(t), y: year(e.year), what: goods(e) }, cite = { events: [e] };
        const entry = make(id, p.kicker({ is: 'year', year: e.year }), p.say('true', 'framed.title', vars, cite), p.say('true', 'framed.did', vars, cite), led ? p.say('true', 'framed.led', { after: led }, { events: [e, after!] }) : null);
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
        const vars: Facts = { brought: only(true, lived(c) && lived(rep)), c: person(c), m: person(m), f: person(f), r: person(rep), y: year(e.year), dy: mum.died === null ? undefined : year(mum.died) }, cite = { events: [e, affair, ...w.events.filter((y) => y.type === 'death' && y.who[0]!.person === m)] };
        const entry = make(id, p.kicker({ is: 'year', year: e.year }), p.say('true', 'child.title', vars, cite), p.say('true', 'child.did', vars, cite), p.say('true', 'child.kept', vars, cite), now > 2 ? p.say('true', 'child.now', { ...vars, n: count(now) }, cite) : null);
        return entry && { entry, place: null, says: '' };
      } });
    }
    if (e.type === 'moved-stones' && !e.data['noticed'] && !out.has(e.id)) opts.push({ kind: 'stones', people: [], s: 2.3, entry: (id) => {
      const entry = make(id, p.kicker({ is: 'unprinted', year: e.year }), p.say('voice', 'stones.title'), p.say('true', 'stones.did', { t: person(r(e, 'thief')!), v: person(r(e, 'victim')!), y: year(e.year), place: p.place(e.place) }, { events: [e] }));
      return entry && { entry, place: e.place, says: p.label({ is: 'stones' }) };
    } });
    if (e.type === 'plot') {
      const s = r(e, 'schemer')!, x = r(e, 'elder')!, fall = w.events.find((y) => y.type === 'elder-fall' && y.who.some((z) => z.person === x && z.role === 'elder') && leadsTo(y, e.id));
      opts.push({ kind: 'plot', people: [s, x], s: 2.2 + (fall ? 3 : 0) + (printed(e.id) ? 1.5 : 0), entry: (id) => {
        const vars: Facts = { s: person(s), e: person(x), y: year(e.year), lie: { is: 'slur', of: String(e.data['lie']) } };
        const entry = make(id, p.kicker({ is: 'year', year: e.year }), p.say('voice', 'plot.title'), p.say('true', 'plot.did', vars, { events: [e] }), fall ? p.say('true', 'plot.fell', { ...vars, ey: year(fall.year) }, { events: [e, fall] }) : p.say('true', 'plot.held', vars, { events: [e] }));
        return entry && { entry, place: null, says: '' };
      } });
    }
    if (e.type === 'blackmail' && e.data['thing'] === undefined && e.data['over'] !== 'murder') opts.push({ kind: 'squeeze', people: [r(e, 'blackmailer')!, r(e, 'squeezed')!], s: 1.9, entry: (id) => {
      const over: Fact = { is: 'secret', of: String(e.data['over']), person: r(e, 'other') };
      const entry = make(id, p.kicker({ is: 'unprinted', year: e.year }), p.say('voice', 'squeeze.title'), p.say('true', 'squeeze.did', { b: person(r(e, 'blackmailer')!), q: person(r(e, 'squeezed')!), y: year(e.year), over, what: goods(e) }, { events: [e] }));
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
      const vars: Facts = { ...p.who('t', t), vs: { is: 'persons', ids: from }, n: count(es.length), y: year(es[0]!.year), y2: year(es.at(-1)!.year) }, cite = { events: es };
      const entry = make(id, p.kicker({ is: 'years', from: es[0]!.year, to: es.at(-1)!.year }), p.say('true', 'thief.title', vars, cite), p.say('true', 'thief.did', vars, cite));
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
  // Somebody made it up about the elder. No belief is printed with it that could be compared.
  if (x.version === null && p.event(x.roots[0]!).type === 'plot') return 'wrong';
  const v = p.version(x.version);
  return v && !v.claim.lore && faults(p, v).length > 0 ? 'wrong' : 'right';
}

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
    // The same joke twice in one list is no joke, and there are others to choose from.
    if (lines.length === 0 || bad.some((y) => y.lines[0]!.text === lines[0]!.text)) continue;
    for (const y of o.f) used[y] = (used[y] ?? 0) + 1;
    bad.push({ from: o.x.year, to: o.x.year, headline: p.L.finale.quoted(o.x.headline), lines });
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
    good.push({ from: o.x.year, to: o.x.year, headline: p.L.finale.quoted(o.x.headline), lines: some(o.slot === 'right.old' || o.slot === 'right.twice' ? p.say('true', o.slot, { gap: years(gap) }, { events: [root], versions: [o.x.version!] }) : p.say('voice', o.slot, {}, {}, true), t) });
  }
  const entry = (id: string, title: Line, list: typeof bad): Entry | null => (list.length > 0 ? { id, mark: null, kicker: '', title, blocks: [{ type: 'rows', rows: list.sort((a, b) => a.from - b.from) }], brief: false } : null);
  return { wrong: entry('heads-wrong', p.say('voice', bad.length === 1 ? 'heads.wrong-one' : 'heads.wrong')!, bad), right: entry('heads-right', p.say('voice', good.length === 1 ? 'heads.right-one' : 'heads.right')!, good) };
}

/** The faults that can be seen in the headline itself. "Fifteen people dead of hunger" is right, whatever stood below it. */
function inHeadline(p: Pen, x: Printed): Fault[] {
  const v = p.version(x.version)!, c = v.claim, f = faults(p, v), given = (id: Id): string => p.L.names.given(p.person(id).name);
  const has = (id: Id | undefined): boolean => id !== undefined && isNamed(x.headline, given(id), [...p.w.people.map((y) => given(y.id)), ...p.w.families.map((y) => p.L.names.family(y.name))]);
  return f.filter((y) => y === 'marvel' || y === 'turned' ? true : y === 'count' ? c.count !== null && p.L.finale.counts(x.headline, c.count)
    : y === 'swap' || y === 'reversed' ? has(c.who?.person) : y === 'blame' || y === 'ended' ? has(c.because?.who.person) || has(c.act === 'plague' ? c.to?.person : undefined) : false);
}

/** What is wrong with it, said shortly. */
function wrongLines(p: Pen, v: Version, f: Fault[]): Line[] {
  const c = v.claim, root = p.event(v.roots[0]!), a = trueWho(p, v), cite = { events: [root], versions: [v] }, fact = truth(p, root);
  const first = f[0] === 'turned' && turnedTitle(p, v) === null ? 'marvel' : f[0]!;
  const n = trueCount(p, root), who = c.because?.who.person ?? (c.act === 'plague' ? c.to?.person : undefined);
  const line = first === 'turned' ? p.say('voice', turnedTitle(p, v)!)
    : first === 'marvel' ? p.marvel(c.marvel!)
    : first === 'reversed' ? p.say('true', 'wrong.reversed', { a: a === undefined ? undefined : person(a), b: c.who?.person === undefined ? undefined : person(c.who.person) }, cite)
    : first === 'swap' || first === 'nameless' ? p.say('true', 'wrong.swap', { a: a === undefined ? undefined : person(a), b: c.who?.person === undefined ? undefined : person(c.who.person) }, cite)
    : first === 'count' ? p.say('true', 'wrong.count', { n: n ? { is: 'people', n } : null, k: n && n > 1 ? count(n) : undefined, bad: only(true, DISASTER.has(c.act) || c.act === 'warred') }, cite)
    : first === 'omen' ? p.say('voice', 'wrong.omen', { sign: { is: 'omen', of: c.because?.sign ?? '' } })
    : first === 'crime' ? p.say('voice', 'wrong.crime')
    : who !== undefined && !root.who.some((x) => x.person === who) ? p.say('true', `wrong.${first}`, { x: person(who) }, { ...cite, not: who }) : p.say('voice', first === 'ended' ? 'title.ended' : 'title.blame');
  // A short correction says enough when the event itself is only a number.
  return some(line, first === 'count' ? null : fact);
}

/** How little one would have expected this to be true. */
function surprise(p: Pen, x: Printed): { s: number; slot: string } {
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
