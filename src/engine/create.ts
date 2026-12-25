import { bell, chance, int, pick, range, seedRng, shuffle } from './rng.ts';
import { ENGINE_VERSION, emit } from './core.ts';
import { makePerson, newFamily, newHousehold } from './people.ts';
import { makeTongue, newName, placeName } from './names.ts';
import type { Household, Person, PlaceKind, PlayerInput, WorldState } from './types.ts';

export const FOUNDERS = 20;
/** Why the founders came. Always natural, and a seed for the first legend. */
export const ORIGINS = ['wreck', 'war', 'banished', 'hunger', 'drifted', 'debt'] as const;

export function createWorld(seed: number, inputs: readonly PlayerInput[] = []): WorldState {
  const rng = seedRng(seed);
  const w: WorldState = {
    engine: ENGINE_VERSION, seed, rng, year: 1, season: 0, over: null,
    inputs: inputs.map((i) => ({ ...i })).sort((a, b) => a.year - b.year), nextInput: 0, things: [],
    island: '', village: '', tongue: makeTongue(rng), names: {}, places: [], people: [], alive: [], families: [],
    households: {}, nextHousehold: 0, nextItem: 0,
    climate: bell(rng) * 0.3, climateEvent: null, climateMark: 0, elder: null, feuds: [], crafts: {}, lostCrafts: {}, diseases: [],
    famine: null, lastFamine: null, lastFailure: null, lastStorm: null, lastPlague: null, lastBoat: null, lastMonument: -100,
    events: [], versions: {}, nextVersion: 0, customs: [], tides: [], toldUpTo: 0, untold: [], census: [],
  };
  w.island = newName(w, 'place').name;
  w.village = newName(w, 'place').name;
  makeIsland(w);
  settle(w);
  return w;
}

function makeIsland(w: WorldState): void {
  const used = new Set<string>();
  const add = (kind: PlaceKind, size: number, stock: number): void => {
    w.places.push({ id: w.places.length, name: placeName(w.rng, kind, used), kind, size, stock });
  };
  const richness = range(w.rng, 0.84, 1);
  for (let i = 0; i < 3; i++) add('field', Math.round(range(w.rng, 24, 32) * richness), range(w.rng, 0.85, 1.1));
  const grounds = int(w.rng, 3, 4);
  for (let i = 0; i < grounds; i++) add(i % 2 === 0 ? 'cove' : 'reef', Math.round((range(w.rng, 170, 230) * richness) / grounds), 1);
  const woods = int(w.rng, 1, 2);
  for (let i = 0; i < woods; i++) add('wood', Math.round(100 / woods), 1);
  add('spring', 0, 0);
  add('hill', 0, 0);
  for (const k of shuffle<PlaceKind>(w.rng, ['marsh', 'cliff', 'spring', 'hill']).slice(0, int(w.rng, 1, 3))) add(k, 0, 0);
}

function settle(w: WorldState): void {
  const fields = w.places.filter((p) => p.kind === 'field');
  const couples = 6;
  const everyone: Person[] = [];
  const houses: Household[] = [];
  for (let i = 0; i < couples; i++) {
    const family = newFamily(w, null, null);
    const field = fields[i % fields.length]!.id;
    const h = newHousehold(w, family, { id: w.people.length } as Person, 5, field);
    h.food = 7;
    houses.push(h);
    const a = makePerson(w, { sex: 'f', born: 1 - int(w.rng, 18, 28), family, household: h.id, origin: 'founder' });
    const b = makePerson(w, { sex: 'm', born: a.born - int(w.rng, -2, 7), family, household: h.id, origin: 'founder' });
    a.likesSame = false; b.likesSame = false;
    a.spouse = b.id; b.spouse = a.id;
    w.families[family]!.founder = chance(w.rng, 0.5) ? a.id : b.id;
    everyone.push(a, b);
  }
  // Six children and two grown singles make twenty.
  for (let i = 0; i < FOUNDERS - couples * 2; i++) {
    const h = houses[i % couples]!;
    if (i < 6) {
      const mother = everyone[(i % couples) * 2]!, father = everyone[(i % couples) * 2 + 1]!;
      const oldest = Math.max(1, 1 - Math.max(mother.born, father.born) - 17);
      everyone.push(makePerson(w, { sex: i % 2 === 0 ? 'f' : 'm', born: 1 - int(w.rng, 0, Math.min(10, oldest)), mother: mother.id, father: father.id, family: h.family, household: h.id, origin: 'founder' }));
    } else {
      everyone.push(makePerson(w, { sex: i % 2 === 0 ? 'f' : 'm', born: 1 - int(w.rng, 16, 26), family: h.family, household: h.id, origin: 'founder' }));
    }
  }
  const leader = pick(w.rng, everyone.filter((p) => 1 - p.born >= 22));
  leader.standing = 6;
  w.elder = leader.id;
  emit(w, {
    type: 'founding', weight: 10, place: pick(w.rng, w.places.filter((p) => p.kind === 'cove')).id,
    who: [[leader, 'leader'], ...everyone.filter((p) => p.id !== leader.id).map((p): [Person, string] => [p, 'founder'])],
    data: { origin: pick(w.rng, ORIGINS), count: FOUNDERS },
    effects: [{ kind: 'leader', person: leader.id }],
  });
}
