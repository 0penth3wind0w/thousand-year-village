/** Rules, feasts and faiths. The slots and their holes are those of `src/lang/en/news/bank/customs.ts`. */
import type { Bank } from '../../../../news/types.ts';

export const CUSTOMS: Bank = {
  'rule.honor.head': [`C’est le jour {de fig}, et personne ne travaille`],
  'rule.changed': [
    `C’était autrefois {custom}. {when}, c’est devenu {next}, avec les mêmes bancs et à peu près la même tourte. Les vieux se trompent encore de nom.`,
  ],
  'rule.begins-feast': [
    `{champion} voulait un jour pour cela, et quelqu’un d’autre voulait une raison d’ouvrir le tonneau. On s’est entendu {when}, et ce fut {custom}.`,
  ],
  'rule.honor.keep': [`Ce jour-là, on se repose si bien que tout le monde est épuisé avant le soir. Les chiens y pensent dès le milieu de l’hiver.`],
  'rule.honor.notice': [
    `Fête {de fig} : apportez un plat. Si c’étaient des navets l’an dernier, apportez autre chose.`,
    `Pour le jour {de fig}, le tambour est réparé, et on a parlé à celui qui en joue.`,
  ],
};
