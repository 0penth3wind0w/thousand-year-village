/** Who changed a story, when and why; and how far a story is from what happened. */
import { BAD_DEEDS, GOOD_DEEDS, accountOf, DISASTER, sameFigure } from '../engine/memory/claims.ts';
import type { Claim, Id, TrueEvent, Version, Why } from '../engine/types.ts';
import type { Fact, Facts } from '../lang/facts.ts';
import { count, figure, only, person, year, years } from '../news/vars.ts';
import type { Line } from './types.ts';
import { inClaim, type Pen } from './pen.ts';

/** From the first account to this version, along the main line of the story. */
export function chainOf(p: Pen, v: Version): Version[] {
  const out: Version[] = [];
  for (let x: Version | null = v; x; x = x.parents.length > 0 ? p.version(x.parents[0]!) : null) out.unshift(x);
  return out;
}

/** An event in a few words, with the people in it as marks. */
export const about = (p: Pen, id: Id): string | null => p.try(() => p.L.report.brief(p.w, p.event(id)));

const lesson = (v: Version): Fact | undefined => { const moral = v.claim.moral; return moral ? { is: 'rule', moral, kind: null, reading: null } : undefined; };

/** Somebody is still alive who was old enough at the time to know better. */
const witnessed = (p: Pen, v: Version, root: TrueEvent): boolean => p.w.people.some((x) => x.born <= root.year - 8 && (x.died ?? Infinity) >= v.year && (x.left ?? Infinity) >= v.year);

