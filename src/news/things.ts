/**
 * Stories and small print about the things the player leaves. The paper describes them as the village sees
 * them. It has no other name for them, and cannot explain them.
 */
import { objectKind, readingOf, type Mood } from '../engine/objects.ts';
import type { Claim, Custom, Id, Person, Thing, TrueEvent, Version } from '../engine/types.ts';
import { blowName } from '../report/things.ts';
import { BANK } from './bank/index.ts';
import type { Angle, Context } from './angles.ts';
import { chainOf, sayEvent, speakerVars, type Speakers } from './chain.ts';
import { type Belief, standing, storyOfThing, type Village } from './known.ts';
import type { Archive, Printed, Story } from './types.ts';
import { claimVars, customVars, readingVars, sizeVars, thingCalled } from './vars.ts';
import { type Desk, type Draft, familyName, figure, hash, mark, type Vars } from './write.ts';

type Line = string | null | undefined;
/** No more than this many stories about objects in one issue. */
export const MOST = 2;

/** What people can plainly see: who has it, or where it stands. Null when it is out of sight. */
function where(v: Village, t: Thing): { key: string; vars: Vars; person: Id | null } | null {
  if (t.hidden !== null) return { key: 'thing.now.stolen', vars: {}, person: null };
  if (t.state === 'held') {
    // The house itself is asked, since thieves and heirs do not report to us.
    const h = Object.values(v.w.households).find((x) => x.items.some((i) => i.thing === t.id));
    if (!h) return null;
    const p = v.w.people[h.head]!;
    return { key: 'thing.now.house', vars: { keeper: mark(p.id), keeperage: String(v.year - p.born), kfam: familyName(v, p.family) }, person: p.id };
  }
  if (t.state !== 'common') return null;
  return t.place === null ? { key: 'thing.now.elder', vars: {}, person: v.w.elder } : { key: 'thing.now.stands', vars: { spot: v.w.places[t.place]!.name }, person: null };
}
/** Broken, buried, sunk or lost: people may talk of it, but nobody can go and look at it. */
/** Marvels whose headlines are about last night. */
const NOW = new Set(['warm', 'walks', 'weeps', 'grows', 'hums']);
const absent = (v: Village, t: Thing): boolean => t.hidden === null && where(v, t) === null;
const living = (v: Village, id: Id): string | undefined => (v.w.people[id]!.died === null && v.w.people[id]!.left === null ? mark(id) : undefined);
const about = (v: Village, thing: Id): TrueEvent[] => v.w.events.filter((e) => e.data['thing'] === thing && e.year >= v.from && e.type !== 'custom');
const moodOf = (v: Village, thing: Id, reading: string): Mood => readingOf(v.w.things[thing]!.kind, reading).mood;
const shortOf = (v: Village, t: Thing): string => { const s = BANK[`thing.${t.kind}.short`]!; return s[hash(v.w.seed, v.year, t.id) % s.length]!; };

/** Another version that takes it for something else, or gives the finding to somebody else. */
function rivalOf(b: Belief): { version: Version; n: number; how: 'reading' | 'who' } | null {
  const c = b.version.claim;
  const other = b.rivals.find((r) => r.version.claim.lore!.reading !== c.lore!.reading);
  if (other) return { ...other, how: 'reading' };
  const who = b.rivals.find((r) => r.version.claim.who?.person !== undefined && c.who?.person !== undefined && r.version.claim.who.person !== c.who.person);
  return who ? { ...who, how: 'who' } : null;
}

