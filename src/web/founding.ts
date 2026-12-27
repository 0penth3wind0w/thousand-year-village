/** Which village is founded next: any of them. Kept out of the engine, which gets the number and never knows where it is from. */

/** The largest number an address may ask for. */
export const LAST_SEED = 4294967295;
export function anySeed(taken: (seed: number) => boolean = () => false): number {
  const box = new Uint32Array(1);
  do crypto.getRandomValues(box); while (taken(box[0]!));
  return box[0]!;
}

const FIRST = 'village:first';
/** Longer than it takes a tab to see what another one has written down. */
const HOLD = 5000;
/**
 * The first village of a browser that has none. Two tabs opened in the same moment cannot read it from what the other one saves, since that arrives too
 * late, and would found two. So a tab says its number aloud for a few seconds, as the name of a lock, and whoever comes next takes that one.
 */
export async function firstSeed(): Promise<number> {
  const mine = anySeed();
  // Old browsers, and pages without https, have no locks. Then the two tabs found two villages, and nothing is lost.
  if (!('locks' in navigator)) return mine;
  try {
    return await navigator.locks.request(FIRST, async () => {
      const said = ((await navigator.locks.query()).held ?? []).map((x) => /^village:first:(\d+)$/.exec(x.name ?? '')?.[1]).find((x) => x !== undefined);
      if (said !== undefined) return Number(said);
      await new Promise<void>((held) => {
        navigator.locks.request(`${FIRST}:${mine}`, () => { held(); return new Promise<void>((r) => { setTimeout(r, HOLD); }); }).catch(() => { held(); });
      });
      return mine;
    });
  } catch { return mine; }
}
