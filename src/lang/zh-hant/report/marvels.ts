/** How each marvel is told in Traditional Chinese, and what a faith in it is called. The engine decides which story grows into which. */
import type { Claim, WorldState } from '../../../engine/types.ts';
import { names } from '../names.ts';
import { people } from '../words.ts';
import { CRAFT, placeOf } from './nouns.ts';

const SIGN: Record<string, string> = { comet: '拖著尾巴的星星', eclipse: '正午的天黑', glow: '發光的海', 'red-moon': '紅色的月亮', 'old-bones': '那些老骨頭', 'red-sea': '變紅的海', fire: '那場大火' };
export const signName = (s: string | null | undefined): string => SIGN[s ?? ''] ?? '那個兆頭';
/** What somebody was carried past, by the feat. */
const PAST: Record<string, string> = { swim: '每一座礁石', row: '世界的邊緣', climb: '最高的懸崖', winter: '最長的一夜', stone: '一整座山的重量' };

/** The whole event as a marvel, as a clause. `a` and `b` are the two people, already named. */
export function marvelText(w: WorldState, c: Claim, a: string, b: string): string {
  const n = c.count ?? 0, at = c.place === null ? '村裡' : placeOf(w, c.place), they = people(n), others = `另外${people(Math.max(1, n - 1))}`;
  const sick = c.thing ? names.sickness(c.thing) : '疫病', craft = CRAFT[c.thing ?? ''] ?? '一門手藝', it = c.lore ? names.reading(w.things[c.lore.thing]!.kind, c.lore.reading) : '';
  switch (c.marvel) {
    case 'whale-mouth': return `${a}帶著${they}從鯨魚嘴裡走出來，建了這個村子`;
    case 'walked-water': return `${a}踩著水面走上岸，後面跟著${people(Math.max(1, n - 1))}，建了這個村子`;
    case 'followed-bird': return `一隻白鳥跟${a}說了話，把${they}帶到這座島`;
    case 'grey-woman': return `一個灰女人從${at}的海裡站起來，牽著${they}的手走了`;
    case 'sea-debt': return `海來討一筆債，帶走了${they}`;
    case 'bell': return c.act === 'plague' ? `沒有鐘的地方響起鐘聲，${they}死於${sick}` : `風暴來之前，水底響起鐘聲，${they}跟著走了`;
    case 'seals': return n <= 1 ? `${a}在${at}披上海豹皮，游走了` : `${a}和${others}在${at}披上海豹皮，游走了`;
    case 'sea-wedding': return n <= 1 ? `${a}在${at}走下水去，跟海成了親` : `${a}在${at}走下水去，跟海成了親，${others}去當賓客`;
    case 'pale-guest': return `一個臉色蒼白的客人挨家挨戶敲門，${they}開了門，讓${sick}進了屋`;
    case 'whispering-well': return `泉水裡有什麼東西低聲念名字，念到的${they}都死於${sick}`;
    case 'counted': return `有一夜，外面有個聲音在數房子，數過的房子裡，${they}死於${sick}`;
    case 'moths': return `灰蛾從地裡飛出來，停在${they}身上，那些人都死於${sick}`;
    case 'dream': return `全村作了同一個夢，到了早上，${sick}已經帶走${they}`;
    case 'sea-stood': return `海站了起來，從屋頂上往裡看，帶走了${they}`;
    case 'white-horses': return `白馬從${at}的浪裡跑出來，馱走了${they}`;
    case 'grain-walked': return `有一夜，穀子爬起來，自己走進海裡${n > 0 ? `，餓死了${they}` : ''}`;
    case 'stones-in-pots': return `每一座爐子裡的麵包都變成石頭，餓死了${they}`;
    case 'closed-earth': return n > 0 ? `大地閉上了嘴，餓死了${they}` : '大地閉上了嘴，什麼也不給';
    case 'black-birds': return n > 0 ? `黑鳥把夏天吃掉了，餓死了${they}` : '黑鳥把夏天吃掉了';
    case 'thin-man': return `一個瘦子在每張飯桌前坐下來，餓死了${they}`;
    case 'hill-turned': return `${at}在睡夢裡翻了個身，埋了${they}`;
    case 'bare-ground': return `${a}在${at}殺了${b}，那裡從此什麼都長不出來`;
    case 'still-walks': return `${a}在${at}殺了${b}，${b}到現在夜裡還在那裡走動`;
    case 'blood-water': return `${a}在${at}殺了${b}，那裡的水紅了一整年`;
    case 'luck': return `${a}從${b}屋裡偷走了全村的運氣`;
    case 'spoke-fire': return `${a}只說了一個字，${b}的房子就燒了起來`;
    case 'from-the-dead': return `${a}走到死人那邊，把${b}帶了回來`;
    case 'endless-pot': return `${a}用一口永遠不會空的鍋子養活了${b}一家`;
    case 'sea-gift': return `海在夢裡教${a}怎麼${craft}`;
    case 'shadow-price': return `${a}賣掉影子，學會了${craft}，從此沒有影子`;
    case 'stone-grew': return `${a}死的那一夜，${at}從地裡長了出來`;
    case 'stone-turns': return `${at}就是${a}，每年轉一次身，面向大海`;
    case 'giants': return `那時候${a}和${b}都是巨人，在${at}打了一架，打死了${they}`;
    case 'spell': return `一個陌生人唱歌迷住了${a}，害得${a}把${c.to ? b : '家和親事'}都忘了`;
    case 'crow': return `${a}趕走了${b}，${b}變成一隻烏鴉飛走了`;
    case 'would-not-die': return c.act === 'martyred' ? `${b}三次要處死${a}，${a}三次都原諒了` : `${a}把${b}處死了三次，才算數`;
    case 'sleeper': return `${a}睡在海底，等村子需要的時候就會回來`;
    case 'sealskin': return `${a}帶著一張海豹皮從海裡走出來，然後把它藏了起來`;
    case 'song': return `${a}唱了三天的歌，唱到${pair(c.thing)}放下了刀`;
    case 'turned-stone': return `大家把災禍算在${a}頭上，還沒有人碰到${a}，人就變成了石頭`;
    case 'watching-eye': return '天上睜開了一隻眼睛，往下看著村子';
    case 'sea-heart': return `海的心浮上來，到${at}看看這個村子`;
    case 'first-man': return `有人在${at}底下發現了世上第一個人，他還在睡`;
    case 'fire-bird': return `一隻火做的鳥在${at}築了巢`;
    case 'giant': return `一個巨人在${at}躺下來死了，全村吃了一個月`;
    case 'dead-crew': return `一艘死人划的船來到${at}，有一支槳空著`;
    case 'helped-by-sea': return `${a}跟海談了條件，海就帶著${a}過了${PAST[(c.thing ?? '').replace('-died', '')] ?? '所有的難關'}`;
    case 'never-tired': return `${a}整整一年不睡、不吃也不累，就為了證明辦得到`;
    case 'grew-in-rows': return `${they}一排一排從地裡長出來，最高的是${a}`;
    case 'sack-of-wind': return `有人解開了裝風的袋子，風奪走了${they}`;
    case 'lamp-below': return n <= 1 ? `${a}在${at}跟著一盞燈走進水裡` : `${a}和${others}在${at}跟著一盞燈走進水裡`;
    case 'empty-coat': return `一件沒有人穿的外套挨家挨戶地走，${they}死於${sick}`;
    case 'mice': return `老鼠一夜之間搬光了收成，餓死了${they}`;
    case 'footprints': return `${a}在${at}殺了${b}，那裡的腳印到現在也洗不掉`;
    case 'fire-below': return `${a}燒了${b}的房子，火鑽進地裡，到現在還在底下燒`;
    case 'whale-back': return `${a}騎在鯨魚背上，把${b}帶回了家`;
    case 'talking-fish': return `${a}放走了一條魚，魚拿${craft}的祕訣來謝`;
    case 'two-shadows': return `${a}背棄了${b}，從此有兩個影子`;
    case 'field-walked': return `${a}拿走了${b}的一塊田，到了夜裡，田自己走回家去`;
    case 'fell-from-moon': return `${it}從月亮上掉到${at}，${a}剛好站在底下`;
    case 'walks': return `${a}把${it}帶回家，它夜裡會起來，去看海`;
    case 'grows': return `${a}找到${it}以後，它每年都長大一根頭髮那麼多`;
    case 'three-times': return `${a}把${it}丟進海裡三次，每次它都比人先到家`;
    case 'chose': return `${it}在${at}等著，等到${a}來，別人都撿不起來`;
    case 'warm': return `${a}找到的${it}，在有人要死的前一夜會發熱`;
    case 'keeps-young': return `${a}睡在${it}旁邊，三十年沒有老過一天`;
    case 'older-than-island': return `還沒有島的時候，${it}就在${at}了，島是圍著它長出來的`;
    case 'weeps': return `${a}找到的${it}每年掉一滴眼淚，是鹹的`;
    case 'knows-names': return `${a}找到的${it}，知道每個還沒出生的孩子叫什麼名字`;
    case 'hums': return `${a}找到的${it}，夜裡會從它沒去過的房子裡傳出聲音`;
    case 'twin': return `${it}有兩個，${a}一直只承認找到一個`;
    case 'heavier': return `屋裡有人說謊的時候，${a}找到的${it}就會變重`;
    case 'dreamed-first': return `${a}連著九夜夢見${it}，第十夜就到${at}把它撿了起來`;
    case 'no-shadow': return `${a}找到的${it}從來沒有影子`;
    default: return '發生了一件沒有人說得清楚的事';
  }
}
/** The engine keeps two families as one text. */
export const pair = (thing: string | null | undefined): string => (thing ?? '').split(' and ').map((x) => `${names.family(x)}家`).join('和');

