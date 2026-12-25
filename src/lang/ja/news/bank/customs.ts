/** Rules, feasts and faiths. The slots and their holes are those of `src/lang/en/news/bank/customs.ts`. */
import type { Bank } from '../../../../news/types.ts';

export const CUSTOMS: Bank = {
  'rule.honor.head': [`{fig}の日、働く者なし`],
  'rule.changed': [`もとは{custom}だった。{when}、それが{next}になった。腰掛けは同じで、ご馳走もだいたい同じである。年寄りは今も名前を呼び間違える。`],
  'rule.begins-feast': [`{champion}はそのための日がほしかった。別の誰かは、樽を開ける口実がほしかった。{when}に話がまとまり、{custom}ができた。`],
  'rule.honor.keep': [`この日は誰も働かず、日の暮れるころには誰もがくたびれている。犬たちは冬の半ばから楽しみにしている。`],
  'rule.honor.notice': [
    `{fig}の祭りには、一品ずつ持ち寄ること。去年が蕪だった家は、別のものを。`,
    `{fig}の日の太鼓は直った。叩く人にも、よく話しておいた。`,
  ],
};
