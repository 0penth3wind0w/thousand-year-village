/** The eight voices: names, mottos and headings. The slots and their holes are those of `src/lang/en/news/bank/voices.ts`. */
import type { Bank } from '../../../../news/types.ts';

export const VOICES: Bank = {
  'paper.name@plain': [`{village}直話報`],
  'paper.motto@plain': [`有話才出刊`],
  'paper.price@plain': [`每份一顆蛋`],
  'paper.name@pious': [`{faith}見證`],
  'paper.motto@pious': [`別人告訴我們，我們告訴你`],
  'paper.price@pious': [`隨喜奉獻`],
  'kicker.lead': [`全村都在談的事`],
  'kicker': [`村裡消息`],
  'kicker@pious': [
    `照著講的記下`,
    `獻給信的人`,
  ],
  'link.families': [`{linkfam}家在{oldyear}年就上過本報：『{oldhead}』。村裡還有別家，只是比較安靜。`],
  'close.blood': [`到了{place}，大家還是會壓低聲音，雖然那裡已經沒有人在聽了。`],
  'rival.who': [`巷子北邊講的是同一個故事，裡面的名字卻是{ra}。有人已經把它刻在什麼東西上了，所以改不了。`],
  'close.custom': [`所以這件事還在做，也撐著不少靠在它身上的東西。`],
};
