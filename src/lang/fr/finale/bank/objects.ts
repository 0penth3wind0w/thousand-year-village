/** What every object truly was, and a remark on each reading. As in `src/lang/en/finale/bank/objects.ts`. */
import type { ObjectTruth } from '../../../language.ts';

export const TRUTHS: Readonly<Record<string, ObjectTruth>> = {
  cube: {
    head: 'C’était un cube casse-tête.',
    what: ['On mélange les couleurs, puis on les remet en ordre. Cela prend dix secondes, ou le reste de la vie.', 'Il était en ordre quand vous l’avez laissé. Cela ne dure jamais.'],
    near: {
      families: 'Il y a bien six familles, et chacune a son mur. Certains les font toutes rentrer en dix secondes, et n’en sont pas plus heureux.',
      order: 'C’était en ordre, et quelqu’un y a touché. C’est exactement ce qui s’est passé, et ce qui se passe toujours.',
      quiet: 'C’est pour cela qu’on l’achète.',
      fields: 'Ce n’était le plan de rien du tout. Cela dit, c’est fait de petits carrés, et on se fâche volontiers pour des carrés.',
    },
    woke: 's’est remis en ordre sur une face', stays: 'Il n’est pas plus mélangé qu’avant.',
  },
};
