/** Weather, harvests, fishing, stores and hunger. */
import {
  ADULT, adults, age, because, clamp, condition, customOf, emit, event, grown, has, homes, isAdult, knows, latest, living, membersOf, need,
  person, placesOf, roll, stores,
} from '../core.ts';
import { freePlots, kill } from '../people.ts';
import { bell, pick, shuffle, weighted } from '../rng.ts';
import type { Cause, Household, Person, Place, WorldState } from '../types.ts';

/** Slow swings of the climate shape whole generations. */
export function climate(w: WorldState): void {
  w.climate = clamp(w.climate * 0.985 + bell(w.rng) * 0.15, -1, 1);
  const mark = w.climate < -0.5 ? -1 : w.climate > 0.5 ? 1 : Math.abs(w.climate) < 0.15 ? 0 : w.climateMark;
  if (mark !== w.climateMark) {
    if (mark !== 0) {
      w.climateEvent = emit(w, { type: mark < 0 ? 'cold-turn' : 'warm-turn', weight: 4, causes: [condition('chance-weather')] }).id;
    } else w.climateEvent = null;
    w.climateMark = mark;
  }
}
const climateCause = (w: WorldState): Cause[] =>
  w.climateEvent !== null ? because(w.climateEvent) : [condition(w.climate < 0 ? 'cold-years' : 'chance-weather')];

const strength = (w: WorldState, p: Person): number => {
  const a = age(w, p);
  return a < 10 ? 0 : a < ADULT ? 0.4 : a < 62 ? 1 : 0.4;
};

/** A place no one may use because of a taboo. */
export const closed = (w: WorldState, place: Place): boolean =>
  customOf(w, 'shun-place', (c) => c.moral.place === place.id) !== null;

/** Foods that can become taboo, and the share of the catch lost with them. */
export const FOODS: Record<string, number> = { eels: 0.12, mussels: 0.18, 'gull eggs': 0.08, 'seal meat': 0.15, crabs: 0.12, herring: 0.3 };

const SEA_SEASON = [0.9, 1.2, 0.8, 0.45];

/** `weather` is this autumn's yield factor from `harvest`. */
export function work(w: WorldState, weather: number): void {
  const grounds = placesOf(w, 'cove', 'reef').filter((p) => !closed(w, p));
  const woods = placesOf(w, 'wood').filter((p) => !closed(w, p));
  const seaSkill = (1 + (knows(w, 'nets') ? 0.1 : 0) + (knows(w, 'traps') ? 0.06 : 0) + (knows(w, 'stars') ? 0.05 : 0))
    * (1 - Math.min(0.5, w.customs.reduce((sum, c) => sum + (c.ended === null && c.kind === 'taboo' && c.moral.kind === 'shun-food' ? FOODS[c.moral.food ?? ''] ?? 0 : 0), 0)));
  const woodSkill = 1 + (knows(w, 'acorns') ? 0.4 : 0) + (knows(w, 'goats') ? 0.5 : 0);
  const farming = w.season === 0 || w.season === 2;
  for (const h of homes(w)) {
    let labor = 0;
    for (const p of membersOf(w, h)) labor += strength(w, p);
    labor *= 1 - h.hunger * 0.4;
    const tilling = farming ? Math.min(labor * 0.65, h.plots * 0.45) : 0;
    if (w.season === 2 && h.plots > 0) harvestHouse(w, h, tilling, weather);
    let spare = labor - tilling;
    if (woods.length > 0) {
      const wood = woods[h.id % woods.length]!;
      const got = Math.min(spare * 0.2 * 0.13 * wood.stock * woodSkill, wood.size * wood.stock * 0.05);
      h.food += got; wood.stock -= got / Math.max(1, wood.size) * 0.4;
      spare *= 0.8;
    }
    if (grounds.length > 0) {
      const g = grounds[(h.id + w.year) % grounds.length]!;
      const got = Math.min(spare * 0.17 * SEA_SEASON[w.season]! * g.stock * seaSkill, g.size * g.stock * 0.3);
      h.food += got;
      g.stock -= got / g.size;
    }
  }
  regrow(w);
}

function harvestHouse(w: WorldState, h: Household, tilling: number, weather: number): void {
  const field = w.places[h.field]!;
  const worked = Math.min(1, tilling / (h.plots * 0.45));
  const skill = 1 + (knows(w, 'plough') ? 0.06 : 0) + (knows(w, 'terraces') ? 0.06 : 0);
  const spoiled = closed(w, field) ? 0.35 : 1;
  h.food += h.plots * 1.12 * field.stock * worked * skill * spoiled * weather;
}

