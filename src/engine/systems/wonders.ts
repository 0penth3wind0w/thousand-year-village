/** Rare, natural things that people talk about for centuries, and feats done to be talked about. */
import { adults, age, because, condition, emit, has, homes, isHere, knows, latest, person, placesOf, rnd, roll, trait, wants } from '../core.ts';
import { itemName } from '../names.ts';
import { chooseWant, kill } from '../people.ts';
import { int, pick, weighted } from '../rng.ts';
import type { Cause, Person, TrueEvent, WorldState } from '../types.ts';

export function wonders(w: WorldState): void {
  if (w.season === 1) redTide(w);
  if (w.season === 0) spoiledStores(w);
  if (w.season === 3) feats(w);
  if (w.season === 1 || w.season === 2) wildfire(w);
  landslide(w);
  if (latest(w, 25, 'sign', 'stranding') || !roll(w, 0.007)) return;
  if (roll(w, 0.5)) stranding(w); else sign(w);
}

const weather = (): Cause => condition('chance-weather');

function sign(w: WorldState): void {
  const what = pick(w.rng, ['comet', 'eclipse', 'glow', 'red-moon', 'old-bones']);
  const place = what === 'glow' ? pick(w.rng, placesOf(w, 'cove', 'reef')) : what === 'old-bones' ? pick(w.rng, placesOf(w, 'marsh', 'field')) : null;
  const finder = what === 'old-bones' ? pick(w.rng, adults(w)) : null;
  emit(w, { type: 'sign', weight: 3.7, place: place?.id ?? null, who: finder ? [[finder, 'finder']] : [], causes: [weather()], data: { what, nights: int(w.rng, 5, 30) } });
}

/** A dead whale is a winter's meat. An empty ship brings goods, and sometimes rats. */
function stranding(w: WorldState): void {
  const storm = latest(w, 1, 'storm');
  const place = pick(w.rng, placesOf(w, 'cove')).id, what = roll(w, 0.6) ? 'whale' : 'ship';
  emit(w, { type: 'stranding', weight: what === 'ship' ? 4.2 : 3.7, place, causes: storm ? because(storm.id) : [weather()], data: { what } });
  for (const h of homes(w)) if (what === 'whale') h.food += h.members.length * 0.35;
  if (what === 'ship') {
    const lucky = pick(w.rng, homes(w));
    lucky.items.push({ id: w.nextItem++, name: itemName(w.rng), maker: lucky.head, made: w.year, event: w.events.length - 1 });
  }
}

/** Poisonous blooms follow warm years. */
function redTide(w: WorldState): void {
  if (!roll(w, 0.003 + Math.max(0, w.climate) * 0.01)) return;
  const place = pick(w.rng, placesOf(w, 'cove', 'reef'));
  for (const p of placesOf(w, 'cove', 'reef')) p.stock *= p.id === place.id ? 0.45 : 0.75;
  emit(w, { type: 'red-tide', weight: 3.6, place: place.id, causes: w.climateEvent !== null && w.climate > 0 ? because(w.climateEvent) : [weather()] });
}

/** Rats come off ships; damp follows storms and rain. */
function spoiledStores(w: WorldState): void {
  const ship = latest(w, 3, 'stranding', 'castaway'), wet = latest(w, 1, 'storm', 'harvest-failure');
  const rats = ship !== null && (ship.type === 'castaway' || ship.data['what'] === 'ship');
  const damp = wet !== null && (wet.type === 'storm' || wet.data['how'] === 'rain');
  if (!roll(w, (0.003 + (rats ? 0.035 : 0) + (damp ? 0.03 : 0)) * (knows(w, 'jars') ? 0.4 : 1))) return;
  const what = rats && (!damp || roll(w, 0.5)) ? 'rats' : 'mould';
  for (const h of homes(w)) h.food *= 0.4 + rnd(w) * 0.35;
  emit(w, { type: 'stores-spoiled', weight: 3.6, causes: what === 'rats' ? because(ship!.id) : damp ? because(wet!.id) : [condition('hard-winter')], data: { what } });
}