const called = (p: Pen, thing: Id, reading: string): Fact => ({ is: 'reading', kind: p.w.things[thing]!.kind, reading });
/** One retelling in one or two sentences. Null for a change nobody needs to hear about. */
export function step(p: Pen, v: Version): Line | null {
  const old = p.version(v.parents[0] ?? null)?.claim, c = v.claim, why = v.change?.why ?? [], root = p.event(v.roots[0]!);
  if (!old || !v.change || v.change.op === 'sequel') return null;
  const has = <K extends Why['kind']>(k: K): Extract<Why, { kind: K }> | undefined => why.find((x): x is Extract<Why, { kind: K }> => x.kind === k);
  const trait = has('trait')?.trait, ago = v.year - root.year, g = has('grudge');
  const vars: Facts = {
    ...p.who('t', v.teller, v.year), y: year(v.year), years: ago > 1 ? years(ago) : undefined, trait: trait && { is: 'trait', trait }, old: figure(old.who), new: figure(c.who),
    nobody: only(true, DISASTER.has(c.act)), disaster: only(true, DISASTER.has(c.act)), could: only(true, !witnessed(p, v, root)),
    n0: old.count === null ? undefined : count(old.count), n1: c.count === null ? undefined : count(c.count), moral: lesson(v), foe: g && person(g.against), sore: (g && about(p, g.event)) ?? undefined,
  };
  const cite = { versions: [v, v.parents[0]!, ...v.parents.slice(1)], events: g ? [g.event] : [] };
  const say = (slot: string, more: Facts = {}): Line | null => p.say('retold', slot, { ...vars, ...more }, cite);
  switch (v.change.op) {
    case 'exaggerate': return say(trait === 'boastful' || trait === 'fearful' ? `step.exaggerate.${trait}` : 'step.exaggerate.age');
    case 'swap-name': {
      if (has('forbidden-name')) return say('step.swap.forbidden');
      if (old.to && c.who?.person !== undefined && c.who.person === old.to.person) return say('step.swap.reversed');
      const first: Fact | undefined = c.who?.person === undefined ? undefined : { is: 'given', name: p.person(c.who.person).name };
      return say(has('ancestor') ? 'step.swap.ancestor' : has('same-name') ? 'step.swap.same-name' : 'step.swap.fame', { first, vain: { is: 'trait', trait: why.some((x) => x.kind === 'trait' && x.trait === 'proud') ? 'proud' : 'boastful' } });
    }
    case 'moral': return say(trait === 'pious' || trait === 'stern' || trait === 'generous' || trait === 'patient' || trait === 'fearful' ? `step.moral.${trait}` : 'step.moral.age');
    case 'marvel': {
      const more: Facts = { put: { is: 'marvel', of: c.marvel! } };
      return (trait === 'pious' || trait === 'fearful' || trait === 'boastful' ? say(`step.marvel.${trait}`, more) : null) ?? say('step.marvel.age', more);
    }
    case 'merge': {
      const other = p.version(v.parents[1] ?? null);
      if (c.lore) {
        if (c.lore.mate && !old.lore?.mate) return say('step.merge.mate', { mate: called(p, c.lore.mate.thing, c.lore.mate.reading) });
        return c.lore.brought ? say('step.merge.brought', { blow: { is: 'disaster', act: c.lore.brought.act, year: null } }) : null;
      }
      const b = c.because;
      if (b && !old.because) {
        if (b.thing !== undefined) return say('step.merge.thing', { name: called(p, b.thing, b.reading!) });
        if (b.deed === 'omen') return say('step.merge.omen', { sign: { is: 'omen', of: b.sign ?? '' } });
        if (belongs(p, v)) return say('step.merge.right', { who: figure(b.who) });
        return say(GOOD_DEEDS.has(b.deed) ? 'step.merge.kind' : 'step.merge.crime', { who: figure(b.who) });
      }
      if (old.count !== null && c.count !== null && c.count > old.count) return say('step.merge.count');
      return other ? say('step.merge.any', { other: about(p, other.roots[0]!) }) : null;
    }
    case 'blame': {
      const now = c.lore ? c.lore.turn?.who : c.because && !sameFigure(c.because.who, old.because?.who ?? null) ? c.because.who : c.act === 'plague' && !sameFigure(c.to, old.to) ? c.to : c.who;
      const before = c.lore ? old.lore?.turn?.who : c.because ? (old.because?.deed === 'omen' ? null : old.because?.who) : c.act === 'plague' ? old.to : old.who;
      return say(before ? 'step.blame.moved' : 'step.blame.first', { new: figure(now) });
    }
    case 'turnabout': {
      if (c.lore) {
        const { kind } = p.w.things[c.lore.thing]!, more: Facts = { gloss: { is: 'gloss', kind, reading: c.lore.reading } };
        const finds = p.life(c.lore.thing).filter((e) => e.type === 'find' && e.data['why'] !== 'visiting'), finder = old.who?.person, so = finder !== undefined && finds.some((e) => e.who[0]!.person === finder) ? '' : '-said';
        const line = trait ? say('step.turn.trait', more) : has('family') ? say(`step.turn.family${so}`, more) : g ? say(`step.turn.grudge${so}`, more) : say('step.turn.age', more);
        // It may become what it had been taken for before. Then the reader has to hear what it was in between.
        const seen = new Set([String(finds[0]?.data['reading']), ...chainOf(p, v).slice(0, -1).flatMap((x) => x.claim.lore?.reading ?? [])]);
        if (line && old.lore && old.lore.reading !== c.lore.reading && seen.has(c.lore.reading)) p.append(line, p.say('voice', 'step.turn.was', { was: { is: 'gloss', kind, reading: old.lore.reading } })!);
        return line;
      }
      const turn: Fact = { is: 'turned', of: DISASTER.has(c.act) ? 'ended' : c.act }, kin = has('ancestor')?.ancestor ?? has('family')?.person;
      return kin !== undefined ? say('step.turned.kin', { turn, person: person(kin) }) : g ? say('step.turned.grudge', { turn }) : say('step.turned.age', { turn });
    }
  }
}

// ---------- how far it went ----------

