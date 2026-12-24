/** The only source of chance. State is four 32-bit integers (sfc32) kept in WorldState. */
export type RngState = [number, number, number, number];

export function seedRng(seed: number): RngState {
  // splitmix32 spreads nearby seeds far apart.
  let s = seed | 0;
  const next = (): number => {
    s = (s + 0x9e3779b9) | 0;
    let t = s ^ (s >>> 16);
    t = Math.imul(t, 0x21f0aaad);
    t ^= t >>> 15;
    t = Math.imul(t, 0x735a2d97);
    return (t ^ (t >>> 15)) >>> 0;
  };
  const state: RngState = [next(), next(), next(), next()];
  for (let i = 0; i < 12; i++) random(state);
  return state;
}

/** Uniform in [0, 1). */
export function random(s: RngState): number {
  const a = s[0], b = s[1], c = s[2], d = s[3];
  const t = (((a + b) | 0) + d) | 0;
  s[3] = (d + 1) >>> 0;
  s[0] = (b ^ (b >>> 9)) >>> 0;
  s[1] = (c + (c << 3)) >>> 0;
  s[2] = (((c << 21) | (c >>> 11)) + t) >>> 0;
  return (t >>> 0) / 4294967296;
}

export const chance = (s: RngState, p: number): boolean => random(s) < p;

/** Integer in [lo, hi], inclusive. */
export const int = (s: RngState, lo: number, hi: number): number =>
  lo + Math.floor(random(s) * (hi - lo + 1));

export const range = (s: RngState, lo: number, hi: number): number => lo + random(s) * (hi - lo);

/** Bell-shaped value around 0, between -1 and 1. */
export const bell = (s: RngState): number => (random(s) + random(s) + random(s)) / 1.5 - 1;

export function pick<T>(s: RngState, items: readonly T[]): T {
  if (items.length === 0) throw new Error('pick from empty list');
  return items[Math.floor(random(s) * items.length)] as T;
}

/** Choose by weight. Returns null when nothing has a positive weight. */
export function weighted<T>(s: RngState, items: readonly T[], weight: (item: T) => number): T | null {
  const weights = items.map((i) => Math.max(0, weight(i)));
  let total = 0;
  for (const w of weights) total += w;
  if (!(total > 0)) return null;
  let roll = random(s) * total;
  let last: T | null = null;
  for (let i = 0; i < items.length; i++) {
    if (weights[i]! <= 0) continue;
    last = items[i]!;
    roll -= weights[i]!;
    if (roll < 0) return last;
  }
  return last;
}

export function shuffle<T>(s: RngState, items: readonly T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random(s) * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}
