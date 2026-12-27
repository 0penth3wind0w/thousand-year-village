/** Names as they are stored, but for the few that are words. */
import { readingOf } from '../../engine/objects.ts';
import type { Trait } from '../../engine/types.ts';
import type { Byname, Names, NAMING } from '../language.ts';
import { respell } from '../respell.ts';

const ORDINALS = ['', '', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth', 'Eleventh', 'Twelfth'];
/** What people call each other when half the lane has the same surname. */
const BYNAMES = ['Red', 'Long', 'Little', 'Tall', 'Quick', 'Crooked', 'Barefoot', 'Loud', 'Left-Handed', 'Freckled', 'Whistling', 'Short', 'Squinting', 'Early', 'Humming', 'Big', 'Sandy', 'Lanky', 'Sleepy', 'Broad', 'Windy', 'Dusty', 'Upright', 'Gray'];
const NAMED: Record<(typeof NAMING)[number], string> = { wrathful: 'Hot', bold: 'Brave', generous: 'Kind', pious: 'Solemn', curious: 'Asking', proud: 'High', stern: 'Straight', sly: 'Smiling', restless: 'Walking', boastful: 'Shouting', greedy: 'Counting' };
const byname = (by: Byname): string => ('nth' in by ? BYNAMES[by.nth]! : (NAMED as Partial<Record<Trait, string>>)[by.trait]!);
const same = (name: string): string => name;
/** Small words and words for people: a sentence with one of these for a name is read wrongly. Hope and Stone may stay. */
const given = respell('One Five Seven Nine Ten None Some Same More Both This These Those There Here Him Her His Them Mine Are Was Were Has Have Had Did Done Dare Use Ate Nor Then Than For With Before Never '
  + 'Man Men Woman Women Son Dad Mum Kin Wife Live Lives Alive Born Sure Made Make Mere Sore Gone Take Give Gave Run Ran God Sir Madam Bad Sad Mad Red '
  + 'Like Given Second Behind Beside Aside Ashore Far Alone Awake Tired Late Later Fewer Lower Fine Nice Wide Thin Bare Kind Time Home Woke Taken Takes Moved Began Begin Begun Became Become '
  + 'Broke Broken Stayed Felt Named Find Stand Stole Stolen Liked Likes Makes Gives Saved Lived Won Fed Worn Rowed Shared Led Hid Chose Chosen');

export const names: Names = {
  full: (first, family, ord, by) => `${by ? `${byname(by)} ` : ''}${given(first)} ${family}${ord > 1 ? ` the ${ORDINALS[ord] ?? `${ord}th`}` : ''}`,
  given, family: same, place: same, village: same, island: same, sickness: same, item: same, food: same,
  reading: (kind, reading) => readingOf(kind, reading).name,
};
