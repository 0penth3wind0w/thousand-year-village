/** What an interview needs in Japanese. */
import type { Note } from '../../../talk/card.ts';
import type { Talk } from '../../language.ts';
import { house } from '../report/nouns.ts';
import { tell } from '../report/tell.ts';
import { openers, profileOf } from './profile.ts';
import { character } from './prompt.ts';

const NOTE: Record<Note, string> = { elder: '村おさ', editor: '新聞を刷る人', keeper: '教えを守る人', oldest: '村でいちばんの年寄り' };
export const talk: Talk = {
  belief: tell,
  families: (a, b) => `${house(a)}と${house(b)}`,
  faith: (keeper) => `昔からの決まりを一つにまとめる教えで、${keeper === null ? '今は守る人がいない' : keeper === 'you' ? '守っているのはあなたである' : `守っているのは${keeper.name}である`}`,
  neighbor: (age, note) => `${age}歳${note === null ? '' : `、${NOTE[note]}`}`,
  profile: profileOf, openers, character,
};
