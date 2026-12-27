/** The villagers' voice in Japanese: stories as they are told, and the customs that grew from them. People are marks. */
import { GOOD_DEEDS } from '../../../engine/memory/claims.ts';
import { OBJECTS } from '../../../engine/objects.ts';
import type { Because, Claim, Custom, Deed, Figure, Moral, TurnKind, WorldState } from '../../../engine/types.ts';
import { asked } from '../../acts.ts';
import { mark, type Called } from '../../facts.ts';
import { names } from '../names.ts';
import { READINGS } from '../objects.ts';
import { form, people, type Form } from '../words.ts';
import { MARVEL_FAITH, marvelText, pair, signName } from './marvels.ts';
import { BLOW, CRAFT, CRIME, DISASTER, goods, house, placeOf, who } from './nouns.ts';

const FEATS: Record<string, readonly [did: string, died: string]> = {
  swim: ['島のまわりを泳いで一周した', '島のまわりを泳いでいて死んだ'], row: ['陸の見えないところまで一人で漕ぎ出し、帰ってきた', '陸の見えないところまで一人で漕ぎ出し、帰らなかった'],
  climb: ['{place}を登りきった', '{place}を登っていて死んだ'], winter: ['ひと冬を{place}で一人で過ごした', '一人で冬を越そうとして、{place}で死んだ'], stone: ['大きな石を{place}の上まで担ぎ上げた', '大きな石を{place}へ担ぎ上げていて死んだ'],
};
/** How they came: the landing follows. */
const ORIGIN: Record<string, string> = { wreck: '砕けた船を捨てて', war: '戦を逃れて', banished: 'よそを追われて', hunger: '飢えた国を出て', drifted: '何日も漂ったすえに', debt: '借りたものを返せずに逃げて' };
const FAILED: Record<string, string> = { frost: '霜', drought: '日照り', rain: '長雨', blight: '立ち枯れ' };

