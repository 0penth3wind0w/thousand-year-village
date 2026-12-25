/** Who changed a story, when and why; and how far a story is from what happened. */
import { BAD_DEEDS, GOOD_DEEDS, accountOf, DISASTER, sameFigure } from '../engine/memory/claims.ts';
import { readingOf } from '../engine/objects.ts';
import type { Claim, Id, TrueEvent, Version, Why } from '../engine/types.ts';
import { people as folk, num } from '../news/vars.ts';
import { mark, type Vars } from '../news/write.ts';
import { signName } from '../report/marvels.ts';
import { moralText } from '../report/tell.ts';
import { blowName, thingName } from '../report/things.ts';
import { brief, traitText } from '../report/words.ts';
import { MARVELS, TURNED } from './bank/legends.ts';
import type { Line } from './types.ts';
import { inClaim, type Pen, type Slot, years } from './pen.ts';

/** From the first account to this version, along the main line of the story. */
export function chainOf(p: Pen, v: Version): Version[] {
  const out: Version[] = [];
  for (let x: Version | null = v; x; x = x.parents.length > 0 ? p.version(x.parents[0]!) : null) out.unshift(x);
  return out;
}

/** An event in a few words, with the people in it as marks. */
export const about = (p: Pen, id: Id): string | null => p.try(() => { const e = p.event(id); return p.marked(brief(p.w, e), e.who.map((x) => x.person), e); });

export const lesson = (p: Pen, v: Version): string | undefined => {
  const m = v.claim.moral;
  return m ? p.marked(moralText(p.w, m), m.figure?.person === undefined ? [] : [m.figure.person]) : undefined;
};

/** Somebody is still alive who was old enough at the time to know better. */
const witnessed = (p: Pen, v: Version, root: TrueEvent): boolean => p.w.people.some((x) => x.born <= root.year - 8 && (x.died ?? Infinity) >= v.year && (x.left ?? Infinity) >= v.year);