/** Religions take their name from the marvel at their heart: 鯨魚信仰. */
export const MARVEL_FAITH: Record<string, string> = {
  'whale-mouth': '鯨魚', 'walked-water': '水上行', 'followed-bird': '白鳥', 'grey-woman': '灰女人', 'sea-debt': '海債', bell: '水底鐘', seals: '海豹人', 'sea-wedding': '海婚', 'pale-guest': '白臉客人', 'whispering-well': '低語泉水',
  'closed-earth': '閉口大地', 'black-birds': '黑鳥', 'thin-man': '瘦子', 'hill-turned': '睡山', 'bare-ground': '不毛地', 'still-walks': '夜行人', 'blood-water': '紅水', luck: '失竊的運氣', counted: '數屋聲', moths: '灰蛾', dream: '同一個夢',
  'sea-stood': '站立的海', 'white-horses': '白馬', 'grain-walked': '走路的穀子', 'stones-in-pots': '石頭麵包', 'spoke-fire': '起火的話', 'from-the-dead': '歸來者', 'endless-pot': '不空鍋', 'sea-gift': '海的禮物', 'shadow-price': '賣掉的影子',
  'stone-grew': '長出來的石頭', 'stone-turns': '轉身石', giants: '兩個巨人', spell: '那首歌', crow: '烏鴉', 'would-not-die': '三次死', sleeper: '海底睡者', sealskin: '海豹皮', song: '三日歌', 'turned-stone': '石頭鄰居',
  'watching-eye': '睜開的眼', 'sea-heart': '海之心', 'first-man': '第一個人', 'fire-bird': '火鳥', giant: '躺下的巨人', 'dead-crew': '空槳', 'helped-by-sea': '海約', 'never-tired': '不睡的人',
  'grew-in-rows': '第一排', 'sack-of-wind': '解開的風袋', 'lamp-below': '水下燈', 'empty-coat': '空外套', mice: '灰色隊伍', footprints: '洗不掉的腳印', 'fire-below': '地下火', 'whale-back': '好心鯨魚', 'talking-fish': '說話的魚',
  'two-shadows': '第二個影子', 'field-walked': '回家的田',
};