export function thingAngles(v: Village, archive: Archive, issue: number): Angle[] {
  const out: Angle[] = [];
  for (const t of v.w.things) {
    const b = storyOfThing(v, t.id);
    if (!b) { const r = riddle(v, archive, t); if (r) out.push(r); continue; }
    // What was left last time is what the reader has been waiting to hear of, even if few tell it.
    const waited = v.w.events[t.left]!.year >= v.from;
    if (b.n < 2 || b.share < (waited ? 0.04 : 0.1)) continue;
    const c = b.version.claim, l = c.lore!, id = `thing-${t.id}`, before = archive.printed.filter((p) => p.id === id).at(-1), unread = !archive.printed.some((p) => p.id === id && p.lore);
    const fresh = b.root.year >= v.from;
    const customs = v.w.customs.filter((x) => x.kind !== 'religion' && x.thread === b.thread && (x.ended === null || x.ended >= v.from));
    const began = customs.some((x) => x.begun >= v.from);
    const doings = about(v, t.id).filter((e) => e.id !== b.root.id && standing(v, e) === 'known');
    const was = before?.lore;
    const turned = l.turn !== null && l.turn.year >= v.from;
    const news = (turned ? 1 : 0) + (was && was.reading !== l.reading ? 1.6 : 0) + (c.marvel && was?.marvel !== c.marvel ? 1.5 : 0) + (began ? 1.7 : 0)
      + (l.brought && !was?.brought ? 0.9 : 0) + (l.mate && !was?.mate ? 1.2 : 0) + Math.min(1.8, doings.reduce((n, e) => n + e.weight, 0) * 0.13);
    const score = waited ? 7.4 + Math.min(1.5, news * 0.45) : unread ? 6.6 + news * 0.5 + b.share : 2.7 + news + b.share * 1.4 - (before && issue - before.issue === 1 ? 0.8 : 0) + (archive.open.some((o) => o.id === id) ? 1.2 : 0);
    out.push({
      id, kind: fresh ? 'find' : 'keepsake', topic: 'object', score, roots: [b.root.id], thread: b.thread, version: b.version.id, marvel: c.marvel, thing: t.id, waited,
      lore: { name: readingOf(t.kind, l.reading).name, reading: l.reading, marvel: c.marvel, brought: l.brought !== null, mate: l.mate !== null },
      families: c.who?.person === undefined ? [] : [v.w.people[c.who.person]!.family], people: [c.who, l.turn?.who].flatMap((f) => (f?.person === undefined ? [] : [f.person])),
      write: (d, ctx) => writeThing(v, d, ctx, t, b, customs, doings, before),
    });
  }
  return out;
}

/**
 * It is still in somebody's house, and the last person who knew why is dead. That is a story too, once for each.
 * It rests on whoever has it now. Who found it is forgotten, and is not said.
 */
function riddle(v: Village, archive: Archive, t: Thing): Angle | null {
  const at = where(v, t), id = `thing-${t.id}`;
  if (t.found === null || !at || t.hidden !== null || archive.printed.some((p) => p.id === id)) return null;
  const waited = v.w.events[t.left]!.year >= v.from;
  const slot = t.state === 'held' ? 'riddle.house' : t.place === null ? 'riddle.common' : 'riddle.stands';
  return {
    id, kind: 'riddle', topic: 'object', score: waited ? 5.4 : 5.2, roots: [t.found], thread: null, version: null, thing: t.id, waited, families: [], people: at.person === null ? [] : [at.person],
    write: (d, ctx) => {
      const vars: Vars = { ...at.vars, ...sizeVars(v, t.id), short: shortOf(v, t) };
      d.cite({ kind: 'event', event: t.found! });
      if (at.person !== null) d.cite({ kind: 'person', person: at.person });
      const head = d.say('riddle.head', vars, true), open = d.say(slot, vars, true);
      if (!head || !open) return null;
      d.add(open);
      d.add(d.say('riddle.lost', vars, true), d.say('riddle.tried', vars, true));
      const p = ctx.speakers(() => true, id);
      d.add(p ? d.say('quote.riddle', { ...vars, ...speakerVars(v, p) }, true) : null, d.say('riddle.close', vars, true));
      return { head, deck: null };
    },
  };
}

/** Everything a line about this object may need. */
export function loreVars(v: Village, t: Thing, c: Claim, root: TrueEvent): Vars {
  const l = c.lore!, base = claimVars(v, c, root), w = v.w;
  const one = c.who?.person !== undefined, tp = l.turn?.who?.person, sex = tp === undefined ? null : w.people[tp]!.sex;
  return {
    ...base,
    // A family cannot bend down and pick something up. One of them did.
    ...(one ? {} : { a: c.who?.family === undefined ? 'somebody' : `one of the ${familyName(v, c.who.family)} family`, ahe: 'they', ahim: 'them', ahis: 'their' }),
    short: shortOf(v, t), use: t.use === null || moodOf(v, t.id, l.reading) !== 'use' ? undefined : objectKind(t.kind)!.uses[t.use],
    t: figure(v, l.turn?.who), tfam: tp === undefined ? undefined : familyName(v, w.people[tp]!.family), the: sex === null ? undefined : sex === 'f' ? 'she' : 'he', thim: sex === null ? undefined : sex === 'f' ? 'her' : 'him',
    // Left where it was found, it was never brought home.
    home: root.data['then'] === 'left' ? undefined : 'home',
    ...sizeVars(v, t.id), it: t.hidden !== null || absent(v, t) ? undefined : 'it',
    // Blamed for a sickness that was over before it was found. The village has not noticed, and is not told.
    blow: l.brought ? `${blowName(l.brought.act)}${l.brought.year >= v.from && l.brought.year > root.year ? ` of year ${l.brought.year}` : ''}` : undefined, mate: l.mate ? readingVars(v, l.mate.thing, l.mate.reading)['name'] : undefined,
    they: l.mate && [t, w.things[l.mate.thing]!].every((x) => x.hidden === null && !absent(v, x)) ? 'they' : undefined,
  };
}