function clause(w: WorldState, c: Claim): string {
  const a = who(w, c.who), b = who(w, c.to), place = c.place === null ? '' : placeOf(w, c.place), at = place && `${place}で`, n = c.count ?? 0, crime = CRIME[c.thing ?? ''] ?? '罪';
  if (c.marvel) return marvelText(w, c, a, b);
  switch (c.act) {
    case 'founded': return `${a}が、${ORIGIN[c.thing ?? ''] ?? '遠くから'}、${people(n)}を率いて${place ? `${place}に` : ''}上がり、村を開いた`;
    case 'starved': return `飢饉で${people(n)}が死んだ`;
    case 'storm': return `${place && `${place}に`}嵐が来て、${people(n)}が死んだ`;
    case 'drowned': return n <= 1 ? `${a}が${at}溺れて死んだ` : `${a}とほか${people(n - 1)}が${at}溺れて死んだ`;
    case 'plague': return `${c.to ? `${b}の持ちこんだ` : ''}${c.thing ? names.sickness(c.thing) : '病'}で${people(n)}が死んだ`;
    case 'failed-harvest': return `${FAILED[c.thing ?? ''] ?? '悪い天気'}で穫り入れがすっかりだめになった`;
    case 'stole': return `${a}が${b}から${goods(c.thing ?? 'food')}を盗んだ`;
    case 'killed': return `${a}が${at}${b}を殺した`;
    case 'burned': return `${a}が${b}の家を焼いた`;
    case 'fed': return `${a}が、飢えていた${b}の家に食べ物を運び、何も求めなかった`;
    case 'saved': return `${a}が${at}死にかけた${b}を助け出した`;
    case 'wed': return `${a}と${b}が、皆の反対を押し切って一緒になった`;
    case 'betrayed': return c.to ? `${a}が${b}に隠れて別の相手と通じた` : `${a}には、連れ合いのほかにも相手がいた`;
    case 'banished': return `${a}が${crime}のかどで${b}を追放した`;
    case 'put-to-death': return `${a}が${crime}のかどで${b}を死罪にした`;
    case 'spared': return `${a}が、罪のある身内の${b}を見逃した`;
    case 'warred': return `${a}と${b}が${at}争い、${people(n)}が死んだ`;
    case 'made-peace': return `${a}が${pair(c.thing)}を仲直りさせた`;
    case 'taught': return `${a}が村に${CRAFT[c.thing ?? ''] ?? '新しい技'}を教えた`;
    case 'raised-stone': return `${a}が${place || '石'}を立てた`;
    case 'arrived': return c.to ? `島を出たきりだった${b}の子、${a}が海を渡って帰ってきた` : `${a}が${at}海から上がってきた`;
    case 'left': return `${a}が${place && `${place}から`}舟で出て、二度と帰らなかった`;
    case 'overthrew': return `${a}が村おさの${b}を椅子から引きずりおろした`;
    case 'split': return `${a}が${house(c.thing ?? '')}を出て、新しい家を立てた`;
    case 'sign': switch (c.thing) {
      case 'comet': return '尾を引く星が村の上に出た';
      case 'eclipse': return '真昼に日が暗くなった';
      case 'glow': return `夜、${place && `${place}の`}海が光った`;
      case 'red-moon': return '赤い月が昇った';
      case 'old-bones': return `${place && `${place}で、`}村より古い骨が掘り出された`;
      case 'red-sea': return `${place && `${place}の`}海が赤くなった`;
      case 'fire': return `${place || '森'}が燃えた`;
      default: return '空に兆しが出た';
    }
    case 'ashore': return c.thing === 'whale' ? `鯨が${place || '浜'}に打ち上がった` : `誰も乗っていない船が${place || '浜'}に流れ着いた`;
    case 'feat': { const what = (c.thing ?? '').replace('-died', ''), x = FEATS[what]?.[(c.thing ?? '').endsWith('-died') ? 1 : 0] ?? '誰もしたことのないことをした'; return `${a}が${c.to ? `${b}を思って` : ''}${x.replace('{place}', place || '山')}`; }
    case 'buried': return `${place || '山'}が崩れて、${people(n)}が埋まった`;
    case 'sacrificed': return `村が生きのびるようにと、${a}が${at}${b}を島に捧げた`;
    case 'martyred': return `本当のことを言った${a}が、${b}のひとことで死罪になった`;
    case 'guarded': return `次の穫り入れのために、${a}が最後の種を隠しておいた`;
    case 'took-for-poor': return `${a}が${b}の家のありあまる食べ物を持ち出し、飢えた者に配った`;
    case 'seized': return c.thing === 'stones' ? `${a}が夜のうちに${b}の境の石を動かした` : `借りを返せない${b}から、${a}が${goods(c.thing ?? 'land')}を取り上げた`;
    case 'hoarded': return `皆が飢えているときに、${a}が食べ物を隠していた`;
    case 'abandoned': return `${a}が${at}溺れる${b}を置き去りにした`;
    case 'broke-taboo': return `${a}が${at}禁忌を破った`;
    case 'blamed': return `${DISASTER[c.thing ?? ''] ?? '災い'}が${a}のせいにされた`;
    case 'found': return `${a}がものを一つ見つけた`;
  }
}

