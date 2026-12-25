/** The village's legends and customs, set right. As in `src/lang/en/finale/bank/legends.ts`. */
export const MARVELS: Readonly<Record<string, readonly [correction: string, put: string]>> = {
  'no-shadow': ['Il fait de l’ombre comme tout le monde.', 'l’ombre qui manquait'],
  'dreamed-first': ['Personne ne l’avait vu en rêve. Personne n’aurait su comment.', 'le rêve'],
};
export const LEGEND_LINES: Readonly<Record<string, readonly string[]>> = {};
/** What everybody did, in the past: after "à partir de l'an 322". */
export const RULES: Readonly<Record<string, string>> = { 'thing-feast': 'il y eut chaque année une fête, {name}' };
