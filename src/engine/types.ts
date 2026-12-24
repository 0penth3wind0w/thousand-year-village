import type { RngState } from './rng.ts';

/** Records refer to each other by id. People, events, families and places use their array index. */
export type Id = number;
/** 0 spring, 1 summer, 2 autumn, 3 winter */
export type Season = 0 | 1 | 2 | 3;

export const TRAITS = [
  'bold', 'fearful', 'greedy', 'generous', 'proud', 'humble', 'wrathful', 'patient',
  'honest', 'sly', 'curious', 'pious', 'stern', 'boastful', 'forgetful', 'loyal', 'restless',
] as const;
export type Trait = (typeof TRAITS)[number];

export type WantKind =
  | 'land' | 'wealth' | 'love' | 'revenge' | 'lead' | 'children'
  | 'knowledge' | 'leave' | 'remembered' | 'peace';
export interface Want { kind: WantKind; person?: Id; since: number }

export type SecretKind =
  | 'fear' | 'love' | 'doubt' | 'saw' | 'hoard' | 'coward' | 'theft' | 'affair' | 'child' | 'murder';
/** `event` points to the true event behind the secret. */
export interface Secret { kind: SecretKind; person?: Id; event?: Id; place?: Id; /** A witness who has already been paid for silence. */ paid?: boolean }

export interface Grudge { against: Id; weight: number; event: Id; year: number; inheritedFrom?: Id }
/** Kept by the debtor. */
export interface Debt { to: Id; amount: number; event: Id; year: number; inheritedFrom?: Id }

/** What a person remembers of a story: one version per story thread. */
export interface Memory { version: Id; thread: Id; strength: number; year: number; witness?: boolean }

export interface Person {
  id: Id;
  name: string;
  /** 1 for the first bearer of a name, 2 for the second... */
  ord: number;
  sex: 'f' | 'm';
  born: number;
  died: number | null;
  /** Year the person left the island, if they did. */
  left: number | null;
  origin: 'founder' | 'born' | 'castaway' | 'returner';
  mother: Id | null;
  /** The true father. */
  father: Id | null;
  /** The father the village believes in. */
  reputedFather: Id | null;
  children: Id[];
  family: Id;
  household: Id;
  spouse: Id | null;
  likesSame: boolean;
  traits: [Trait, Trait, Trait];
  want: Want;
  secret: Secret;
  grudges: Grudge[];
  debts: Debt[];
  standing: number;
  /** Diseases survived. */
  immune: Id[];
  memory: Memory[];
}

export interface Family {
  id: Id; name: string; founder: Id; parent: Id | null; founded: number; ended: number | null;
  /** Threads the family tells as its own. */
  lore: Memory[];
}

export interface Item { id: Id; name: string; maker: Id; made: number; event: Id; /** Set when this is something the player left. */ thing?: Id }

/**
 * Something the player left, as it truly is. `held` is in a house, `common` belongs to everyone,
 * `lying`, `buried` and `sunk` wait to be found, `gone` no longer exists.
 */
export type ThingState = 'lying' | 'held' | 'common' | 'buried' | 'sunk' | 'gone';
export interface Thing {
  id: Id;
  /** Which object, from `objects.ts`. */
  kind: string;
  /** The event of its being left, its latest find, and the event that moved or ended it. */
  left: Id; found: Id | null; last: Id | null;
  state: ThingState;
  /** Where it lies or stands. Null when a house or the elder keeps it. */
  place: Id | null;
  /** The household that has it, when held. */
  holder: Id | null;
  /** Its story, once people tell one. */
  thread: Id | null;
  /** How its keepers understand it now, and what they use it for. */
  reading: string; use: number | null;
  works: boolean; copies: number;
  /** The unsolved theft that brought it where it is, while its keeper hides it. */
  hidden: Id | null;
  /** Year it was first found, and since when nobody has told its story. */
  since: number | null; silent: number | null;
  /** Year it was last stolen or quarreled over. */
  fought: number | null;
  /** Latest year anybody told its story, and how many years it was kept under each sort of reading. */
  heard: number | null; years: Record<'use' | 'awe' | 'dread' | 'delight', number>;
}