/** It follows the name and が. */
const DID: Record<Deed, string> = {
  'stole-food': '隣の家からものを盗んだ', 'shed-blood': '隣人を殺した', 'broke-oath': '誓いを破った', 'turned-away-guest': '訪ねてきたよそ者を戸口で追い返した', 'fouled-spring': '泉を汚した', cursed: '村を呪った', 'hid-food': '食べ物を隠した', 'crossed-taboo': '禁忌を破った',
  'burned-house': '隣の家を焼いた', 'left-to-drown': '溺れる友を見捨てた', 'took-land': '貧しい隣人の土地を取り上げた', 'shared-food': '最後の食べ物を皆に分けた', 'made-peace': '争いをおさめた', 'saved-life': '何もかも投げ出して人を助けた', 'gave-craft': '村に新しい技を教えた',
  omen: '前もって知らせていた', nursed: '誰も近寄らない病人のそばに座った', 'gave-self': '皆の代わりに海へ入った', 'stood-watch': '九晩眠らずに岸に立った', 'woke-thing': '妙なものを村に持ちこんだ', 'raised-thing': '妙なものを村に持ちこんだ',
};
const did = (w: WorldState, b: Because): string => (b.thing !== undefined ? `${names.reading(w.things[b.thing]!.kind, b.reading!)}を村に持ちこんだ` : b.craft ? `村に${CRAFT[b.craft]!}を教えた` : DID[b.deed]);
function because(w: WorldState, c: Claim): string {
  const b = c.because!, f = who(w, b.who);
  if (b.deed === 'omen') return `${signName(b.sign)}が前もって知らせていた`;
  if (GOOD_DEEDS.has(b.deed)) return `それが終わったのは、${f}が${did(w, b)}からである`;
  return ['banished', 'put-to-death', 'blamed'].includes(c.act) ? `自業自得だった。${f}が${did(w, b)}のである` : `そうなったのは、${f}が${did(w, b)}からである`;
}

/** The last turn of an object's story. */
export function turned(w: WorldState, how: TurnKind, f: Figure | null): string {
  const a = who(w, f);
  switch (how) {
    case 'woke': return `${f ? a : '皆'}の前でそれが動いた`;
    case 'stopped': return 'それは静かになった';
    case 'broke': return `${a}がそれを壊した`;
    case 'worn': return 'それは古くなってばらばらになった';
    case 'stolen': return f ? `${a}がそれを盗んだ` : 'それは盗まれ、誰のしたことかはわからない';
    case 'quarrel': return `${a}がそれは自分のものだと言い出した`;
    case 'given': return `${a}がそれを村じゅうのものにした`;
    case 'sunk': return `${a}がそれを海に返した`;
    case 'buried': return `${a}がそれを土に埋めた`;
    case 'burned': return `${a}がそれを焼いた`;
    case 'grave': return `${a}がそれを墓まで持っていった`;
    case 'lost': return `${a}がそれを失くした`;
    case 'copied': return `${a}が木でもう一つこしらえた`;
    case 'back': return `それは一度なくなり、${a}がまた見つけた`;
  }
}
function bond(kind: string, other: string): string {
  switch (kind) {
    case 'pair': return `それは${other}と対になっている`;
    case 'foes': return `それは${other}と同じ部屋に置いてはならない`;
    case 'parts': return `それは${other}のかけらである`;
    default: return `それは${other}の親である`;
  }
}
/** What more there is to say about an object. */
function rest(w: WorldState, c: Claim): string[] {
  const l = c.lore!, blow = l.brought && (BLOW[l.brought.act] ?? '悪い年');
  return [
    ...(l.brought ? [`そのあと${blow}${l.brought.good ? 'は終わった' : 'が来た'}`] : []),
    ...(l.mate ? [bond(l.mate.bond, names.reading(w.things[l.mate.thing]!.kind, l.mate.reading))] : []), ...(l.turn ? [`最後に${turned(w, l.turn.how, l.turn.who)}`] : []),
  ];
}
const found = (w: WorldState, c: Claim): string => `${who(w, c.who)}が${c.place === null ? '' : `${placeOf(w, c.place)}で`}${names.reading(w.things[c.lore!.thing]!.kind, c.lore!.reading)}を見つけた`;
/** A belief in full. */
export function tell(w: WorldState, c: Claim): string {
  const all = c.lore && !c.marvel ? [found(w, c), `それは${READINGS[w.things[c.lore.thing]!.kind]![c.lore.reading]!.gloss}だ`] : [clause(w, c)];
  if (c.lore) all.push(...rest(w, c));
  if (c.because) all.push(because(w, c));
  if (c.moral) all.push(rule(w, c.moral));
  return all.map((s) => `${s}。`).join('');
}
/** The same as a clause: "...という話". */
export const story = (w: WorldState, c: Claim): string => (c.lore && !c.marvel ? found(w, c) : clause(w, c));
/** What somebody did, without saying who. They need not come first: 「借りを返せない誰それから、（この人が）畑を取り上げた」. */
export function deed(w: WorldState, c: Claim, id: number): string | undefined {
  const a = mark(id), text = story(w, c).replace(`本当のことを言った${a}が、`, '本当のことを言って、');
  if (!text.includes(a)) return text.startsWith('本当のことを言って、') ? text : undefined;
  for (const start of [`${a}が、`, `${a}が`, `${a}には、`]) {
    const at = text.indexOf(start);
    if (at === 0 || (at > 0 && text[at - 1] === '、')) return text.slice(0, at) + text.slice(at + start.length);
  }
  return undefined;
}