/** Decide how good this autumn's harvest is. */
export function harvest(w: WorldState): number {
  if (w.season !== 2) return 1;
  const dry = bell(w.rng) * 0.62;
  let f = 1 + w.climate * 0.2 + dry;
  if (f < 1 && knows(w, 'ditches')) f += (1 - f) * 0.3;
  const yieldFactor = clamp(f, 0.25, 1.5);
  if (yieldFactor < 0.62) {
    const ev = emit(w, {
      type: 'harvest-failure', weight: yieldFactor < 0.45 ? 4 : 3, causes: climateCause(w),
      place: pick(w.rng, placesOf(w, 'field')).id,
      data: { how: w.climate < -0.25 ? 'frost' : pick(w.rng, ['drought', 'rain', 'blight']), share: Math.round(yieldFactor * 100) },
    });
    w.lastFailure = ev.id;
  } else if (yieldFactor > 1.42) {
    emit(w, { type: 'bounty', weight: 1.5, causes: [condition(w.climate > 0.2 ? 'warm-years' : 'chance-weather')] });
  }
  return yieldFactor;
}

function regrow(w: WorldState): void {
  for (const p of w.places) {
    if (p.kind === 'cove' || p.kind === 'reef') {
      const before = p.stock;
      p.stock = clamp(p.stock + 0.13 * p.stock * (1 - p.stock) + 0.002, 0.03, 1);
      if (before < 0.55 && w.season === 1 && roll(w, 0.1) && !recent(w, 'fish-gone', 60)) {
        // What was left of the shoals moves on, and takes years to come back.
        p.stock *= 0.4;
        emit(w, { type: 'fish-gone', weight: 3, place: p.id, causes: [condition('overfishing')] });
      }
    } else if (p.kind === 'wood') {
      p.stock = clamp(p.stock + 0.012 * (1 - p.stock) + 0.001, 0.05, 1);
      if (p.stock < 0.45 && w.season === 3 && roll(w, 0.08) && !recent(w, 'woods-bare', 90)) {
        p.stock *= 0.6;
        emit(w, { type: 'woods-bare', weight: 3, place: p.id, causes: [condition('crowding')] });
      }
    } else if (p.kind === 'field' && w.season === 2) {
      let used = 0;
      for (const h of homes(w)) if (h.field === p.id) used += h.plots;
      const share = used / p.size;
      const rest = 0.03 + (knows(w, 'manure') ? 0.012 : 0) + (knows(w, 'resting') ? 0.01 : 0);
      p.stock = clamp(p.stock + rest * (1.15 - p.stock) * 2 - share * 0.02, 0.45, 1.15);
    }
  }
}

export function recent(w: WorldState, type: string, years: number): boolean {
  for (let i = w.events.length - 1; i >= 0; i--) {
    const e = w.events[i]!;
    if (e.year < w.year - years) return false;
    if (e.type === type) return true;
  }
  return false;
}

/** Families claim unused plots when they need them. */
export function claimLand(w: WorldState): void {
  for (const h of shuffle(w.rng, homes(w))) {
    const target = Math.min(12, h.members.length * 0.9);
    if (h.plots >= target) { if (h.plots > h.members.length * 2 + 3) h.plots -= 1; continue; }
    if (freePlots(w, h.field) >= 1) { h.plots += 1; continue; }
    const other = placesOf(w, 'field').find((f) => freePlots(w, f.id) >= 3 && !closed(w, f));
    if (other && h.plots < 2) { h.field = other.id; h.plots = 2; }
  }
}

export function eat(w: WorldState): void {
  let hungry = 0, mouths = 0;
  for (const h of homes(w)) {
    const want = need(w, h) / 4;
    // A household running low eats less before it runs out.
    const left = want > 0 ? h.food / want : 9;
    const ration = left < 1.5 && w.season !== 2 ? 0.85 : 1;
    const ate = Math.min(h.food, want * ration);
    h.food -= ate;
    const short = want > 0 ? 1 - ate / want : 0;
    h.hunger = clamp(h.hunger * 0.5 + short * 0.55, 0, 1);
    if (h.hunger < 0.01) h.hunger = 0;
    hungry += h.hunger * h.members.length; mouths += h.members.length;
    if (w.season === 3) {
      const loss = 0.14 * (knows(w, 'salting') ? 0.6 : 1) * (knows(w, 'jars') ? 0.7 : 1);
      h.food = Math.min(h.food * (1 - loss), need(w, h) * 1.7);
    }
  }
  const level = mouths > 0 ? hungry / mouths : 0;
  if (!w.famine && level > 0.24) {
    const ev = emit(w, {
      type: 'famine', weight: 5,
      causes: famineCauses(w),
    });
    w.famine = { event: ev.id, deaths: 0 };
    w.lastFamine = ev.id;
  }
  starve(w);
  if (w.famine && level < 0.06) {
    const start = w.events[w.famine.event]!;
    start.data['deaths'] = w.famine.deaths;
    start.weight = Math.min(9.5, 3.5 + w.famine.deaths * 0.45);
    start.data['years'] = w.year - start.year + 1;
    w.famine = null;
  }
}
/** What really emptied the stores. Crowding is named only when nothing sharper explains it. */
function famineCauses(w: WorldState): Cause[] {
  const out: Cause[] = [];
  const add = (id: number | undefined): void => { out.push(...because(id)); };
  if (w.lastFailure !== null && w.year - event(w, w.lastFailure).year <= 2) add(w.lastFailure);
  add(latest(w, 1, 'stores-spoiled')?.id);
  add(latest(w, 1, 'red-tide')?.id);
  add(latest(w, 2, 'landslide', 'wildfire')?.id);
  if (w.lastStorm !== null && w.year - event(w, w.lastStorm).year <= 1) add(w.lastStorm);
  const sick = w.lastPlague !== null ? event(w, w.lastPlague) : null;
  if (sick && w.year - sick.year <= 2 && Number(sick.data['deaths']) > w.alive.length * 0.12) add(sick.id);
  add(latest(w, 2, 'war')?.id);
  for (const c of w.customs) {
    if (c.ended === null && (c.moral.kind === 'shun-place' || c.moral.kind === 'shun-food') && c.kind === 'taboo' && feeds(w, c.moral.place)) out.push({ kind: 'custom', custom: c.id });
  }
  if (out.length < 2) {
    add(latest(w, 12, 'fish-gone')?.id);
    const fields = placesOf(w, 'field').filter((f) => homes(w).some((h) => h.field === f.id && h.plots > 0));
    if (fields.length > 0 && fields.reduce((s, f) => s + f.stock, 0) / fields.length < 0.78) out.push(condition('worn-soil'));
    if (w.climateEvent !== null && w.climate < -0.3) add(w.climateEvent);
  }
  return out.length > 0 ? out : [condition('crowding')];
}
const feeds = (w: WorldState, place: number | undefined): boolean =>
  place === undefined || ['cove', 'reef', 'field', 'wood'].includes(w.places[place]!.kind);

