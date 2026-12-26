/** What an interview needs in French. */
import type { Note } from '../../../talk/card.ts';
import type { Talk } from '../../language.ts';
import { tell } from '../report/tell.ts';
import { elide, spaced, spacedAll } from '../words.ts';
import { openers, profileOf } from './profile.ts';
import { character } from './prompt.ts';

const NOTE: Record<Note, string> = { elder: 'à la tête du village', editor: 'imprime le journal', keeper: 'garde la foi', oldest: 'l’âge le plus avancé' };
export const talk: Talk = {
  belief: tell,
  families: (a, b) => `${a} et ${b}`,
  faith: (keeper) => `elle tient ensemble les vieilles règles${keeper === null ? '' : keeper === 'you' ? ', et c’est toi qui la gardes' : `, et c’est ${keeper.name} qui la garde`}`,
  neighbor: (age, note) => `${age}\u00a0ans${note === null ? '' : `, ${NOTE[note]}`}`,
  profile: (c) => {
    const p = profileOf(c);
    return spacedAll({ ...p, paragraphs: p.paragraphs.map(elide), stories: p.stories && { heading: elide(p.stories.heading), lines: p.stories.lines.map(elide) } });
  },
  openers: (c) => spacedAll(openers(c).map(elide)), character: (c) => spaced(elide(character(c))),
};
