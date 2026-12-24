/** What a story says, and how a true event becomes a first account. */
import { isHere, person } from '../core.ts';
import type { Act, Claim, Deed, Figure, Id, Moral, TrueEvent, Turn, TurnKind, Version, WorldState } from '../types.ts';

export const BAD: ReadonlySet<Act> = new Set<Act>(['stole', 'killed', 'burned', 'seized', 'betrayed', 'hoarded', 'abandoned', 'broke-taboo']);
export const GOOD: ReadonlySet<Act> = new Set<Act>(['fed', 'saved', 'taught', 'made-peace', 'founded', 'raised-stone', 'feat', 'martyred', 'guarded', 'took-for-poor', 'found']);
export const DISASTER: ReadonlySet<Act> = new Set<Act>(['starved', 'storm', 'drowned', 'plague', 'failed-harvest', 'buried']);
export const BAD_DEEDS: ReadonlySet<Deed> = new Set<Deed>(['stole-food', 'shed-blood', 'broke-oath', 'turned-away-guest', 'fouled-spring', 'cursed', 'hid-food', 'crossed-taboo', 'burned-house', 'left-to-drown', 'took-land', 'woke-thing']);

export const DEED_OF: Partial<Record<Act, Deed>> = {
  stole: 'stole-food', killed: 'shed-blood', burned: 'burned-house', seized: 'took-land', hoarded: 'hid-food', betrayed: 'broke-oath',
  abandoned: 'left-to-drown', 'broke-taboo': 'crossed-taboo', fed: 'shared-food', saved: 'saved-life', 'made-peace': 'made-peace', taught: 'gave-craft', guarded: 'shared-food', 'took-for-poor': 'shared-food',
};

const blank: Claim = { act: 'founded', who: null, to: null, count: null, place: null, because: null, moral: null, thing: null, marvel: null };
/** Deeds that end a trouble. An omen is neither good nor bad. */
export const GOOD_DEEDS: ReadonlySet<Deed> = new Set<Deed>(['shared-food', 'made-peace', 'saved-life', 'gave-craft', 'nursed', 'gave-self', 'stood-watch', 'raised-thing']);
const fig = (id: Id | null | undefined): Figure | null => (id === null || id === undefined ? null : { person: id });