function wildfire(w: WorldState): void {
  const dry = latest(w, 1, 'harvest-failure'), drought = dry?.data['how'] === 'drought';
  if (!roll(w, drought ? 0.05 : 0.0012)) return;
  const wood = pick(w.rng, placesOf(w, 'wood'));
  if (wood.stock < 0.25) return;
  wood.stock *= 0.35;
  emit(w, { type: 'wildfire', weight: 3.7, place: wood.id, causes: drought ? because(dry!.id) : [weather()] });
}

/** Stripped woods and hard rain bring hillsides down. */
function landslide(w: WorldState): void {
  const storm = latest(w, 0, 'storm');
  const slope = placesOf(w, 'cliff', 'hill');
  const bare = placesOf(w, 'wood').some((p) => p.stock < 0.35);
  if (slope.length === 0 || !roll(w, storm && storm.season === w.season ? (bare ? 0.12 : 0.035) : 0.0004)) return;
  const field = pick(w.rng, placesOf(w, 'field'));
  field.stock = Math.max(0.45, field.stock * 0.75);
  const woods = latest(w, 60, 'woods-bare', 'wildfire');
  const ev = emit(w, {
    type: 'landslide', weight: 3.7, place: pick(w.rng, slope).id, causes: [...because(storm?.id), ...(bare ? because(woods?.id) : []), ...(storm ? [] : [weather()])], data: { field: field.name },
  });
  let deaths = 0;
  for (const p of adults(w)) if (deaths < 4 && w.alive.length > 35 && roll(w, 0.02)) { deaths++; ev.who.push({ person: p.id, role: 'dead' }); kill(w, p, 'accident', because(ev.id)); }
  ev.data['deaths'] = deaths;
  ev.weight += deaths * 0.7;
}

/** People who want to be remembered, or noticed by someone, do dangerous things. */
function feats(w: WorldState): void {
  if (latest(w, 8, 'feat')) return;
  const p = weighted(w.rng, adults(w), (x) => (age(w, x) > 45 || !isHere(x) || has(x, 'fearful') ? 0
    : (x.want.kind === 'remembered' ? 4 : x.want.kind === 'love' && x.want.person !== undefined ? 1 : 0) * (has(x, 'bold') ? 3 : has(x, 'boastful') || has(x, 'proud') ? 1.5 : 0.6)));
  if (!p || !roll(w, 0.02)) return;
  const kinds: [string, number | null][] = [['swim', null], ['row', pick(w.rng, placesOf(w, 'cove')).id], ['stone', pick(w.rng, placesOf(w, 'hill')).id]];
  for (const c of placesOf(w, 'cliff')) kinds.push(['climb', c.id]);
  for (const c of placesOf(w, 'marsh', 'hill')) kinds.push(['winter', c.id]);
  const [what, place] = pick(w.rng, kinds);
  const died = roll(w, what === 'stone' ? 0.06 : 0.22);
  const loved = p.want.kind === 'love' ? person(w, p.want.person!) : null;
  const ev: TrueEvent = emit(w, {
    type: 'feat', weight: died ? 4.4 : 4, place, who: [[p, 'hero'], ...(loved ? [[loved, 'loved'] as [Person, string]] : [])],
    causes: [...(loved ? [condition('desire', p)] : wants(p, 'remembered')), ...trait(p, 'bold', 'boastful', 'proud')], data: { what, died: died ? 1 : 0 },
  });
  if (died) { kill(w, p, 'accident', because(ev.id)); return; }
  p.standing += 3;
  if (loved && loved.want.kind !== 'revenge' && loved.spouse === null) loved.want = { kind: 'love', person: p.id, since: w.year };
  else if (!loved) chooseWant(w, p);
}