export interface Household {
  id: Id; family: Id; head: Id; members: Id[];
  food: number; plots: number; field: Id; items: Item[];
  /** 0 fed, 1 starving. Smoothed over seasons. */
  hunger: number;
}

export type PlaceKind = 'cove' | 'reef' | 'field' | 'wood' | 'spring' | 'hill' | 'marsh' | 'cliff' | 'stone';
export interface Place {
  id: Id; name: string; kind: PlaceKind;
  /** Plots for a field, stock ceiling for fishing grounds and woods. */
  size: number;
  /** Soil quality for a field, current stock share for fishing grounds and woods. */
  stock: number;
  event?: Id;
}

export type ConditionKind =
  | 'hunger' | 'plenty' | 'crowding' | 'cold-years' | 'warm-years' | 'land-shortage' | 'overfishing'
  | 'bare-woods' | 'trait' | 'want' | 'age' | 'chance-weather' | 'kinship' | 'law-of-the-elder' | 'poverty' | 'desire' | 'accident' | 'envy'
  | 'foul-water' | 'hard-winter' | 'worn-soil' | 'few-hands' | 'crowded-houses' | 'old-disease';
export type Cause =
  | { kind: 'event'; event: Id }
  | { kind: 'condition'; is: ConditionKind; person?: Id; trait?: Trait; want?: WantKind }
  | { kind: 'belief'; version: Id }
  | { kind: 'custom'; custom: Id }
  | { kind: 'input'; index: number };

export type Consequence =
  | { kind: 'event'; event: Id }
  | { kind: 'death'; person: Id }
  | { kind: 'grudge'; person: Id; against: Id }
  | { kind: 'grudge-ended'; person: Id; against: Id }
  | { kind: 'debt'; person: Id; to: Id; amount: number }
  | { kind: 'food'; household: Id; amount: number }
  | { kind: 'land'; household: Id; plots: number }
  | { kind: 'item'; household: Id; item: Id }
  | { kind: 'leader'; person: Id }
  | { kind: 'left'; person: Id }
  | { kind: 'arrived'; person: Id }
  | { kind: 'born'; person: Id }
  | { kind: 'family'; family: Id }
  | { kind: 'skill'; tech: string; gained: boolean }
  | { kind: 'custom'; custom: Id; active: boolean };

export type EventType =
  // land and weather
  | 'founding' | 'harvest-failure' | 'bounty' | 'famine' | 'famine-end' | 'storm' | 'boat-lost'
  | 'fish-gone' | 'woods-bare' | 'cold-turn' | 'warm-turn' | 'stores-spoiled'
  // rare but natural things people talk about for centuries
  | 'sign' | 'red-tide' | 'stranding' | 'landslide' | 'wildfire' | 'feat'
  // health and family
  | 'plague' | 'birth' | 'death' | 'marriage' | 'elopement' | 'adoption' | 'jilted' | 'inheritance'
  | 'inheritance-quarrel' | 'house-split' | 'family-end'
  // dealings
  | 'gift' | 'loan' | 'seizure' | 'theft' | 'false-accusation' | 'affair' | 'secret-out'
  | 'quarrel' | 'beating' | 'arson' | 'murder' | 'feud' | 'feud-end' | 'war' | 'reconciled' | 'rescue'
  | 'blackmail' | 'moved-stones' | 'plot' | 'turned-away'
  | 'fine' | 'exile' | 'execution' | 'pardon'
  | 'elder' | 'elder-contest' | 'elder-fall'
  // craft and movement
  | 'discovery' | 'lost-craft' | 'heirloom' | 'monument' | 'castaway' | 'return' | 'departure'
  | 'input'
  // what becomes of the things a player leaves (Stage 4)
  | 'find' | 'thing-woke' | 'thing-quarrel' | 'thing-given' | 'thing-copied' | 'thing-end'
  // customs (Stage 2)
  | 'custom' | 'custom-changed' | 'custom-end' | 'slander' | 'taboo-broken' | 'scapegoat' | 'defended' | 'schism' | 'religion' | 'feast-blood';

