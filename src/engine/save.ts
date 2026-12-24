import { ENGINE_VERSION } from './core.ts';
import type { PlayerInput, WorldState } from './types.ts';

export const save = (w: WorldState): string => JSON.stringify(w);

export function load(text: string): WorldState {
  const w = JSON.parse(text) as WorldState;
  if (w.engine !== ENGINE_VERSION) throw new Error(`Save is from engine ${w.engine}; this is ${ENGINE_VERSION}`);
  return w;
}

/** Add an input to a run in progress. It must not be in the past. */
export function addInput(w: WorldState, input: PlayerInput): void {
  if (input.year < w.year || (input.year === w.year && w.season !== 0)) throw new Error(`Year ${input.year} has already passed`);
  w.inputs.push({ ...input });
  w.inputs.sort((a, b) => a.year - b.year);
}
