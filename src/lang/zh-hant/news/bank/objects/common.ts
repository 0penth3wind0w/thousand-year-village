/** Lines any object can use, as in English. No line here may say what an object really is. */
import type { Bank } from '../../../../../news/types.ts';

export const COMMON: Bank = {
  'thing.how.washing': [`{when}，{a}在{place}捶一件襯衣，伸手去拿石頭，拿到的卻不是石頭。{?stone}`],
  'thing.then.kept': [`{a}把它帶回家，在火邊給它留了個位子。那個位子本來是家裡某個人的。`],
  'ev.find-returned': [`{when}，{finder}到{keeper}家作客，一抬頭，就看見了{name}。{keeper}說那東西一直都在那裡。後來就不在了，因為原主來把它領了回去。`],
  'ev.thing-quarrel-turn': [`{when}，{claimant}提議，{name}應該每個月換一家放。{keeper}問，那從哪一家開始。關於這一點，{claimant}已經想好了。`],
  'ev.thing-lost': [`{keeper}聽{claimant}把話說完，請{他 claimant}坐，然後把{name}移到更高的一層架子上。{?shelf}`],
  'thing.brought.good': [`{blow}那一回，它幫了什麼忙，大家都知道。大家也謝它，只是謝得有點僵，像在謝一個出了錢的叔叔。`],
  'thing.turn.given': [`最後是{t}把它送給了全村。人人都誇{他 t}，只有後來得跟{他 t}一起過日子的人沒說話。`],
  'rule.thing-feast.head': [`為{name}熱鬧一天，再花一晚恢復`],
  'marvel.dreamed-first.head': [`{a}夢見它九次，然後動身去拿`],
};