export interface Participant { person: Id; role: string }

/** What truly happened. Never edited by the memory system. */
export interface TrueEvent {
  id: Id; year: number; season: Season; type: EventType;
  who: Participant[];
  place: Id | null;
  causes: Cause[];
  consequences: Consequence[];
  data: Record<string, number | string>;
  /** 0 trivial, 4 notable, 10 village-shaking. */
  weight: number;
}

export interface Feud { a: Id; b: Id; event: Id; start: number; deaths: number; lastBlood: number; war: boolean }
export interface Craft { event: Id; knowers: Id[] }
export interface Disease { id: Id; name: string; event: Id }

/** An object left on the island. Unknown objects are logged and otherwise ignored. */
export interface PlayerInput { year: number; kind: 'object'; object: string; place?: Id }

// ---------- Beliefs (Stage 2) ----------

export type Act =
  | 'founded' | 'starved' | 'storm' | 'drowned' | 'plague' | 'failed-harvest' | 'stole' | 'killed' | 'burned'
  | 'fed' | 'saved' | 'wed' | 'betrayed' | 'banished' | 'put-to-death' | 'spared' | 'warred' | 'made-peace' | 'taught'
  | 'raised-stone' | 'arrived' | 'left' | 'overthrew' | 'split' | 'seized' | 'hoarded' | 'abandoned' | 'broke-taboo' | 'blamed'
  | 'sign' | 'ashore' | 'feat' | 'buried'
  // something the player left
  | 'found'
  // only ever reached by a turnabout
  | 'sacrificed' | 'martyred' | 'guarded' | 'took-for-poor';
export interface Figure { person?: Id; family?: Id }
export type Deed =
  | 'stole-food' | 'shed-blood' | 'broke-oath' | 'turned-away-guest' | 'fouled-spring' | 'cursed' | 'hid-food'
  | 'shared-food' | 'made-peace' | 'saved-life' | 'crossed-taboo' | 'burned-house' | 'left-to-drown' | 'took-land' | 'gave-craft' | 'omen'
  // endings that families invent for one of their own
  | 'nursed' | 'gave-self' | 'stood-watch'
  // a strange object, brought into the village before a disaster or before its end
  | 'woke-thing' | 'raised-thing';
export interface Because { deed: Deed; /** Empty for an omen. */ who: Figure; year: number | null; craft?: string; sign?: string; /** The object, and what it was taken for. */ thing?: Id; reading?: string }
export type MoralKind =
  | 'shun-place' | 'shun-food' | 'shun-family' | 'share-food' | 'punish-theft' | 'punish-blood' | 'forgive-debts'
  | 'honor' | 'remember' | 'bar-from-rule' | 'welcome-strangers' | 'keep-peace'
  | 'offering' | 'keep-fire' | 'close-doors' | 'wash' | 'unname' | 'shun-act' | 'empty-seat'
  // rules about a strange object
  | 'must-act' | 'thing-feast';
export interface Moral { kind: MoralKind; place?: Id; figure?: Figure; food?: string; /** The forbidden habit of a `shun-act`, the duty of a `must-act`, what is done at a `thing-feast`. */ act?: string; name?: string; thing?: Id }
/** The last thing that happened to an object, as its story tells it. */
export type TurnKind = 'woke' | 'stopped' | 'broke' | 'worn' | 'stolen' | 'quarrel' | 'given' | 'sunk' | 'buried' | 'burned' | 'grave' | 'lost' | 'copied' | 'back';
export interface Turn { how: TurnKind; who: Figure | null; year: number }
/** What a story says about an object: what it is, what became of it, and what it has been mixed up with. */
export interface Lore {
  thing: Id; reading: string; turn: Turn | null;
  mate: { thing: Id; reading: string; bond: 'pair' | 'foes' | 'parts' | 'kin' } | null;
  brought: { act: Act; thing: string | null; year: number; good: boolean } | null;
}
export interface Claim {
  act: Act;
  who: Figure | null;
  to: Figure | null;
  count: number | null;
  place: Id | null;
  because: Because | null;
  moral: Moral | null;
  /** Extra word for the act: a craft, a disease, a gift. */
  thing: string | null;
  /** The marvel the story has gained, if any. Marvels exist only in beliefs. */
  marvel: string | null;
  /** Only in stories about an object. */
  lore?: Lore;
}
export type Distortion = 'swap-name' | 'exaggerate' | 'moral' | 'merge' | 'blame' | 'marvel' | 'turnabout';
export type Why =
  | { kind: 'trait'; trait: Trait }
  | { kind: 'grudge'; against: Id; event: Id }
  | { kind: 'same-name'; other: Id }
  | { kind: 'ancestor'; ancestor: Id }
  | { kind: 'family'; person: Id }
  | { kind: 'fame'; person: Id }
  | { kind: 'age'; years: number }
  | { kind: 'shared-place'; place: Id }
  | { kind: 'shared-person'; person: Id }
  | { kind: 'same-kind' }
  | { kind: 'deserved' }
  | { kind: 'omen' }
  | { kind: 'forbidden-name'; custom: Id }
  | { kind: 'present-trouble'; event: Id }
  | { kind: 'happened'; event: Id }
  | { kind: 'same-years'; years: number };
