import { emit } from './core.ts';
import { crimesAndViolence } from './systems/season.ts';
import { courtship, births, affairs, growUp } from './systems/family.ts';
import { claimLand, climate, eat, harvest, share, work } from './systems/land.ts';
import { mortality, outbreaks } from './systems/health.ts';
import { storms } from './systems/sea.ts';
import { arrivals, departures, discover, makeThings, teach } from './systems/making.ts';
import { politics } from './systems/politics.ts';
import { customs, hungerAndTaboo } from './memory/customs.ts';
import { firstAccounts, remember, tellStories } from './memory/spread.ts';
import { feuds, reconcile } from './systems/conflict.ts';
import { gossip, witnesses } from './systems/secrets.ts';
import { leaveThing, things } from './systems/things.ts';
import { wonders } from './systems/wonders.ts';
import { ENGINE_VERSION } from './core.ts';
import type { Season, WorldState } from './types.ts';

/** Advance one season. This is the only way time moves. */
export function stepSeason(w: WorldState): void {
  if (w.over !== null) return;
  if (w.engine !== ENGINE_VERSION) throw new Error(`State is from engine ${w.engine}, this is ${ENGINE_VERSION}`);
  let newcomer: ReturnType<typeof arrivals> = null;
  if (w.season === 0) {
    applyInputs(w);
    climate(w);
    claimLand(w);
    politics(w);
  }
  if (w.season === 1) newcomer = arrivals(w);
  storms(w);
  wonders(w);
  things(w);
  work(w, harvest(w));
  share(w);
  eat(w);
  outbreaks(w, newcomer);
  crimesAndViolence(w);
  hungerAndTaboo(w);
  if (w.season === 3) {
    witnesses(w); gossip(w); reconcile(w); feuds(w); affairs(w); courtship(w); births(w); mortality(w);
    discover(w); teach(w); makeThings(w); departures(w);
    firstAccounts(w); tellStories(w); remember(w); customs(w);
  }
  if (w.alive.length === 0) { w.over = w.year; w.census.push(0); return; }
  if (w.season === 3) {
    w.census.push(w.alive.length);
    w.year++; w.season = 0;
    growUp(w);
  } else w.season = (w.season + 1) as Season;
}

/** Player inputs are logged as true events. An object the engine knows then waits to be found. */
function applyInputs(w: WorldState): void {
  for (let i = w.inputs[w.nextInput]; i && i.year <= w.year; i = w.inputs[w.nextInput]) {
    leaveThing(w, i, emit(w, { type: 'input', weight: 5, place: i.place ?? null, causes: [{ kind: 'input', index: w.nextInput }], data: { object: i.object } }));
    w.nextInput++;
  }
}

/** Simulate until the end of `year`, or until nobody is left. */
export function runThrough(w: WorldState, year: number): WorldState {
  while (w.over === null && w.year <= year) stepSeason(w);
  return w;
}