/** Habits that have to do with no object, by the words the engine has for them. In the dictionary form, like those of the objects. */
export const HABIT: Record<string, string> = {
  'whistle by the sea': '海辺で口笛を吹く', 'point at the horizon': '水平線を指さす', 'hang a wet coat upside down': '濡れた上着を逆さに干す', 'leave an oar standing up': '櫂を立てたままにする', 'look back when a boat leaves': '舟が出るときに振り返る', 'step over a net': '網をまたぐ',
  'wish a rower good luck': '漕ぎ手に幸運を祈る', 'count the sick aloud': '病人の数を声に出して数える', 'sleep with a door open': '戸を開けたまま眠る', 'drink before sunrise': '日の出の前に水を飲む', 'sneeze without saying sorry': 'くしゃみをして知らん顔をする', 'sit in a chair that is still warm': 'まだ温かい椅子に座る',
  'count the grain aloud': '麦の袋を声に出して数える', 'eat standing up': '立ったまま食べる', 'scrape an empty pot': '空の鍋をこそげる', 'say that they are full': '腹がいっぱいだと言う', 'step over a plough': '犂をまたぐ', 'praise a field out loud': '畑を声に出して褒める', 'point at a cloud': '雲を指さす',
  'carry a knife after dark': '日が暮れてから刃物を持ち歩く', 'call a name twice at night': '夜、同じ名を二度呼ぶ', 'pass a blade from hand to hand': '刃物を手から手へ渡す', 'walk home the way they came': '来た道を通って帰る', 'carry fire between two houses': '火を家から家へ運ぶ', 'light three lamps from one flame': '一つの火で灯りを三つともす',
  'poke a neighbor\'s fire': 'よその家の火をつつく', 'look up at the night sky': '夜空を見上げる', 'go bareheaded after dark': '日が暮れてから頭に何もかぶらずに出る', 'wave at the moon': '月に手を振る', 'turn a boat over on the landing beach': '上陸の浜で舟をひっくり返す', 'ask why the founders left home': '先祖が故郷を出たわけを訊く',
  'land on the left foot': '左足から岸に上がる', 'touch the tools of the dead': '死んだ人の道具に触る', 'take payment for teaching': '人に教えて礼を受け取る', 'finish a job on the day it was begun': '始めた仕事をその日のうちに終える', 'walk around a stone against the sun': '立石のまわりをお日さまと逆に回る', 'count the standing stones': '立石の数を数える',
  'lean on a stone': '立石にもたれる', 'swim alone': '一人で泳ぐ', 'turn back once a journey has begun': '出かけてから引き返す', 'say "easy" before a thing is done': '終わらないうちに「簡単だ」と言う', 'thank the sea aloud': '声に出して海に礼を言う', 'let go of a rope first': '綱を先に放す',
  'turn their back on the sea': '海に背を向ける', 'throw a bone into the water': '骨を水に投げこむ', 'take the first thing the tide brings': '潮が最初に運んできたものを拾う', 'shout in the hills': '丘で大声を出す', 'roll a stone downhill': '石を坂の下へ転がす', 'lend a spoon after dark': '日が暮れてから匙を貸す',
  'look into another family\'s basket': 'よその家の籠をのぞく', 'step over a boundary stone': '境の石をまたぐ', 'plough on a full moon': '満月の日に犂を引く', 'say goodbye twice': '別れの挨拶を二度する', 'sweep toward the door': '戸口に向かって掃く', 'untie another person\'s boat': '人の舟の綱をほどく', 'ask a stranger\'s name before supper': '夕飯の前によそ者の名を訊く',
  'count a guest\'s bags': '客の荷物を数える', 'swear on a full stomach': '腹いっぱいで誓いを立てる', 'shake hands across a doorway': '敷居をはさんで手を握る', 'sharpen a hoe on a feast day': '祭りの日に鍬を研ぐ', 'throw a stone over a wall': '塀の向こうへ石を投げる', 'raise a hand at a table': '食卓で人に手を上げる',
  'leave a table angry': '怒ったまま食卓を立つ', 'refuse a second bowl': 'おかわりを断る', 'thank a cook before eating': '食べる前に、作った人に礼を言う',
};
/** The thing by its name where the engine only says "it". `of`: what the reader knows the thing as. */
const named = (text: string, of: Called | null): string => { const name = of && names.reading(of.kind, of.reading); return text.replace('{それ}', name ?? 'それ').replace('{その}', name ? `${name}の` : 'その'); };
/** What people do or must not do, by the words the engine has for it, in the form the sentence wants. */
export function act(text: string | undefined, of: Called | null = null, as?: Form): string | undefined {
  if (text === undefined) return undefined;
  const x = asked(text), r = x && READINGS[x.kind]![x.reading]!, all = x && r ? (x.as === 'feast' ? r.feast!.act : r[x.as]!) : HABIT[text];
  return all === undefined ? undefined : named(as ? form(all, as) : all, of);
}
const bySea = (w: WorldState, m: Moral, kinds: readonly string[]): boolean => kinds.includes(w.places[m.place!]!.kind);
/** What a custom asks for, as a sentence without its full stop. */
export function rule(w: WorldState, m: Moral, of: Called | null = null): string {
  const f = (): string => who(w, m.figure!), place = (): string => placeOf(w, m.place!);
  switch (m.kind) {
    case 'shun-place': return bySea(w, m, ['cove', 'reef']) ? `誰も${place()}へ舟を出してはならない` : `誰も${place()}へ足を踏み入れてはならない`;
    case 'shun-food': return `誰も${names.food(m.food!)}を食べてはならない`;
    case 'shun-family': return `誰も${f()}と縁組してはならない`;
    case 'bar-from-rule': return `${f()}からは決して村おさを出してはならない`;
    case 'share-food': return '食べ物のある者は、それを分けなければならない';
    case 'punish-theft': return '盗人を決して許してはならない';
    case 'punish-blood': return '流した血は償わなければならない';
    case 'forgive-debts': return '古い貸しは忘れてやらなければならない';
    case 'welcome-strangers': return '海から来たよそ者は迎え入れなければならない';
    case 'honor': return `${f()}を敬わなければならない`;
    case 'remember': return '毎年、死んだ人々を思い出さなければならない';
    case 'keep-peace': return '誰も隣人に手を上げてはならない';
    case 'offering': return bySea(w, m, ['cove', 'reef', 'spring', 'marsh']) ? `初物の魚のいちばんいいところは、${place()}へ返さなければならない` : `穫り入れのいちばんいいところは、${place()}に供えなければならない`;
    case 'keep-fire': return `${place()}では、火を夜通し燃やしておかなければならない`;
    case 'close-doors': return '海から来る者は、誰も岸に上げてはならない';
    case 'wash': return 'パンや病人に触る前には、手を洗わなければならない';
    case 'unname': return `${f()}の名を口にしてはならない`;
    case 'shun-act': return `誰も${act(m.act, of, 'て')!}はならない`;
    case 'empty-seat': return 'どの食卓でも、席を一つ空けておかなければならない';
    case 'must-act': return `村の者は皆、${act(m.act, of, 'なければ')!}ならない`;
    case 'thing-feast': return `年に一度、村をあげて${act(m.act, of)!}`;
  }
}
/** The name of a feast, by the name the engine has for it. */
export function feast(m: Moral): string {
  const x = asked(m.act);
  return x ? READINGS[x.kind]![x.reading]!.feast!.name : 'あの祭り';
}
/** The same where only the name is known. */
export const feastNamed = (name: string): string => { for (const o of OBJECTS) for (const r of o.readings) if (r.feast?.name === name) return READINGS[o.id]![r.key]!.feast!.name; return 'あの祭り'; };
/** Days of remembrance, and faiths that go by what happened. */
const DAY: Partial<Record<Claim['act'], string>> = { storm: '嵐を忘れぬ日', drowned: '溺れた人の日', starved: '飢えた人の日', 'failed-harvest': '空の畑の日', plague: '病んだ人の日', sign: '兆しの日', buried: '埋もれた人の日' };
const OF: Partial<Record<Claim['act'], string>> = { plague: '病', storm: '嵐', starved: '飢えた年', drowned: '溺れた人', sign: '兆し', buried: '埋もれた人' };
/** What a custom was called in a year. */
export function customName(w: WorldState, c: Custom, year: number, of: Called | null = null): string {
  const m = c.was.find((x) => year <= x.until)?.moral ?? c.moral, f = (): string => who(w, m.figure!), place = (): string => placeOf(w, m.place!);
  if (c.kind === 'religion') return `${faith(w, c, year)}の教え`;
  switch (m.kind) {
    case 'shun-place': return `${place()}の立ち入り止め`;
    case 'shun-food': return `${names.food(m.food!)}断ち`;
    case 'shun-family': return `${f()}と縁組しない決まり`;
    case 'bar-from-rule': return `${f()}から村おさを出さない掟`;
    case 'share-food': return '蔵を開ける掟';
    case 'punish-theft': return '盗人の掟';
    case 'punish-blood': return '血の掟';
    case 'forgive-debts': return '貸しを忘れる掟';
    case 'welcome-strangers': return '戸を開ける掟';
    case 'honor': return `${f()}の祭り`;
    case 'remember': return DAY[w.versions[c.founding]!.claim.act] ?? '死んだ人の日';
    case 'keep-peace': return '仲直りの日';
    case 'offering': return `${place()}の返しもの`;
    case 'keep-fire': return `${place()}の夜火の掟`;
    case 'close-doors': return '浜を閉じる掟';
    case 'wash': return '手を洗う掟';
    case 'unname': return `${f()}の名を言わない決まり`;
    case 'shun-act': return `${act(m.act, of, 'ない')!}決まり`;
    case 'empty-seat': return '空席の夜';
    case 'must-act': return `${act(m.act, of)!}決まり`;
    case 'thing-feast': return feast(m);
  }
}
/** What a faith is a faith in, for its own name and for the name of a paper. */
export function faith(w: WorldState, c: Custom, year = 9999999): string {
  const m = c.was.find((x) => year <= x.until)?.moral ?? c.moral, { marvel, lore, act: what } = w.versions[c.founding]!.claim;
  if (lore) return names.reading(w.things[lore.thing]!.kind, lore.reading);
  if (marvel) return MARVEL_FAITH[marvel] ?? '昔話';
  if (m.kind === 'offering' || m.kind === 'shun-place') return placeOf(w, m.place!);
  return m.kind === 'honor' ? who(w, m.figure!) : OF[what] ?? '昔話';
}