/** The honest account of an event, as its witnesses would give it. Null if it makes no story. */
export function accountOf(w: WorldState, e: TrueEvent): Claim | null {
  const r = (role: string): Id | null => e.who.find((x) => x.role === role)?.person ?? null;
  const deaths = Number(e.data['deaths'] ?? 0);
  const c = (act: Act, rest: Partial<Claim>): Claim => ({ ...blank, act, place: e.place, ...rest });
  switch (e.type) {
    case 'founding': return c('founded', { who: fig(r('leader')), count: Number(e.data['count']), thing: String(e.data['origin']) });
    case 'famine': return deaths >= 3 ? c('starved', { count: deaths, place: null }) : null;
    case 'storm': return deaths >= 2 ? c('storm', { count: deaths }) : null;
    case 'boat-lost': return deaths >= 2 ? c('drowned', { who: fig(r('dead')), count: deaths }) : null;
    case 'plague': return deaths >= 4 ? c('plague', { count: deaths, to: fig(r('carrier')), thing: String(e.data['name']) }) : null;
    case 'harvest-failure': return e.weight >= 4 ? c('failed-harvest', { thing: String(e.data['how']) }) : null;
    case 'theft': return e.data['caught'] && e.weight >= 2 ? c('stole', { who: fig(r('thief')), to: fig(r('victim')), thing: String(e.data['what']), place: null }) : null;
    case 'false-accusation': return c('stole', { who: null, to: fig(r('accuser')), thing: String(e.data['what']), place: null });
    case 'murder': return c('killed', { who: e.data['hidden'] ? null : fig(r('killer')), to: fig(r('victim')) });
    case 'arson': return c('burned', { who: fig(r('aggressor')), to: fig(r('target')), place: null });
    case 'gift': return c('fed', { who: fig(r('giver')), to: fig(r('receiver')) });
    case 'defended': return c('saved', { who: fig(r('hero')), to: fig(r('saved')) });
    case 'rescue': return c('saved', { who: fig(r('hero')), to: fig(r('saved')) });
    case 'elopement': return c('wed', { who: fig(e.who[0]!.person), to: fig(e.who[1]!.person) });
    case 'execution': return c('put-to-death', { who: fig(r('elder')), to: fig(r('guilty')), thing: String(e.data['crime']) });
    case 'exile': return c('banished', { who: fig(r('elder')), to: fig(r('guilty')), thing: String(e.data['crime']) });
    case 'pardon': return c('spared', { who: fig(r('elder')), to: fig(r('guilty')), thing: String(e.data['crime']) });
    case 'war': return c('warred', { who: { family: person(w, r('side-a')!).family }, to: { family: person(w, r('side-b')!).family }, count: Math.max(1, deaths) });
    case 'feud-end': return r('peacemaker') !== null ? c('made-peace', { who: fig(r('peacemaker')), thing: `${e.data['a']} and ${e.data['b']}` }) : null;
    case 'discovery': return c('taught', { who: fig(r('finder')), thing: String(e.data['craft']) });
    case 'monument': return c('raised-stone', { who: fig(r('raiser')), thing: String(e.data['why']) });
    case 'castaway': return c('arrived', { who: fig(e.who[0]!.person), count: e.who.length });
    case 'return': return c('arrived', { who: fig(r('returner')), to: fig(r('parent')), count: 1 });
    case 'departure': return c('left', { who: fig(r('leaver')) });
    case 'elder-fall': return c('overthrew', { who: fig(r('rebel')), to: fig(r('elder')) });
    case 'house-split': return e.weight >= 3 ? c('split', { who: fig(r('founder')), thing: String(e.data['from']) }) : null;
    case 'seizure': return c('seized', { who: fig(r('lender')), to: fig(r('debtor')), thing: String(e.data['what']) });
    case 'secret-out': {
      const keeper = fig(r('keeper')), other = fig(r('other'));
      switch (e.data['secret']) {
        case 'murder': return c('killed', { who: keeper, to: other });
        case 'hoard': return c('hoarded', { who: keeper });
        case 'coward': return c('abandoned', { who: keeper, to: other });
        case 'affair': case 'child': return c('betrayed', { who: keeper, to: fig(person(w, keeper!.person!).spouse) });
        default: return null;
      }
    }
    case 'taboo-broken': return c('broke-taboo', { who: fig(r('breaker')) });
    case 'sign': return c('sign', { thing: String(e.data['what']) });
    case 'red-tide': return c('sign', { thing: 'red-sea' });
    case 'wildfire': return c('sign', { thing: 'fire' });
    case 'stranding': return c('ashore', { thing: String(e.data['what']) });
    case 'landslide': return deaths >= 1 ? c('buried', { count: deaths }) : null;
    case 'feat': return c('feat', { who: fig(r('hero')), to: fig(r('loved')), thing: `${e.data['what']}${e.data['died'] ? '-died' : ''}` });
    case 'moved-stones': return e.data['noticed'] ? c('seized', { who: fig(r('thief')), to: fig(r('victim')), thing: 'stones' }) : null;
    case 'find': {
      // Found again while people still tell of it: that is a sequel, not a new story.
      if (e.data['known']) return null;
      const then = String(e.data['then']);
      const turn: Turn | null = then === 'given' || then === 'buried' || then === 'sunk' ? { how: then, who: fig(r('finder')), year: e.year } : null;
      return c('found', { who: fig(r('finder')), lore: { thing: Number(e.data['thing']), reading: String(e.data['reading']), turn, mate: null, brought: null } });
    }
    case 'scapegoat': return c('blamed', { who: fig(r('blamed')), thing: String(e.data['for']) });
    default: return null;
  }
}

