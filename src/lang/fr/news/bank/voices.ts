/** The eight voices: names, mottos and headings. The slots and their holes are those of `src/lang/en/news/bank/voices.ts`. */
import type { Bank } from '../../../../news/types.ts';

export const VOICES: Bank = {
  'paper.name@plain': [`Le Franc-Parler {de village}`],
  'paper.motto@plain': [`Paraît quand il y a quelque chose à dire`],
  'paper.price@plain': [`Prix : un œuf`],
  'paper.name@pious': [`Le Témoin {de faith}`],
  'paper.motto@pious': [`On nous l’a dit, et nous vous le disons`],
  'paper.price@pious': [`Prix : une offrande`],
  'kicker.lead': [`Ce dont tout le monde parle`],
  'kicker': [`Du village`],
  'kicker@pious': [
    `Comme on le raconte`,
    `À l’usage des fidèles`,
  ],
  'link.families': [`Les {linkfam} étaient déjà dans nos pages en l’an {oldyear} : « {oldhead} ». Il y a d’autres familles. Elles font moins de bruit.`],
  'close.blood': [`On baisse la voix {à place}, bien qu’il ne reste personne là-bas pour entendre.`],
  'rival.who': [`Du côté nord de la ruelle, dans la même histoire, on dit {ra}. Quelqu’un l’a gravé sur quelque chose, et donc ça reste.`],
  'close.custom': [`Alors on continue, et cela soutient pas mal de choses qui s’appuient dessus.`],
};
