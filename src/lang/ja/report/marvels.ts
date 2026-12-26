/** How each marvel is told in Japanese, and what a faith in it is called. The engine decides which story grows into which. */
import type { Claim, WorldState } from '../../../engine/types.ts';
import { names } from '../names.ts';
import { people } from '../words.ts';
import { CRAFT, house, placeOf } from './nouns.ts';

const SIGN: Record<string, string> = { comet: '尾を引く星', eclipse: '昼の闇', glow: '光る海', 'red-moon': '赤い月', 'old-bones': '古い骨', 'red-sea': '赤い海', fire: '山火事' };
export const signName = (s: string | null | undefined): string => SIGN[s ?? ''] ?? '兆し';
/** What somebody was carried past, by the feat. */
const PAST: Record<string, string> = { swim: 'どの岩も', row: '世界の端も', climb: 'いちばん高い崖も', winter: 'いちばん長い夜も', stone: '山一つ分の重さも' };
/** The engine keeps two families as one text. */
export const pair = (thing: string | null | undefined): string => (thing ?? '').split(' and ').map(house).join('と');

/** The whole event as a marvel, as a clause. `a` and `b` are the two people, already named. */
export function marvelText(w: WorldState, c: Claim, a: string, b: string): string {
  const n = c.count ?? 0, at = c.place === null ? '村' : placeOf(w, c.place), they = people(n), others = `ほか${people(Math.max(1, n - 1))}`;
  const sick = c.thing ? names.sickness(c.thing) : '病', craft = CRAFT[c.thing ?? ''] ?? '新しい技', it = c.lore ? names.reading(w.things[c.lore.thing]!.kind, c.lore.reading) : '';
  switch (c.marvel) {
    case 'whale-mouth': return `${a}が${they}を率いて鯨の口から出て、村を開いた`;
    case 'walked-water': return `${a}が${people(Math.max(1, n - 1))}を従えて海の上を歩いて上がり、村を開いた`;
    case 'followed-bird': return `白い鳥が${a}に話しかけ、${they}を島へ連れてきた`;
    case 'grey-woman': return `灰色の女が海から上がり、${at}から${they}の手を引いて連れていった`;
    case 'sea-debt': return `海が貸しを取り立てに来て、${they}を持っていった`;
    case 'bell': return c.act === 'plague' ? `鐘のないところで鐘が鳴り、${they}が${sick}で死んだ` : `嵐の前に水の底で鐘が鳴り、${they}がそれについていった`;
    case 'seals': return n <= 1 ? `${a}が${at}でアザラシの皮をかぶり、泳いでいった` : `${a}と${others}が${at}でアザラシの皮をかぶり、泳いでいった`;
    case 'sea-wedding': return n <= 1 ? `${a}が海と一緒になるため、${at}から水に入った` : `${a}が海と一緒になるため${at}から水に入り、${others}が客としてついていった`;
    case 'pale-guest': return `青白い客が戸という戸を叩き、${they}が${sick}を中に入れた`;
    case 'whispering-well': return `泉の中で何かが名前をささやき、呼ばれた${they}が${sick}で死んだ`;
    case 'counted': return `ある夜、外の声が家の数を数え、数えられた家で${they}が${sick}で死んだ`;
    case 'moths': return `土の中から灰色の蛾が出てきて、とまられた${they}が${sick}で死んだ`;
    case 'dream': return `村じゅうが同じ夢を見て、朝までに${sick}が${they}を連れていった`;
    case 'sea-stood': return `海が立ち上がり、屋根の上から見回して、${they}を連れていった`;
    case 'white-horses': return `${at}の波から白い馬が出てきて、${they}を乗せていった`;
    case 'grain-walked': return `ある夜、麦が起き上がって海へ歩いて入り${n > 0 ? `、${they}が飢えて死んだ` : '、帰らなかった'}`;
    case 'stones-in-pots': return `どの窯でもパンが石になり、${they}が飢えて死んだ`;
    case 'closed-earth': return n > 0 ? `大地が口を閉じ、${they}が飢えて死んだ` : '大地が口を閉じて、何もよこさなかった';
    case 'black-birds': return n > 0 ? `黒い鳥が夏を食べてしまい、${they}が飢えて死んだ` : '黒い鳥が夏を食べてしまった';
    case 'thin-man': return `痩せた男がどの食卓にも座り、${they}が飢えて死んだ`;
    case 'hill-turned': return `${at}が寝返りを打って、${they}を埋めた`;
    case 'bare-ground': return `${a}が${at}で${b}を殺し、それ以来そこには何も生えない`;
    case 'still-walks': return `${a}が${at}で${b}を殺し、${b}は今も夜になるとそこを歩く`;
    case 'blood-water': return `${a}が${at}で${b}を殺し、水は一年のあいだ赤く流れた`;
    case 'luck': return `${a}が${b}の家から村の運を盗んだ`;
    case 'spoke-fire': return `${a}がひとこと言うと、${b}の家が燃えた`;
    case 'from-the-dead': return `${a}が死者のところへ下りていき、${b}を連れて帰った`;
    case 'endless-pot': return `${a}が、空にならない鍋で${b}の家の者を養った`;
    case 'sea-gift': return `海が夢の中で、${a}に${craft}を教えた`;
    case 'shadow-price': return `${a}が影を売って${craft}を習い、それきり影がない`;
    case 'stone-grew': return `${a}が死んだ夜、${at}が地面から生えてきた`;
    case 'stone-turns': return `${at}は${a}その人で、年に一度、海のほうへ向き直る`;
    case 'giants': return `そのころ${a}と${b}は巨人で、${at}での取っ組み合いで${they}が死んだ`;
    case 'spell': return `よそ者の歌が${a}にまじないをかけ、${c.to ? b : '家も連れ合いも'}${c.to ? 'のことを' : ''}忘れさせた`;
    case 'crow': return `${a}が${b}を追放すると、${b}はカラスになって飛んでいった`;
    case 'would-not-die': return c.act === 'martyred' ? `${b}が三度${a}の命を取ろうとし、${a}は三度とも許した` : `${a}が${b}を三度死罪にし、三度目でようやく${b}が死んだ`;
    case 'sleeper': return `${a}は海の底で眠っていて、村が困ったら帰ってくる`;
    case 'sealskin': return `${a}がアザラシの皮を抱えて海から上がり、それを隠した`;
    case 'song': return `${pair(c.thing)}が刃物を置くまで、${a}が三日のあいだ歌い続けた`;
    case 'turned-stone': return `${a}が災いのもとだと言われ、誰かの手が届く前に石になった`;
    case 'watching-eye': return '空に目が一つ開いて、村を見下ろした';
    case 'sea-heart': return `海の心臓が${at}まで上がってきて、村を見ていった`;
    case 'first-man': return `この世で最初の男が、${at}の下で眠っているところを見つかった`;
    case 'fire-bird': return `火でできた鳥が${at}に巣をかけた`;
    case 'giant': return `巨人が${at}に横になって死に、村はひと月それを食べた`;
    case 'dead-crew': return `死者の漕ぐ船が${at}に着き、櫂が一本空いていた`;
    case 'helped-by-sea': return `${a}が海と取り決めをし、海は${PAST[(c.thing ?? '').replace('-died', '')] ?? 'どんな危ないところも'}越えさせてくれた`;
    case 'never-tired': return `${a}が、できるところを見せようと、一年のあいだ眠らず食べず、くたびれもしなかった`;
    case 'grew-in-rows': return `${they}が地面から列になって生え、${a}がいちばん背が高かった`;
    case 'sack-of-wind': return `誰かが風のしまってある袋の口をほどき、${they}が死んだ`;
    case 'lamp-below': return n <= 1 ? `${a}が灯りについて、${at}の水の中へ下りていった` : `${a}と${others}が灯りについて、${at}の水の中へ下りていった`;
    case 'empty-coat': return `中に誰もいない上着が家から家へまわり、${they}が${sick}で死んだ`;
    case 'mice': return `鼠たちが一晩で穫り入れを運び去り、${they}が飢えて死んだ`;
    case 'footprints': return `${a}が${at}で${b}を殺し、そのときの足跡はいまだに洗っても落ちない`;
    case 'fire-below': return `${a}が${b}の家を焼き、火は地面にもぐって今もそこで燃えている`;
    case 'whale-back': return `${a}が鯨の背に乗せて${b}を連れて帰った`;
    case 'talking-fish': return `${a}が魚を放してやり、魚は${craft}の秘密で礼をした`;
    case 'two-shadows': return `${a}が${b}を裏切り、それからは影が二つあった`;
    case 'field-walked': return `${a}が${b}から畑を一枚取り上げ、畑は夜のうちに歩いて帰った`;
    case 'fell-from-moon': return `${it}が月から${at}に落ちてきて、ちょうどその下に${a}がいた`;
    case 'walks': return `${a}が${it}を持ち帰り、それは夜になると起き出して海を見に行く`;
    case 'grows': return `${a}が見つけた日から、${it}は年に髪の毛一本分ずつ大きくなっている`;
    case 'three-times': return `${a}が${it}を海へ三度投げこみ、三度ともそれのほうが先に家に着いていた`;
    case 'chose': return `${it}は${at}で${a}が来るのを待っていて、ほかの誰にも持ち上がらなかった`;
    case 'warm': return `${a}の見つけた${it}は、誰かが死ぬ前の晩に温かくなる`;
    case 'keeps-young': return `${a}が${it}のそばで眠り、三十年のあいだ一日も年を取らなかった`;
    case 'older-than-island': return `${it}は島より先に${at}にあり、島がそのまわりに育った`;
    case 'weeps': return `${a}の見つけた${it}は年に一粒涙をこぼし、それは塩辛い`;
    case 'knows-names': return `${a}の見つけた${it}は、生まれる前から子どもの名をみな知っている`;
    case 'hums': return `${a}の見つけた${it}の音が、夜、一度も置いたことのない家から聞こえる`;
    case 'twin': return `${it}は二つあり、${a}は一つしか見つけていないと言い張った`;
    case 'heavier': return `${a}の見つけた${it}は、部屋に嘘をつく者がいると重くなる`;
    case 'dreamed-first': return `${a}が${it}を九晩続けて夢に見て、十日目に${at}へ行って拾った`;
    case 'no-shadow': return `${a}の見つけた${it}には、影のあったためしがない`;
    default: return '誰にもわけのわからないことが起きた';
  }
}

