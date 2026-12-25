/**
 * What the village takes each object for: `READINGS.duck.floats` and so on, by the keys in `src/engine/objects.ts`. The name is
 * always written with exactly these words, because the finale looks for them in what was printed.
 */
export interface Reading { name: string; gloss: string; ban?: string; duty?: string; feast?: { name: string; act: string } }
export const READINGS: Readonly<Record<string, Readonly<Record<string, Reading>>>> = {};
