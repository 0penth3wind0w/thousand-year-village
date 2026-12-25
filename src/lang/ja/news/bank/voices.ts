/** The eight voices: names, mottos and headings. The slots and their holes are those of `src/lang/en/news/bank/voices.ts`. */
import type { Bank } from '../../../../news/types.ts';

export const VOICES: Bank = {
  'paper.name@plain': [`{village}ありのまま新聞`],
  'paper.motto@plain': [`言うことのあるときに出ます`],
  'paper.price@plain': [`お代は卵一個`],
  'paper.name@pious': [`{faith}のあかし`],
  'paper.motto@pious': [`聞いたとおりに、お伝えする`],
  'paper.price@pious': [`お代はお供えで`],
  'kicker.lead': [`村じゅうの話`],
  'kicker': [`村より`],
  'kicker@pious': [
    `語られるままに`,
    `信じる人々へ`,
  ],
  'link.families': [`{linkfam}家は{oldyear}年にも本紙に出ている。『{oldhead}』。家はほかにもある。ほかの家は、もっと静かである。`],
  'close.blood': [`{place}へ行くと、今も皆が声をひそめる。聞いている者はもういないのだが。`],
  'rival.who': [`路地の北側では、同じ話に出てくる名が{ra}である。何かに彫ってしまったので、もう直せない。`],
  'close.custom': [`そういうわけで、続いている。これに寄りかかっているものが、ずいぶんあるのだ。`],
};