/** A `sequel` is no distortion: something more happened, and the story now includes it. */
export interface Change { op: Distortion | 'sequel'; why: Why[] }
/** One unchangeable form of a story. Only changed retellings create a new one. */
export interface Version {
  id: Id;
  /** Empty for a first account; two entries after a merge. */
  parents: Id[];
  /** The true events behind the story. Never empty. */
  roots: Id[];
  /** Id of the first account of the story. */
  thread: Id;
  claim: Claim;
  teller: Id;
  year: number;
  change: Change | null;
  /** Number of distortions since the true event. */
  depth: number;
  /** Most living adults who ever held this exact version, and when. */
  peak: number; peakYear: number; peakShare: number;
  lastHeld: number;
}
export type CustomKind = 'holiday' | 'taboo' | 'law' | 'religion';
export interface Custom {
  id: Id; kind: CustomKind; moral: Moral; thread: Id;
  /** The version believed when the custom began, and the one that explains it now. */
  founding: Id; story: Id;
  begun: number; ended: number | null; event: Id;
  /** Earlier forms of the rule. A feast can change whom it honors. */
  was: { until: number; moral: Moral }[];
  season: Season; weak: number; breaches: number;
  /** Religion: the custom's member customs and its keeper. */
  parts: Id[]; keeper: Id | null;
  /** Latest known breach, until the village forgets it. */
  breach: Id | null;
}
export interface Tide { key: string; since: number }

export interface WorldState {
  engine: string;
  seed: number;
  rng: RngState;
  /** Next season to simulate. */
  year: number;
  season: Season;
  over: number | null;
  inputs: PlayerInput[];
  nextInput: number;
  /** Everything the player has left so far. */
  things: Thing[];
  island: string; village: string;
  tongue: { onsets: string[]; vowels: string[]; codas: string[] };
  names: Record<string, number>;
  places: Place[];
  people: Person[];
  alive: Id[];
  families: Family[];
  households: Record<number, Household>;
  nextHousehold: number; nextItem: number;
  /** Slow swing of the weather, -1 cold to 1 warm. */
  climate: number; climateEvent: Id | null; climateMark: number;
  elder: Id | null;
  feuds: Feud[];
  crafts: Record<string, Craft>;
  /** Crafts lost for now, with the event that lost them. */
  lostCrafts: Record<string, Id>;
  diseases: Disease[];
  /** Ongoing or recent troubles, used as causes. */
  famine: { event: Id; deaths: number } | null;
  lastFamine: Id | null; lastFailure: Id | null; lastStorm: Id | null; lastPlague: Id | null;
  lastBoat: Id | null; lastMonument: number;
  events: TrueEvent[];
  versions: Record<number, Version>;
  nextVersion: number;
  customs: Custom[];
  tides: Tide[];
  /** Events up to here have been turned into first accounts; `untold` waits for an ending. */
  toldUpTo: Id; untold: Id[];
  /** Population at the end of each year. */
  census: number[];
}
