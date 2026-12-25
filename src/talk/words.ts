/** Small words that both the profile and the request need. */
import { TOPIC, WANT } from './bank.ts';
import type { Card, Tie } from './card.ts';

/** One villager is visited in each century, so taking the lines in turn keeps them from coming back too soon. */
export const turn = <T>(lines: readonly T[], n: number): T => lines[n % lines.length]!;
export function avoided(c: Card): { profile: string; plain: string } {
  return turn(TOPIC[c.avoids.topic], c.avoids.way);
}
/** What somebody is to the villager, if they are kin. Names are whole and carry a number, so no two are the same. */
export const tieTo = (c: Card, name: string): Tie | null => c.kin.find((k) => k.name === name)?.tie ?? null;

/** What the villager wants, in the words that fit them. `{whom}` is still to be filled in. */
export function wanted(c: Card): { profile: string; plain: string } {
  const w = WANT[c.want.kind], way = c.avoids.way;
  if (c.want.whom && w.whom) return { profile: w.named ?? turn(w.profile, way), plain: w.whom };
  if (w.wed && c.kin.some((k) => k.tie === 'wife' || k.tie === 'husband')) return { profile: turn(w.wed.profile, way), plain: w.wed.plain };
  if (w.stranger && c.stranger) return { profile: turn(w.stranger.profile, way), plain: w.stranger.plain };
  if (w.elder && c.office === 'elder') return { profile: turn(w.elder, way), plain: 'To be a good elder, and to be left in peace now and then.' };
  return { profile: turn(w.profile, way), plain: w.plain };
}
