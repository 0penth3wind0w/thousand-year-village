/** Lines any object can use, as in English. No line here may say what an object really is. */
import type { Bank } from '../../../../../news/types.ts';

export const COMMON: Bank = {
  'thing.how.washing': [`{when}、{a}は{place}で肌着を叩いていた。石に手を伸ばしたところ、石ではなかった。{?stone}`],
  'thing.then.kept': [`{a}はこれを持ち帰り、火のそばに置いた。そこはもともと、家の誰かの席だった。`],
  'ev.find-returned': [`{when}、{finder}が{keeper}の家に呼ばれ、ふと見上げると、{name}があった。前からそこにあった、と{keeper}は言った。まもなく、そこにはなくなった。持ち主が引き取ったのである。`],
  'ev.thing-quarrel-turn': [`{when}、{claimant}が、{name}はひと月ごとに村の家々を回すべきだと言い出した。どの家から始めるのか、と{keeper}は訊いた。{claimant}には心当たりがあった。`],
  'ev.thing-lost': [`{keeper}は{claimant}の話を終わりまで聞き、椅子を勧め、それから{name}をもう一段高い棚に移した。{?shelf}`],
  'thing.brought.good': [`{blow}のときにこれが何をしてくれたか、知らない者はない。皆、礼は言う。金を出してくれた叔父に言うような、少し硬い礼である。`],
  'thing.turn.given': [`最後にこれを村じゅうのものにしたのは{t}である。立派なことだと、皆が言う。そのあと{t}と同じ家で暮らした者だけは、何も言わない。`],
  'rule.thing-feast.head': [`{name}に一日、立ち直るのに一晩`],
  'marvel.dreamed-first.head': [`{a}、九たび夢に見て、取りに行く`],
};
