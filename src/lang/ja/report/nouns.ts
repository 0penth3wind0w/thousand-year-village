/** Single words for what the engine names, used by the reports, the paper and the finale. */
import type { Claim, Figure, WorldState } from '../../../engine/types.ts';
import { mark } from '../../facts.ts';
import { names } from '../names.ts';

export const placeOf = (w: WorldState, id: number): string => names.place(w.places[id]!.name);
export const house = (name: string): string => `${names.family(name)}家`;
export const who = (w: WorldState, f: Figure | null, unknown = '誰か'): string => (f?.person !== undefined ? mark(f.person) : f?.family !== undefined ? house(w.families[f.family]!.name) : unknown);
export const goods = (what: string): string => (what === 'food' ? '食べ物' : what === 'land' ? '土地' : names.item(what));

/** Every craft is a noun that one can know, teach and lose: を教える, を知っている. */
export const CRAFT: Record<string, string> = {
  nets: '網の結び方', traps: '石の魚わなの組み方', keel: '底の深い舟の造り方', stars: '星を頼りの舵取り', salting: '魚の塩漬け', jars: '甕の封じ方', manure: '海藻の肥やし', plough: '犂の使い方', resting: '畑の休ませ方', terraces: '段々畑の作り方',
  ditches: '水路の引き方', acorns: 'どんぐりのパンの焼き方', goats: '山羊の飼い方', bark: '熱さましの樹皮の煎じ方', midwife: '産婆の技', boiling: '湯冷ましの知恵', bones: '骨の接ぎ方', knots: '結び縄の帳簿', songs: '覚え歌',
};
/** Those that leave a thing behind: {tool}を借りる. */
export const TOOL: Record<string, string> = { nets: '網', jars: '甕', plough: '犂', knots: '結び縄', keel: '舟' };
/** How somebody came upon it: after the name and は or が. */
export const FIRST: Record<string, string> = {
  nets: '魚の群れを丸ごと囲める網を編んだ', traps: '石を輪に積んで、潮が引いても魚が帰れないようにした', keel: '底の深い、どれだけ揺れてもひっくり返らない舟を造った', stars: '星を見て舟を家へ向けることを覚えた', salting: '魚を海の塩に埋め、それが冬じゅうもつことに気づいた',
  jars: '湿気も鼠も入れない甕を焼いた', manure: 'くたびれた畑に海藻をすき込み、畑が生き返るのを見た', plough: '鉤になった枝を畑に引きずって、最初の犂にした', resting: '畑を一年休ませ、翌年よけいに実るのを皆に見せた', terraces: '斜面を段々に切って、そこに種を蒔いた',
  ditches: '溝を掘って畑に水を引いた', acorns: 'どんぐりの苦みを水で抜いて、パンに焼いた', goats: '野の山羊を囲いに入れて、乳をしぼった', bark: '熱の下がる樹皮を煎じた', midwife: '腹の中の子の向きを変えることを覚えた', boiling: '水を沸かしてから飲めば病にならないことに気づいた',
  bones: '折れた脚を、また歩けるように接いだ', knots: '縄の結び目で、貸し借りと日にちを控えはじめた', songs: '昔の話を、忘れにくいように歌にした',
};
/** Before "のかどで". */
export const CRIME: Record<string, string> = { murder: '人殺し', theft: '盗み', arson: '火付け', 'deadly-arson': '死人の出た火付け', beating: '乱暴' };
/** What became of the bad year, by the act of the story about it. */
export const BLOW: Partial<Record<Claim['act'], string>> = { starved: '飢饉', storm: '嵐', drowned: '水難', plague: '流行り病', 'failed-harvest': '凶作', buried: '崖崩れ' };
export const DISASTER: Record<string, string> = { plague: '流行り病', storm: '嵐', famine: '飢饉', 'boat-lost': '帰らなかった舟' };
