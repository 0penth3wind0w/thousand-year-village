/** Names as they are stored. */
import { readingOf } from '../../engine/objects.ts';
import type { Trait } from '../../engine/types.ts';
import type { Byname, Names, NAMING } from '../language.ts';

const ORDINALS = ['', '', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth', 'Eleventh', 'Twelfth'];
/** What people call each other when half the lane has the same surname. */
const BYNAMES = ['Red', 'Long', 'Little', 'Tall', 'Quick', 'Crooked', 'Barefoot', 'Loud', 'Left-Handed', 'Freckled', 'Whistling', 'Short', 'Squinting', 'Early', 'Humming', 'Big', 'Sandy', 'Lanky', 'Sleepy', 'Broad', 'Windy', 'Dusty', 'Upright', 'Gray'];
const NAMED: Record<(typeof NAMING)[number], string> = { wrathful: 'Hot', bold: 'Brave', generous: 'Kind', pious: 'Solemn', curious: 'Asking', proud: 'High', stern: 'Straight', sly: 'Smiling', restless: 'Walking', boastful: 'Shouting', greedy: 'Counting' };
const byname = (by: Byname): string => ('nth' in by ? BYNAMES[by.nth]! : (NAMED as Partial<Record<Trait, string>>)[by.trait]!);
const same = (name: string): string => name;

export const names: Names = {
  full: (given, family, ord, by) => `${by ? `${byname(by)} ` : ''}${given} ${family}${ord > 1 ? ` the ${ORDINALS[ord] ?? `${ord}th`}` : ''}`,
  given: same, family: same, place: same, village: same, island: same, sickness: same, item: same, food: same,
  reading: (kind, reading) => readingOf(kind, reading).name,
};
