import { ENGINE_VERSION } from './core.ts';
import { createWorld } from './create.ts';
import { stepSeason } from './step.ts';
import type { PlayerInput, WorldState } from './types.ts';

export const save = (w: WorldState): string => JSON.stringify(w);

export function load(text: string): WorldState {
  const w = JSON.parse(text) as WorldState;
  if (w.engine !== ENGINE_VERSION) throw new Error(`Save is from engine ${w.engine}; this is ${ENGINE_VERSION}`);
  return w;
}

/** Everything needed to live a game again: a few hundred characters instead of millions. */
interface Recipe { engine: string; seed: number; inputs: PlayerInput[]; year: number; season: number }

export const saveRecipe = (w: WorldState): string =>
  JSON.stringify({ engine: w.engine, seed: w.seed, inputs: w.inputs, year: w.year, season: w.season } satisfies Recipe);

/** The engine version a save needs, so the game can load that build before replaying. */
export const engineOf = (text: string): string => (JSON.parse(text) as Recipe).engine;

/** Rebuild a saved game by running it again from its seed and inputs. */
export function replay(text: string): WorldState {
  const r = JSON.parse(text) as Recipe;
  if (r.engine !== ENGINE_VERSION) throw new Error(`Save is from engine ${r.engine}; this is ${ENGINE_VERSION}`);
  const w = createWorld(r.seed, r.inputs);
  while (w.over === null && (w.year < r.year || (w.year === r.year && w.season < r.season))) stepSeason(w);
  return w;
}

/** Add an input to a run in progress. It must not be in the past. */
export function addInput(w: WorldState, input: PlayerInput): void {
  if (input.year < w.year || (input.year === w.year && w.season !== 0)) throw new Error(`Year ${input.year} has already passed`);
  w.inputs.push({ ...input });
  w.inputs.sort((a, b) => a.year - b.year);
}