function writeThing(v: Village, d: Draft, ctx: Context, t: Thing, b: Belief, customs: Custom[], doings: TrueEvent[], before: Printed | undefined): { head: string; deck: string | null } | null {
  const c = b.version.claim, l = c.lore!, root = b.root, fresh = root.year >= v.from, mood = moodOf(v, t.id, l.reading);
  const slot = `thing.${t.kind}`, own = `${slot}.${l.reading}`, vars = loreVars(v, t, c, root);
  const known = standing(v, root) === 'known', away = absent(v, t), looks = away ? 'thing.looked' : 'thing.looks';
  const custom = customs.find((x) => x.begun >= v.from && x.ended === null) ?? customs.find((x) => x.ended === null);
  const mv: Vars = custom ? customVars(v, custom, vars['name'] ?? undefined) : {};
  d.cite({ kind: 'belief', version: b.version.id });

  // The headline goes to whatever is newest.
  const turned = l.turn !== null && l.turn.year >= v.from ? `thing.turnhead.${l.turn.how}` : null;
  const newMarvel = c.marvel !== null && before?.lore?.marvel !== c.marvel, newCustom = custom !== undefined && custom.begun >= v.from && !fresh;
  const opts: [string, Vars][] = [];
  if (newCustom) opts.push([`rule.${custom.moral.kind}.head`, mv]);
  // Nobody can feel how warm it is once it is at the bottom of the sea.
  if (newMarvel && !(away && NOW.has(c.marvel!))) opts.push([`marvel.${c.marvel}.head`, vars]);
  if (turned && !fresh) opts.push([turned, vars]);
  opts.push([`${own}.${fresh ? 'fresh' : 'old'}`, vars]);
  if (turned && fresh) opts.push([turned, vars]);
  opts.push([fresh ? 'thing.fresh.head' : 'thing.old.head', vars], ['thing.old.head', vars]);
  const heads: string[] = [];
  for (const [k, x] of opts) if (heads.length < (ctx.lead ? 2 : 1)) { const h = d.say(k, x, true); if (h) heads.push(h); }
  const head = heads[0] ?? d.say('thing.old.head', vars);
  if (!head) return null;

  const lead = ctx.lead;
  const tale = c.marvel ? d.say(`marvel.${c.marvel}.tell`, vars, true) : null;
  const tell = d.say(`${own}.tell`, vars, true);
  if (fresh) {
    const why = root.data['why'];
    const how = (known ? d.say(`thing.how.${why}`, vars, true) : null) ?? d.say(vars['place'] ? 'thing.how.any' : 'thing.how.nowhere', vars);
    d.add(how, d.say(`${slot}.look`, vars, true) ?? d.say(looks, vars));
    d.add(tell ?? d.say('thing.still', vars, true), tale, known ? d.say(`thing.then.${root.data['then']}`, vars, true) : null);
  } else {
    d.add(d.say('thing.old.open', vars, true) ?? d.say('old.found.tell', vars), d.say(looks, vars, true));
    d.add(tale, tell ?? (tale ? null : d.say('thing.still', vars)));
  }

  // What has happened with it since.
  let told = 0;
  const picked = doings.filter((e) => !ctx.taken.has(e.id) && !doings.some((x) => x.type === e.type && x.data['how'] === e.data['how'] && x.id > e.id))
    .sort((x, y) => y.weight - x.weight || y.id - x.id).slice(0, lead ? 3 : 2).sort((x, y) => x.id - y.id);
  // A broken thing can end in a feud, and that belongs to its story. Everything is told in the order it happened.
  const run: TrueEvent[] = [];
  for (const e of picked) { ctx.use(e); run.push(e); }
  for (const e of picked) for (const x of chainOf(v, e, ctx.taken, { before: 0, after: 1 }).after) if (x.data['thing'] === undefined && x.year - e.year < 40) { ctx.use(x); run.push(x); }
  run.sort((x, y) => x.id - y.id);
  const lines = run.map((e, i): Line => {
    const p = e.who[0]?.person;
    let s = e.type === 'thing-woke' ? d.say(`${slot}.woke`, { when: whenOf(v, e), p: mark(p!) }, true) : null;
    if (s) d.cite({ kind: 'event', event: e.id }); else s = sayEvent(v, d, e, run[i - 1], i > 0);
    if (s && e.type === 'thing-quarrel') s += ` ${d.say(e.data['won'] ? 'ev.thing-won' : 'ev.thing-lost', {
      ...sizeVars(v, t.id), name: thingCalled(v, t.id), claimant: mark(p!), keeper: mark(e.who[1]!.person), claimanthere: living(v, p!), keeperstill: where(v, t)?.person === e.who[1]!.person && t.hidden === null ? mark(e.who[1]!.person) : undefined,
    }) ?? ''}`;
    if (s && e.data['thing'] !== undefined) told++;
    return s;
  });
  d.add(...lines);
  // Beyond that a story has room for only so much more. What it leaves out can wait for the next one.
  let room = lead ? 4 : fresh ? 2 : 3 - Math.min(2, told);
  const more = (when: unknown, key: string, x: Vars = vars): string | null => { if (!when || room <= 0) return null; const s = d.say(key, x, true); if (s) room--; return s; };
  // The last turn, when it is told differently from what is on record, or long past.
  const twice = fresh && known && l.turn?.how === root.data['then'];
  const end = more(l.turn && !twice && !picked.some((e) => e.year >= l.turn!.year), `thing.turn.${l.turn?.how}`);
  const place = where(v, t), stays = place && !(fresh && known && told === 0 && ['given', 'left'].includes(String(root.data['then'])));
  d.add(more(l.mate && before?.lore?.mate !== true, `thing.mate.${l.mate?.bond}`), more(l.brought && before?.lore?.brought !== true, `thing.brought.${l.brought?.good ? 'good' : 'bad'}`), end);
  if (place?.person != null) d.cite({ kind: 'person', person: place.person });
  const used = more(vars['use'] && place && t.hidden === null, 'thing.used');
  const now = more(stays, place?.key ?? '', { ...vars, ...place?.vars });
  if (custom) {
    d.cite({ kind: 'custom', custom: custom.id });
    d.add(d.say(`rule.${custom.moral.kind}.keep`, mv, true) ?? d.say('rule.kept', mv), custom.begun >= v.from && (lead || told === 0) ? d.say(custom.kind === 'holiday' ? ['rule.begins-feast', 'rule.begins'] : 'rule.begins', mv) : null);
  }
  // The story goes on in the present tense, whatever has become of the thing. Say so, once.
  const thrown = fresh && known && told === 0 && ['buried', 'sunk'].includes(String(root.data['then']));
  d.add(now ?? (away && !thrown ? d.say('thing.now.gone', vars) : null), used);

  const r = rivalOf(b);
  if (r && (lead || told < 2 || r.how === 'reading')) d.add(sayRival(v, d, ctx.speakers, r, vars));
  const p = ctx.speakers(() => true, `thing${t.id}`);
  const said = p ? (away ? null : d.say(`${slot}.quote`, { ...vars, ...speakerVars(v, p) }, true)) ?? d.say(`quote.thing.${away ? 'gone' : mood}`, { ...vars, ...speakerVars(v, p) }) : null;
  // A new find is news, even of a thing that was in these pages once under another name.
  const back = before && !fresh ? d.say('link.same', { oldyear: String(before.year), oldhead: before.headline }) : null;
  if (lead) { d.add(said); d.add(back, d.say('close.thing', vars)); }
  else d.add(said, back ?? (told === 0 ? d.say('close.thing', vars) : null));
  return { head, deck: heads[1] ?? null };
}
const SEASON = ['spring', 'summer', 'autumn', 'winter'];
const whenOf = (v: Village, e: TrueEvent): string => (e.year === v.year ? `this ${SEASON[e.season]}` : `in the ${SEASON[e.season]} of year ${e.year}`);