/** Religions take their name from the marvel at their heart: 鯨の教え. */
export const MARVEL_FAITH: Record<string, string> = {
  'whale-mouth': '鯨', 'walked-water': '水渡り', 'followed-bird': '白い鳥', 'grey-woman': '灰色の女', 'sea-debt': '海の貸し', bell: '沈んだ鐘', seals: 'アザラシの民', 'sea-wedding': '海の婚礼', 'pale-guest': '青白い客', 'whispering-well': 'ささやく泉',
  'closed-earth': '閉じた大地', 'black-birds': '黒い鳥', 'thin-man': '痩せた男', 'hill-turned': '眠る丘', 'bare-ground': '生えぬ地', 'still-walks': '夜歩く人', 'blood-water': '赤い水', luck: '盗まれた運', counted: '数える声', moths: '灰色の蛾', dream: 'ただ一つの夢',
  'sea-stood': '立つ海', 'white-horses': '白い馬', 'grain-walked': '歩く麦', 'stones-in-pots': '石のパン', 'spoke-fire': '火のひとこと', 'from-the-dead': '帰ってきた人', 'endless-pot': '尽きぬ鍋', 'sea-gift': '海の贈り物', 'shadow-price': '売られた影',
  'stone-grew': '生えた石', 'stone-turns': '振り向く石', giants: '二人の巨人', spell: 'まじない歌', crow: 'カラス', 'would-not-die': '三度の死', sleeper: '眠る人', sealskin: 'アザラシの皮', song: '三日の歌', 'turned-stone': '石の隣人',
  'watching-eye': '開いた目', 'sea-heart': '海の心臓', 'first-man': '最初の男', 'fire-bird': '火の鳥', giant: '横たわる巨人', 'dead-crew': '空いた櫂', 'helped-by-sea': '海との取り決め', 'never-tired': '眠らぬ人',
  'grew-in-rows': '最初の列', 'sack-of-wind': 'ほどけた袋', 'lamp-below': '水の下の灯り', 'empty-coat': '空の上着', mice: '鼠の行列', footprints: '落ちない足跡', 'fire-below': '地の下の火', 'whale-back': '親切な鯨', 'talking-fish': '話す魚',
  'two-shadows': '二つ目の影', 'field-walked': '歩いて帰る畑',
};
