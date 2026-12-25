/** What an interview needs in English. */
import type { Talk } from '../../language.ts';
import type { Note } from '../../../talk/card.ts';
import { tell } from '../report/tell.ts';
import { openers, profileOf } from './profile.ts';
import { character } from './prompt.ts';

const NOTE: Record<Note, string> = { elder: 'the elder', editor: 'prints the paper', keeper: 'keeps the faith', oldest: 'the oldest' };
export const talk: Talk = {
  belief: tell,
  families: (a, b) => `${a} and ${b}`,
  faith: (keeper) => `it holds the older rules together${keeper === null ? '' : `, and ${keeper === 'you' ? 'you keep' : `${keeper.name} keeps`} it`}`,
  neighbor: (age, note) => `${age}${note === null ? '' : `, ${NOTE[note]}`}`,
  profile: profileOf, openers, character,
};