export type Fault = 'turned' | 'marvel' | 'swap' | 'reversed' | 'nameless' | 'blame' | 'crime' | 'omen' | 'ended' | 'count';
/** The first account of an event, with whoever truly did it, also where the village never found out. */
function account(p: Pen, e: TrueEvent): (Claim & { known: boolean }) | null {
  const a = accountOf(p.w, e), did = e.type === 'false-accusation' ? 'thief' : e.type === 'murder' ? 'killer' : null;
  if (!a) return null;
  const x = a.who === null && did ? e.who.find((y) => y.role === did) : undefined;
  return { ...a, who: x ? { person: x.person } : a.who, known: !x };
}
/** The deed that was joined to this one truly led to it, and whoever is named did it. */
function belongs(p: Pen, v: Version): boolean {
  const b = v.claim.because, root = p.event(v.roots[0]!);
  return !!b && v.roots.slice(1).some((id) => root.causes.some((c) => c.kind === 'event' && c.event === id) && sameFigure(account(p, p.event(id))?.who ?? null, b.who));
}
/** Everything in this belief that did not happen, the worst first. A lesson is not a fault: nobody can check a lesson. */
export function faults(p: Pen, v: Version): Fault[] {
  const c = v.claim, root = p.event(v.roots[0]!), a = account(p, root);
  if (!a) return [];
  const out: Fault[] = [];
  if (c.act !== a.act) out.push('turned');
  if (c.marvel) out.push('marvel');
  if (c.act === a.act && !sameFigure(c.who, a.who) && !(DISASTER.has(c.act) && a.who === null)) {
    // Nobody ever knew: a story that leaves the name out is not wrong.
    if (c.who || a.known) out.push(!c.who ? 'nameless' : a.to && sameFigure(c.who, a.to) && sameFigure(c.to, a.who) ? 'reversed' : 'swap');
  } else if (c.act === 'plague' && c.to && !sameFigure(c.to, a.to)) out.push('blame');
  if (c.because && !belongs(p, v)) {
    if (c.because.deed === 'omen') out.push('omen');
    else out.push(GOOD_DEEDS.has(c.because.deed) ? 'ended' : c.because.year === null ? 'blame' : 'crime');
  }
  if (c.count !== null && a.count !== null && c.count !== a.count && !['feat', 'arrived'].includes(c.act)) out.push('count');
  return out;
}

/** What to say of a deed that became another one. Null where something else about the story says more. */
export function turnedTitle(p: Pen, v: Version): 'title.sacrificed' | null {
  const c = v.claim, root = p.event(v.roots[0]!);
  // A banishment under the sea is not a voyage.
  if (c.act === 'left' && c.marvel) return null;
  const nothing = c.act === 'took-for-poor' && root.type === 'false-accusation' && c.who?.person !== undefined && c.who.person !== trueWho(p, v);
  return (nothing ? 'title.took-nothing' : `title.${c.act}`) as 'title.sacrificed';
}
/** The person the story should have named, if it names somebody else or nobody. */
export const trueWho = (p: Pen, v: Version): Id | undefined => account(p, p.event(v.roots[0]!))?.who?.person;
/** People this belief speaks of who had no part in any of the events behind it. */
export function strangers(p: Pen, v: Version): { id: Id; bad: boolean }[] {
  const c = v.claim, there = new Set(v.roots.flatMap((e) => p.event(e).who.map((x) => x.person)));
  const bad = c.because && BAD_DEEDS.has(c.because.deed) ? c.because.who.person : c.act === 'plague' ? c.to?.person : ['killed', 'stole', 'burned', 'hoarded', 'betrayed', 'abandoned', 'seized'].includes(c.act) ? c.who?.person : undefined;
  return [...new Set([c.who, c.to, c.because?.who].flatMap((f) => (f?.person === undefined ? [] : [f.person])))].filter((id) => !there.has(id)).map((id) => ({ id, bad: id === bad }));
}
/** How many died, or came, in truth. */
export const trueCount = (p: Pen, e: TrueEvent): number | null => accountOf(p.w, e)?.count || null;
export { inClaim };
export type { Claim };