/** What an event adds to the story of an object people already tell about. */
export function turnOf(e: TrueEvent): Turn | null {
  const who = fig(e.who[0]?.person);
  if (e.data['thing'] === undefined) return null;
  switch (e.type) {
    case 'find': return e.data['known'] ? { how: 'back', who, year: e.year } : null;
    case 'theft': return { how: 'stolen', who: e.data['caught'] ? who : null, year: e.year };
    case 'thing-woke': case 'thing-quarrel': case 'thing-given': case 'thing-copied': return { how: String(e.data['how']) as TurnKind, who, year: e.year };
    case 'thing-end': return { how: String(e.data['how']) as TurnKind, who: ['stopped', 'worn'].includes(String(e.data['how'])) ? null : who, year: e.year };
    default: return null;
  }
}

/** Events the whole village saw or felt. */
export const PUBLIC: ReadonlySet<string> = new Set(['founding', 'famine', 'storm', 'boat-lost', 'plague', 'harvest-failure', 'war', 'execution', 'exile', 'elder-fall', 'scapegoat', 'defended', 'murder', 'castaway', 'monument', 'sign', 'red-tide', 'wildfire', 'stranding', 'landslide', 'feat']);

export const familyOf = (w: WorldState, f: Figure | null | undefined): Id | null =>
  !f ? null : f.family !== undefined ? f.family : f.person !== undefined ? person(w, f.person).family : null;
export const sameFigure = (a: Figure | null, b: Figure | null): boolean => a?.person === b?.person && a?.family === b?.family;
export const familyLives = (w: WorldState, id: Id | null): boolean => id !== null && w.families[id]!.ended === null && w.alive.some((x) => person(w, x).family === id);

/** Families a story speaks ill of. */
export function accused(w: WorldState, c: Claim): Id[] {
  const out: Id[] = [];
  const add = (f: Figure | null | undefined): void => { const id = familyOf(w, f); if (id !== null && !out.includes(id)) out.push(id); };
  if (BAD.has(c.act)) add(c.who);
  if (c.act === 'plague') add(c.to);
  if (c.because && BAD_DEEDS.has(c.because.deed)) add(c.because.who);
  if (c.lore?.turn && (c.lore.turn.how === 'broke' || c.lore.turn.how === 'stolen')) add(c.lore.turn.who);
  return out;
}

export const moralKey = (m: Moral): string => `${m.kind}|${m.place ?? ''}|${m.food ?? ''}|${m.figure?.person ?? ''}|${m.figure?.family ?? ''}|${m.act ?? ''}`;
export const rootYear = (w: WorldState, v: Version): number => w.events[v.roots[0]!]!.year;

/** Nobody was killed or saved in these, but people like to hear them. */
const CURIOUS: Partial<Record<Act, number>> = { sign: 0.33, ashore: 0.33, arrived: 0.33, left: 0.3, 'broke-taboo': 0.3, banished: 0.18, hoarded: 0.18, overthrew: 0.25, split: 0.4, found: 0.15 };

/** How gripping a story is, apart from who tells it. */
export function appeal(w: WorldState, v: Version): number {
  let weight = 0;
  for (const r of v.roots) weight = Math.max(weight, w.events[r]!.weight);
  const c = v.claim;
  // Old stories lose their grip, or nothing new would ever be told.
  const fresh = 1 / (1 + Math.max(0, w.year - rootYear(w, v) - 40) / 260);
  return (0.6 + Math.min(7, weight) * 0.14 + (c.moral ? 0.45 : 0) + (c.because ? 0.6 : 0) + (c.marvel ? 0.45 : 0) + (c.who?.person !== undefined && (BAD.has(c.act) || GOOD.has(c.act)) ? 0.4 : 0) + (CURIOUS[c.act] ?? 0) + Math.min(0.5, (c.count ?? 0) / 120) + (c.lore ? (c.lore.turn ? 0.2 : 0) + (c.lore.mate ? 0.3 : 0) + (c.lore.brought ? 0.45 : 0) : 0) + Math.min(0.5, v.depth * 0.12)) * fresh;
}
export const inStory = (w: WorldState, family: Id, c: Claim): boolean =>
  familyOf(w, c.who) === family || familyOf(w, c.to) === family || familyOf(w, c.because?.who) === family;
export const hereNow = (w: WorldState, f: Figure | null): boolean => f?.person !== undefined && isHere(person(w, f.person));
