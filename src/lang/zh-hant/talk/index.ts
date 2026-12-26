/** What an interview needs in Traditional Chinese. */
import type { Note } from '../../../talk/card.ts';
import type { Talk } from '../../language.ts';
import { house } from '../report/nouns.ts';
import { tell } from '../report/tell.ts';
import { openers, profileOf } from './profile.ts';
import { character } from './prompt.ts';

const NOTE: Record<Note, string> = { elder: '村裡的頭人', editor: '印報紙的人', keeper: '守著信仰的人', oldest: '村裡年紀最大的人' };
export const talk: Talk = {
  belief: tell,
  families: (a, b) => `${house(a)}和${house(b)}`,
  faith: (keeper) => `老規矩都靠它串在一起，${keeper === null ? '目前沒有人守著它' : keeper === 'you' ? '守著它的人是你' : `守著它的人是${keeper.name}`}`,
  neighbor: (age, note) => `${age}歲${note === null ? '' : `，${NOTE[note]}`}`,
  profile: profileOf, openers, character,
};
