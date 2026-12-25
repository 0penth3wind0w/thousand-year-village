/**
 * Every sentence of a villager's profile in Traditional Chinese, and the words that tell a language model how to sound.
 * `{n}` is the given name, `{他}` is 他 or 她. The reader and the model are both 你.
 */
import type { Trait, WantKind } from '../../../engine/types.ts';
import type { Voice } from '../../../news/types.ts';
import type { Topic } from '../../../talk/card.ts';
import type { Avoided, Want } from '../../../talk/words.ts';

/** What somebody is like by nature, after 天性：. */
export const NATURE: Record<Trait, string> = {
  bold: '大膽', fearful: '膽小', greedy: '貪心', generous: '大方', proud: '好強', humble: '謙虛', wrathful: '火氣大', patient: '有耐心', honest: '老實',
  sly: '精明', curious: '好奇', pious: '虔誠', stern: '嚴厲', boastful: '愛吹牛', forgetful: '健忘', loyal: '重情義', restless: '坐不住',
};
export const TRAIT: Partial<Record<Trait, { profile: readonly string[]; speech: string }>> = {
  bold: { profile: ['你還沒進門，{n}就問你來做什麼，然後站著等你回答。'], speech: '你有話直說，說完也不會再把話講得好聽一點。' },
  curious: { profile: ['{n}想知道你口袋裡有什麼，最好照順序一樣一樣拿出來。'], speech: '你會反問一件事，因為你也想知道。' },
  restless: { profile: ['{n}又把長凳搬到另一面牆邊了。上個月擺那邊比較好，下個月也會是那邊比較好。'], speech: '你老是往海那邊看，一句話還沒說完，下一句就來了。' },
};
export const WANT: Partial<Record<WantKind, Want>> = {
  leave: { profile: ['{n}想要的是一條船、一陣順風，還有沒人問{他}什麼時候回來。'], plain: '有一天能去看看海的另一邊有什麼' },
};
export const TOPIC: Partial<Record<Topic, readonly Avoided[]>> = {
  nights: [{ profile: '{n}說到「我這個人的毛病就是」，後半句不知怎麼變成了洋蔥。', plain: '你怪自己的那件事' }],
};
export const MOOD: Record<Voice, string> = {
  plain: '這是平常的一年，大家抱怨的也是平常的事。', pious: '村裡現在很虔誠，老規矩都有人守。', fearful: '大家心裡不安，碰什麼東西、踩在哪裡都很小心。',
  legal: '村裡現在很喜歡規矩，更喜歡提醒別人守規矩。', festive: '村裡心情很好，總有個什麼節要準備。', mourning: '村裡還在服喪。為了誰，不用說大家也知道。',
  feuding: '有幾家人彼此不說話，是哪幾家，大家都知道。', hungry: '糧食不夠，大家一天到晚想的都是這件事。',
};
