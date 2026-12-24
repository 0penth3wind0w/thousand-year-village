/** Wording for the things a player leaves: what truly happened to them, and what is said of them. */
import { objectKind, readingOf, type Reading } from '../engine/objects.ts';
import type { Claim, Figure, Id, TrueEvent, TurnKind, WorldState } from '../engine/types.ts';
import { full, num, place, role } from './words.ts';

export const readingAs = (w: WorldState, thing: Id, key: string): Reading => readingOf(w.things[thing]!.kind, key);
/** What the village calls it, for people who read it that way. */
export const thingName = (w: WorldState, thing: Id, key: string): string => `the ${readingAs(w, thing, key).name}`;
/** The modern name. For the true record only. */
export const trueName = (w: WorldState, thing: Id): string => objectKind(w.things[thing]!.kind)!.name;
const theTrue = (w: WorldState, thing: Id): string => trueName(w, thing).replace(/^an? /, 'the ');

const ERRANDS: Record<string, string> = {
  water: 'fetching water', washing: 'washing clothes', plough: 'ploughing', hoeing: 'hoeing', tide: 'walking the tide line', net: 'pulling in a net', visit: 'paying their respects', firewood: 'gathering firewood', goat: 'looking for a goat',
  shortcut: 'taking a shortcut', mussels: 'picking mussels', reeds: 'cutting reeds', stuck: 'pulling their own foot out of the mud', eggs: 'collecting eggs', dare: 'climbing for a dare', playing: 'playing', digging: 'digging', rafters: 'clearing out the rafters', visiting: 'visiting',
};
export const errand = (why: unknown): string => ERRANDS[String(why)] ?? 'passing by';
const THEN: Record<string, string> = { kept: 'kept it', given: 'gave it to the elder', left: 'left it standing where it was', buried: 'buried it', sunk: 'threw it into the sea', returned: 'saw it returned to its owners' };

/** One plain sentence about a true event in the life of an object. */
export function describeThing(w: WorldState, e: TrueEvent): string {
  const id = Number(e.data['thing']), it = theTrue(w, id), r = readingAs(w, id, String(e.data['reading']));
  const n = (x: string): string => { const p = role(e, x); return p === null ? 'someone' : full(w, p, e); };
  const at = e.place === null ? '' : ` at ${place(w, e.place)}`;
  switch (e.type) {
    case 'find':
      if (e.data['why'] === 'visiting') return `${n('finder')} saw ${it} hidden in the house of ${n('keeper')}${e.data['then'] === 'returned' ? ', and it went back to its owners' : ''}.`;
      return `${n('finder')}, aged ${e.data['age']}, found ${e.data['again'] ? `${it} again` : trueName(w, id)}${at} while ${errand(e.data['why'])}, took it for ${r.gloss}, and ${THEN[String(e.data['then'])]}.`;
    case 'thing-woke': return `${it.replace('the', 'The')} did what it was made to do, in front of ${n('witness')}.`;
    case 'thing-quarrel': return `${n('claimant')} claimed ${it} from ${n('keeper')}${e.data['won'] ? ' and got it' : ' and did not get it'}.`;
    case 'thing-given': return `${n('giver')} gave ${it} to the whole village.`;
    case 'thing-copied': return `${n('maker')} made a copy of ${it}, which did nothing.`;
    default: switch (e.data['how']) {
      case 'stopped': return `${it.replace('the', 'The')} stopped working.`;
      case 'broke': return `${n('culprit')} broke ${it}.`;
      case 'worn': return `${it.replace('the', 'The')} finally fell apart.`;
      case 'lost': return `${n('loser')} lost ${it}${at}.`;
      case 'grave': return `${n('dead')} was buried with ${it}.`;
      case 'burned': return `${n('caster')} burned ${it}, sure that it had caused the deaths.`;
      case 'sunk': return `${n('caster')} threw ${it} into the sea, sure that it had caused the deaths.`;
      default: return `${n('caster')} buried ${it}, sure that it had caused the deaths.`;
    }
  }
}
/** For use after "because of". */
export function briefThing(w: WorldState, e: TrueEvent): string {
  const it = theTrue(w, Number(e.data['thing'])), y = `in year ${e.year}`;
  const n = (x: string): string => { const p = role(e, x); return p === null ? 'someone' : full(w, p, e); };
  switch (e.type) {
    case 'find': return `${n('finder')} finding ${it} ${y}`;
    case 'thing-woke': return `${it} working ${y}`;
    case 'thing-quarrel': return `${n('claimant')} and ${n('keeper')} quarreling over ${it} ${y}`;
    case 'thing-given': return `${it} going to the whole village ${y}`;
    case 'thing-copied': return `the copy of ${it} made ${y}`;
    default: return `the end of ${it} ${y}`;
  }
}

/** The last turn of an object's story, after its name. */
export function turnText(who: (f: Figure | null, unknown?: string) => string, how: TurnKind, f: Figure | null): string {
  const a = who(f, 'somebody');
  switch (how) {
    case 'woke': return `it stirred in front of ${a}`;
    case 'stopped': return 'it went quiet';
    case 'broke': return `${a} broke it`;
    case 'worn': return 'it fell apart, being old';
    case 'stolen': return f ? `${a} stole it` : 'it was stolen, and nobody knows by whom';
    case 'quarrel': return `${a} laid claim to it`;
    case 'given': return `${a} gave it to the whole village`;
    case 'sunk': return `${a} gave it to the sea`;
    case 'buried': return `${a} put it in the ground`;
    case 'burned': return `${a} burned it`;
    case 'grave': return `${a} took it into the grave`;
    case 'lost': return `${a} lost it`;
    case 'copied': return `${a} made another one out of wood`;
    case 'back': return `it was gone, and ${a} found it again`;
  }
}
const BOND: Record<string, string> = { pair: 'It is one of a pair with', foes: 'It cannot be kept in the same room as', parts: 'It is a piece of', kin: 'It is the parent of' };
const AFTER: Partial<Record<Claim['act'], string>> = { starved: 'the famine', storm: 'the storm', drowned: 'the drownings', plague: 'the sickness', 'failed-harvest': 'the bad harvest', buried: 'the landslide' };
export const blowName = (act: Claim['act']): string => AFTER[act] ?? 'the bad year';

export function tellFound(w: WorldState, c: Claim, who: (f: Figure | null, unknown?: string) => string): string {
  const l = c.lore!, r = readingAs(w, l.thing, l.reading);
  let s = c.marvel ? '' : `${who(c.who, 'somebody')} found the ${r.name}${c.place === null ? '' : ` at ${place(w, c.place)}`}. It is ${r.gloss}`;
  if (l.brought) s += `${s ? '. ' : ''}${l.brought.good ? `Then ${blowName(l.brought.act)} ended` : `Then came ${blowName(l.brought.act)}`}`;
  if (l.mate) s += `${s ? '. ' : ''}${BOND[l.mate.bond]} ${thingName(w, l.mate.thing, l.mate.reading)}`;
  if (l.turn) s += `${s ? '. ' : ''}In the end ${turnText(who, l.turn.how, l.turn.who)}`;
  return s;
}
export const yearsOn = (n: number): string => (n === 1 ? 'a year later' : `${num(n)} years later`);