function sayRival(v: Village, d: Draft, speakers: Speakers, r: NonNullable<ReturnType<typeof rivalOf>>, vars: Vars): string | null {
  const c = r.version.claim, p = speakers((x) => x.memory.some((m) => m.version === r.version.id), 'thing-rival');
  const text = d.say(`thing.rival.${r.how}`, { ...vars, ...readingVars(v, c.lore!.thing, c.lore!.reading, 'r'), ra: figure(v, c.who), ...holder(v, p) }, true);
  if (text) d.cite({ kind: 'belief', version: r.version.id });
  return text;
}
const holder = (v: Village, p: Person | null | undefined): Vars => (p ? { r: mark(p.id), rage: String(v.year - p.born), rfam: familyName(v, p.family) } : {});

// ---------- small print ----------

/** How an object that nobody speaks of truly ended, for a hint that gives nothing away. */
function trace(v: Village, t: Thing): string {
  const last = v.w.events[t.last ?? t.found!]!;
  return last.type === 'thing-end' ? String(last.data['how']) : t.state;
}

/** Notes on the things no story here is about, and on those nobody can explain any more. */
export function thingNotes(v: Village, d: Draft, desk: Desk, stories: Story[]): Line[] {
  const printed = new Set(stories.map((s) => s.id)), old = desk.archive.printed;
  const opts: { s: number; line: () => Line }[] = [];
  for (const t of v.w.things) {
    const id = `thing-${t.id}`;
    if (printed.has(id)) continue;
    const b = storyOfThing(v, t.id), last = old.filter((p) => p.id === id && p.lore).at(-1), at = where(v, t);
    const left = v.w.events[t.left]!, waited = left.year >= v.from ? 3 : 0, s = waited + hash(v.w.seed, v.year, id) / 4294967296;
    const foundat = left.place === null ? undefined : v.w.places[left.place]!.name;
    if (b) {
      const c = b.version.claim, vars = loreVars(v, t, c, b.root);
      opts.push({ s: s + 1, line: () => { d.cite({ kind: 'belief', version: b.version.id }); return d.say(`thing.note.${absent(v, t) ? 'gone' : t.hidden !== null ? 'hidden' : moodOf(v, t.id, c.lore!.reading)}`, vars, true); } });
    } else if (t.found === null) opts.push({ s: waited > 0 ? 3 : s - 0.5, line: () => { d.cite({ kind: 'year', year: v.year }); return d.say('thing.nothing', { foundat }, true); } });
    else if (at && t.hidden === null) {
      opts.push({ s: s + 0.9, line: () => {
        d.cite(at.person === null ? { kind: 'event', event: t.found! } : { kind: 'person', person: at.person });
        return d.say(`thing.unexplained${t.state === 'held' ? '' : t.place === null ? '-common' : '-stands'}`, { ...at.vars, ...sizeVars(v, t.id), short: shortOf(v, t) }, true);
      } });
    } else if (waited > 0) {
      // Left since the last number, found, talked of and forgotten. Its looks are what the player will know it by.
      opts.push({ s: s + 0.9, line: () => { const end = v.w.events[t.last ?? t.found!]!; d.cite({ kind: 'event', event: end.type === 'thing-end' ? end.id : t.found! }); return d.say('thing.echo', { foundat, short: shortOf(v, t) }, true); } });
    } else if (last && !v.w.customs.some((c) => c.ended === null && c.moral.thing === t.id)) {
      opts.push({ s: s + 0.6, line: () => { d.cite({ kind: 'year', year: last.year }); return d.say('thing.oldpage', { name: last.lore!.name, oldyear: String(last.year) }, true); } });
    } else opts.push({ s, line: () => { const end = v.w.events[t.last ?? t.found!]!; d.cite({ kind: 'event', event: end.type === 'thing-end' ? end.id : t.found! }); return (hash(v.w.seed, v.year, id, 'hint') % 3 > 0 ? d.say(`thing.trace.${trace(v, t)}`, { foundat }, true) : null) ?? d.say('thing.saying', { foundat }, true); } });
  }
  const out: Line[] = [];
  for (const o of opts.sort((a, b) => b.s - a.s)) { if (out.length === 3) break; const x = o.line(); if (x) out.push(x); }
  return out;
}

/** What is not settled about an object: what it is, or where it has gone. */
export function thingQuestions(v: Village, d: Draft, speakers: Speakers, add: (s: number, source: { kind: 'belief'; version: Id }, line: () => Line, id: string) => void): void {
  for (const t of v.w.things) {
    const b = storyOfThing(v, t.id);
    if (!b || b.share < 0.08) continue;
    const c = b.version.claim, l = c.lore!, r = rivalOf(b), source = { kind: 'belief' as const, version: b.version.id }, vars = readingVars(v, t.id, l.reading);
    if (t.hidden !== null) add(2.9, source, () => d.say('unsettled.thing-stolen', vars, true), `thing-${t.id}`);
    else if (r?.how === 'reading' && r.n >= v.adults.length * 0.08) {
      add(2.5, source, () => d.say('unsettled.thing', { ...vars, ...readingVars(v, t.id, r.version.claim.lore!.reading, 'r'), ...holder(v, speakers((x) => x.memory.some((m) => m.version === r.version.id), 'thing-open')) }, true), `thing-${t.id}`);
    }
  }
}
