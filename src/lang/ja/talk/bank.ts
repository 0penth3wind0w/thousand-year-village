/**
 * Every sentence of a villager's profile in Japanese, and the words that tell a language model how to sound. `{n}` is the given name.
 * No pronoun for the villager: Japanese does without. A model is spoken to as あなた, in the plain style.
 */
import type { Trait, WantKind } from '../../../engine/types.ts';
import type { Voice } from '../../../news/types.ts';
import type { Topic } from '../../../talk/card.ts';
import type { Avoided, Want } from '../../../talk/words.ts';

/** What somebody is like by nature, after "生まれつきの性分：". */
export const NATURE: Record<Trait, string> = {
  bold: '度胸がある', fearful: '怖がり', greedy: '欲が深い', generous: '気前がいい', proud: '気位が高い', humble: '控えめ', wrathful: '怒りっぽい', patient: '気が長い', honest: '正直',
  sly: '抜け目がない', curious: '知りたがり', pious: '信心深い', stern: '厳しい', boastful: '自慢好き', forgetful: '忘れっぽい', loyal: '義理堅い', restless: 'じっとしていられない',
};
export const TRAIT: Partial<Record<Trait, { profile: readonly string[]; speech: string }>> = {
  bold: { profile: ['{n}はあなたが戸口をくぐる前に用件を訊き、返事があるまで待っていた。'], speech: '思ったことをまっすぐ言い、あとから言い直して和らげたりしない。' },
  curious: { profile: ['{n}はあなたの懐に何が入っているのか、できれば入っている順に知りたがっている。'], speech: '自分も知りたいので、一つ訊き返す。' },
  restless: { profile: ['{n}はまた腰掛けを反対側の壁へ移した。先月は向こうのほうがよかった。来月もそうなる。'], speech: 'つい海のほうを見る。前の文が終わらないうちに、次の話に移ることがある。' },
};
export const WANT: Partial<Record<WantKind, Want>> = {
  leave: { profile: ['{n}がほしいのは、舟と、いい風と、帰りはいつかと誰にも訊かれない朝である。'], plain: 'いつか、海の向こうに何があるのかを見ること' },
};
export const TOPIC: Partial<Record<Topic, readonly Avoided[]>> = {
  nights: [{ profile: '{n}は「どうも自分の困ったところは」と言いかけて、玉ねぎの話で終わらせた。', plain: '自分で自分を責めていること' }],
};
export const MOOD: Record<Voice, string> = {
  plain: 'いつもと変わらない年で、いつもと変わらない苦情がある。', pious: '村は信心深くなっていて、昔からの決まりがよく守られている。', fearful: '皆が不安がっている。触るものにも、足の置き場にも気をつけている。',
  legal: '村は今、決まりごとが大好きで、人に言って聞かせるのはもっと好きである。', festive: '村は機嫌がよく、いつも何かの祭りの支度をしている。', mourning: '村は喪に服している。誰のためかは、言わなくても皆が知っている。',
  feuding: '口をきかない家どうしがある。どの家かは皆が知っている。', hungry: '食べ物が足りず、一日のほとんど、皆がそのことを考えている。',
};