function starve(w: WorldState): void {
  for (const p of living(w)) {
    const h = w.households[p.household];
    if (!h || h.hunger < 0.08) continue;
    const a = age(w, p);
    const frail = a < 5 ? 2.6 : a > 55 ? 2.2 : 1;
    if (!roll(w, h.hunger * h.hunger * 0.13 * frail)) continue;
    if (w.famine) w.famine.deaths++;
    kill(w, p, 'hunger', w.famine ? because(w.famine.event) : [condition('hunger', p)]);
  }
}

/** Kin and generous neighbours give; others lend. Loans become debts. */
export function share(w: WorldState): void {
  for (const h of shuffle(w.rng, homes(w))) {
    if (!w.households[h.id] || stores(w, h) >= 0.45 || grown(w, h).length === 0) continue;
    const head = person(w, h.head);
    const mustShare = customOf(w, 'share-food');
    const giver = weighted(w.rng, homes(w), (o) => {
      if (o.id === h.id || stores(w, o) < 2.2) return 0;
      const oh = person(w, o.head);
      if (oh.grudges.some((g) => g.against === head.id)) return 0;
      const kin = o.family === h.family || head.children.includes(oh.id) || oh.children.includes(head.id);
      return stores(w, o) * (kin ? 4 : 1) * (has(oh, 'generous') ? 2 : has(oh, 'greedy') ? 0.3 : 1) * (mustShare ? 2 : 1);
    });
    if (!giver) continue;
    const gh = person(w, giver.head);
    const amount = Math.min(giver.food * 0.25, need(w, h) / 4);
    if (amount < 0.2) continue;
    giver.food -= amount; h.food += amount;
    const kin = giver.family === h.family || head.children.includes(gh.id) || gh.children.includes(head.id);
    const free = kin || mustShare !== null || (has(gh, 'generous') && roll(w, 0.8)) || roll(w, 0.45);
    const why: Cause[] = [...(w.famine ? because(w.famine.event) : [condition('hunger', head)]),
      ...(mustShare ? [{ kind: 'custom', custom: mustShare.id } as Cause] : [])];
    if (free) {
      gh.standing += 0.1;
      // Feeding strangers in a famine is worth remembering; ordinary sharing is not recorded.
      if (w.famine && !kin && roll(w, 0.25)) {
        gh.standing += 1.5;
        emit(w, {
          type: 'gift', weight: 2.5, who: [[gh, 'giver'], [head, 'receiver']], effects: [{ kind: 'food', household: h.id, amount: Math.round(amount) }],
          causes: [...why, ...(has(gh, 'generous') ? [{ kind: 'condition', is: 'trait', person: gh.id, trait: 'generous' } as Cause] : [])],
        });
        head.grudges = head.grudges.filter((g) => g.against !== gh.id);
      }
    } else {
      const old = head.debts.find((d) => d.to === gh.id);
      if (old) { old.amount += amount; continue; }
      const ev = emit(w, {
        type: 'loan', weight: 0.6, who: [[gh, 'lender'], [head, 'borrower']], causes: why,
        effects: [{ kind: 'debt', person: head.id, to: gh.id, amount: Math.round(amount * 10) / 10 }],
      });
      head.debts.push({ to: gh.id, amount, event: ev.id, year: w.year });
    }
  }
}

/** People a boat would carry: grown, able, and not afraid of the sea. */
export function fishers(w: WorldState): Person[] {
  return adults(w).filter((p) => isAdult(w, p) && age(w, p) < 58
    && !(p.secret.kind === 'fear' && p.secret.place !== undefined && ['cove', 'reef'].includes(w.places[p.secret.place]!.kind)));
}