/** One retelling in one or two sentences. Null for a change nobody needs to hear about. */
export function step(p: Pen, v: Version): Line | null {
  const old = p.version(v.parents[0] ?? null)?.claim, c = v.claim, why = v.change?.why ?? [], root = p.event(v.roots[0]!);
  if (!old || !v.change || v.change.op === 'sequel') return null;
  const has = <K extends Why['kind']>(k: K): Extract<Why, { kind: K }> | undefined => why.find((x): x is Extract<Why, { kind: K }> => x.kind === k);
  const trait = has('trait')?.trait, who = p.who('t', v.teller, v.year), ago = v.year - root.year, g = has('grudge');
  const vars: Vars = {
    t: who['t'], tage: who['tage'], the: who['the'], thim: who['thim'], this: who['this'], y: String(v.year), years: ago > 1 ? years(ago) : undefined, trait: trait && traitText(trait),
    old: p.figure(old.who) ?? undefined, new: p.figure(c.who) ?? undefined, newhim: c.who?.person === undefined ? undefined : p.person(c.who.person).sex === 'f' ? 'her' : 'him',
    nobody: DISASTER.has(c.act) ? 'nobody' : undefined, disaster: DISASTER.has(c.act) ? 'disaster' : undefined, could: witnessed(p, v, root) ? undefined : 'could',
    n0: old.count === null ? undefined : num(old.count), n1: c.count === null ? undefined : num(c.count), moral: lesson(p, v), foe: g && mark(g.against), sore: (g && about(p, g.event)) ?? undefined,
  };
  const cite = { versions: [v, v.parents[0]!, ...v.parents.slice(1)], events: g ? [g.event] : [] };
  const say = (slot: Slot, more: Vars = {}): Line | null => p.say('retold', slot, { ...vars, ...more }, cite);
  switch (v.change.op) {
    case 'exaggerate': return say(trait === 'boastful' || trait === 'fearful' ? `step.exaggerate.${trait}` : 'step.exaggerate.age');
    case 'swap-name': {
      if (has('forbidden-name')) return say('step.swap.forbidden');
      if (old.to && c.who?.person !== undefined && c.who.person === old.to.person) return say('step.swap.reversed');
      const first = c.who?.person === undefined ? undefined : p.person(c.who.person).name;
      return say(has('ancestor') ? 'step.swap.ancestor' : has('same-name') ? 'step.swap.same-name' : 'step.swap.fame', { first, vain: why.some((x) => x.kind === 'trait' && x.trait === 'proud') ? 'proud' : 'boastful' });
    }
    case 'moral': return say(trait === 'pious' || trait === 'stern' || trait === 'generous' || trait === 'patient' || trait === 'fearful' ? `step.moral.${trait}` : 'step.moral.age');
    case 'marvel': {
      const more = { put: MARVELS[c.marvel!]![1] };
      return (trait === 'pious' || trait === 'fearful' || trait === 'boastful' ? say(`step.marvel.${trait}`, more) : null) ?? say('step.marvel.age', more);
    }
    case 'merge': {
      const other = p.version(v.parents[1] ?? null);
      if (c.lore) {
        if (c.lore.mate && !old.lore?.mate) return say('step.merge.mate', { mate: thingName(p.w, c.lore.mate.thing, c.lore.mate.reading) });
        return c.lore.brought ? say('step.merge.brought', { blow: blowName(c.lore.brought.act) }) : null;
      }
      const b = c.because;
      if (b && !old.because) {
        if (b.thing !== undefined) return say('step.merge.thing', { name: thingName(p.w, b.thing, b.reading!) });
        if (b.deed === 'omen') return say('step.merge.omen', { sign: signName(b.sign) });
        if (belongs(p, v)) return say('step.merge.right', { who: p.figure(b.who) });
        return say(GOOD_DEEDS.has(b.deed) ? 'step.merge.kind' : 'step.merge.crime', { who: p.figure(b.who) });
      }
      if (old.count !== null && c.count !== null && c.count > old.count) return say('step.merge.count');
      return other ? say('step.merge.any', { other: about(p, other.roots[0]!) }) : null;
    }
    case 'blame': {
      const now = c.lore ? c.lore.turn?.who : c.because && !sameFigure(c.because.who, old.because?.who ?? null) ? c.because.who : c.act === 'plague' && !sameFigure(c.to, old.to) ? c.to : c.who;
      const before = c.lore ? old.lore?.turn?.who : c.because ? (old.because?.deed === 'omen' ? null : old.because?.who) : c.act === 'plague' ? old.to : old.who;
      return say(before ? 'step.blame.moved' : 'step.blame.first', { new: p.figure(now) });
    }
    case 'turnabout': {
      if (c.lore) {
        const more = { gloss: readingOf(p.w.things[c.lore.thing]!.kind, c.lore.reading).gloss };
        const finds = p.life(c.lore.thing).filter((e) => e.type === 'find' && e.data['why'] !== 'visiting'), finder = old.who?.person, so = finder !== undefined && finds.some((e) => e.who[0]!.person === finder) ? '' : '-said';
        const line = trait ? say('step.turn.trait', more) : has('family') ? say(`step.turn.family${so}`, more) : g ? say(`step.turn.grudge${so}`, more) : say('step.turn.age', more);
        // It may become what it had been taken for before. Then the reader has to hear what it was in between.
        const seen = new Set([String(finds[0]?.data['reading']), ...chainOf(p, v).slice(0, -1).flatMap((x) => x.claim.lore?.reading ?? [])]);
        if (line && old.lore && old.lore.reading !== c.lore.reading && seen.has(c.lore.reading)) line.text += ` ${p.say('voice', 'step.turn.was', { was: readingOf(p.w.things[c.lore.thing]!.kind, old.lore.reading).gloss })!.text}`;
        return line;
      }
      const turn = DISASTER.has(c.act) ? TURNED['ended'] : TURNED[c.act], kin = has('ancestor')?.ancestor ?? has('family')?.person;
      return kin !== undefined ? say('step.turned.kin', { turn, person: mark(kin) }) : g ? say('step.turned.grudge', { turn }) : say('step.turned.age', { turn });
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
export const trueCount = (p: Pen, e: TrueEvent): string | null => { const n = accountOf(p.w, e)?.count; return n ? folk(n) : null; };
export { inClaim };
export type { Claim };
