/** The villagers' voice in Traditional Chinese: stories as they are told, and the customs that grew from them. People are marks. */
import { GOOD_DEEDS } from '../../../engine/memory/claims.ts';
import { OBJECTS } from '../../../engine/objects.ts';
import type { Because, Claim, Custom, Deed, Figure, Moral, TurnKind, WorldState } from '../../../engine/types.ts';
import { asked, type Asked } from '../../acts.ts';
import { mark } from '../../facts.ts';
import { names } from '../names.ts';
import { READINGS } from '../objects.ts';
import { people } from '../words.ts';
import { MARVEL_FAITH, marvelText, pair, signName } from './marvels.ts';
import { BLOW, CRAFT, CRIME, DISASTER, goods, house, placeOf, who } from './nouns.ts';

const FEATS: Record<string, readonly [did: string, died: string]> = {
  swim: ['繞著整座島游了一圈', '想繞著整座島游一圈，沒有游完'], row: ['一個人把船划到看不見陸地的地方，又划了回來', '一個人把船划到看不見陸地的地方，沒有回來'],
  climb: ['爬上了{place}', '爬{place}的時候摔死了'], winter: ['一個人在{place}過了一整個冬天', '想一個人在{place}過冬，死在那裡'], stone: ['把一塊大石頭扛上了{place}', '扛一塊大石頭上{place}，死在半路上'],
};
const ORIGIN: Record<string, string> = { wreck: '船撞散在礁石上', war: '為了躲一場戰爭', banished: '老家不讓他們住了', hunger: '老家已經沒有東西吃', drifted: '在海上漂了好多天', debt: '為了躲債' };
const FAILED: Record<string, string> = { frost: '霜', drought: '旱災', rain: '雨', blight: '枯病' };

function clause(w: WorldState, c: Claim): string {
  const a = who(w, c.who), b = who(w, c.to), place = c.place === null ? '' : placeOf(w, c.place), at = place && `在${place}`, n = c.count ?? 0;
  if (c.marvel) return marvelText(w, c, a, b);
  switch (c.act) {
    case 'founded': return `${ORIGIN[c.thing ?? ''] ?? '從很遠的地方來'}，${a}帶著${people(n)}${at}上岸，建了這個村子`;
    case 'starved': return `一場飢荒奪走了${people(n)}`;
    case 'storm': return `${place && `${place}的`}一場風暴奪走了${people(n)}`;
    case 'drowned': return n <= 1 ? `${a}${at}淹死了` : `${a}和另外${people(n - 1)}${at}淹死了`;
    case 'plague': return `${c.to ? `${b}帶來的` : ''}${c.thing ? names.sickness(c.thing) : '疫病'}奪走了${people(n)}`;
    case 'failed-harvest': return `${FAILED[c.thing ?? ''] ?? '壞天氣'}毀了全部的收成`;
    case 'stole': return `${a}偷了${b}的${goods(c.thing ?? 'food')}`;
    case 'killed': return `${a}${at}殺了${b}`;
    case 'burned': return `${a}燒了${b}的房子`;
    case 'fed': return `${a}在${b}一家挨餓的時候送去糧食，什麼也沒要`;
    case 'saved': return `${a}${at}把${b}從鬼門關拉了回來`;
    case 'wed': return `${a}和${b}成了親，沒有一個人贊成`;
    case 'betrayed': return c.to ? `${a}背著${b}有了別人` : `${a}有一門親事，同時還有一個情人`;
    case 'banished': return `${a}以${CRIME[c.thing ?? ''] ?? '犯罪'}的罪名把${b}趕出了島`;
    case 'put-to-death': return `${a}以${CRIME[c.thing ?? ''] ?? '犯罪'}的罪名處死了${b}`;
    case 'spared': return `${a}放走了有罪的親戚${b}`;
    case 'warred': return `${a}和${b}${at}打了一場，死了${people(n)}`;
    case 'made-peace': return `${a}讓${pair(c.thing)}講和了`;
    case 'taught': return `${a}教會了全村${CRAFT[c.thing ?? ''] ?? '一門手藝'}`;
    case 'raised-stone': return `${a}立起了${place || '一塊石頭'}`;
    case 'arrived': return c.to ? `${a}渡海回來了，就是失蹤的${b}的孩子` : `${a}${at}從海裡走上岸`;
    case 'left': return `${a}${place && `從${place}`}坐船走了，再也沒有回來`;
    case 'overthrew': return `${a}把頭人${b}拉下了椅子`;
    case 'split': return `${a}走出${house(c.thing ?? '')}，另立了一家`;
    case 'sign': switch (c.thing) {
      case 'comet': return '村子上空停了一顆拖著尾巴的星星';
      case 'eclipse': return '太陽在正午暗了下來';
      case 'glow': return `${place && `${place}的`}海在夜裡發光`;
      case 'red-moon': return '月亮升起來是紅的';
      case 'old-bones': return `有人${at}挖出了比村子還老的骨頭`;
      case 'red-sea': return `${place && `${place}的`}海變紅了`;
      case 'fire': return `${place || '樹林'}燒了起來`;
      default: return '天上出現了一個兆頭';
    }
    case 'ashore': return c.thing === 'whale' ? `一頭鯨魚${at}擱淺了` : `一艘船漂上了${place || '岸'}，船上一個人也沒有`;
    case 'feat': { const what = (c.thing ?? '').replace('-died', ''), x = FEATS[what]?.[(c.thing ?? '').endsWith('-died') ? 1 : 0] ?? '做了一件沒有人做過的事'; return `${a}${c.to ? `為了${b}，` : ''}${x.replace('{place}', place || '山裡')}`; }
    case 'buried': return `${place || '山'}塌了下來，埋了${people(n)}`;
    case 'sacrificed': return `${a}${at}把${b}獻給了島，好讓村子活下去`;
    case 'martyred': return `${a}因為說了實話，死在${b}的一句話上`;
    case 'guarded': return `${a}藏起最後的種子，好讓村子還有下一次收成`;
    case 'took-for-poor': return `${a}從${b}滿滿的屋裡拿了糧食，分給挨餓的人`;
    case 'seized': return c.thing === 'stones' ? `${a}趁夜裡移動了${b}的界石` : `${b}還不出債，${a}就拿走了${goods(c.thing ?? 'land')}`;
    case 'hoarded': return `別人挨餓的時候，${a}藏著糧食`;
    case 'abandoned': return `${a}${at}丟下${b}不管，人就淹死了`;
    case 'broke-taboo': return `${a}${at}犯了禁忌`;
    case 'blamed': return `大家把${DISASTER[c.thing ?? ''] ?? '災禍'}算在${a}頭上`;
    case 'found': return `${a}找到了一樣東西`;
  }
}

const DID: Record<Deed, string> = {
  'stole-food': '偷了鄰居的東西', 'shed-blood': '殺了鄰居', 'broke-oath': '違背了誓言', 'turned-away-guest': '把上門的陌生人趕走', 'fouled-spring': '弄髒了泉水', cursed: '詛咒了村子', 'hid-food': '藏了糧食', 'crossed-taboo': '犯了禁忌',
  'burned-house': '燒了鄰居的房子', 'left-to-drown': '眼睜睜讓朋友淹死', 'took-land': '占了窮鄰居的地', 'shared-food': '把最後的糧食分給了大家', 'made-peace': '出面講和', 'saved-life': '拚了命去救別人', 'gave-craft': '教會全村一門新手藝',
  omen: '早就說過會這樣', nursed: '在沒有人肯靠近的時候守著病人', 'gave-self': '走進海裡，拿自己換了大家', 'stood-watch': '在岸邊站了九夜沒有睡', 'woke-thing': '把一樣怪東西帶進了村子', 'raised-thing': '把一樣怪東西帶進了村子',
};
const did = (w: WorldState, b: Because): string => (b.thing !== undefined ? `把${names.reading(w.things[b.thing]!.kind, b.reading!)}帶進了村子` : b.craft ? `教會了全村${CRAFT[b.craft]}` : DID[b.deed]);
function because(w: WorldState, c: Claim): string {
  const b = c.because!, f = who(w, b.who);
  if (b.deed === 'omen') return `${signName(b.sign)}早就預告過了`;
  if (GOOD_DEEDS.has(b.deed)) return `一直到${f}${did(w, b)}，事情才過去`;
  return ['banished', 'put-to-death', 'blamed'].includes(c.act) ? `這是自找的：${f}${did(w, b)}` : `會這樣，是因為${f}${did(w, b)}`;
}

/** The last turn of an object's story. */
export function turned(w: WorldState, how: TurnKind, f: Figure | null): string {
  const a = who(w, f);
  switch (how) {
    case 'woke': return `它在${f ? a : '大家'}面前動了起來`;
    case 'stopped': return '它不再出聲了';
    case 'broke': return `${a}把它弄壞了`;
    case 'worn': return '它太老，散掉了';
    case 'stolen': return f ? `${a}偷走了它` : '它給人偷走了，沒有人知道是誰';
    case 'quarrel': return `${a}說它該歸自己`;
    case 'given': return `${a}把它送給了全村`;
    case 'sunk': return `${a}把它還給了海`;
    case 'buried': return `${a}把它埋進了土裡`;
    case 'burned': return `${a}把它燒了`;
    case 'grave': return `${a}帶著它進了墳墓`;
    case 'lost': return `${a}把它弄丟了`;
    case 'copied': return `${a}用木頭又做了一個`;
    case 'back': return `它不見了，${a}又把它找了回來`;
  }
}
function bond(kind: string, other: string): string {
  switch (kind) {
    case 'pair': return `它跟${other}是一對`;
    case 'foes': return `它不能跟${other}放在同一間屋裡`;
    case 'parts': return `它是${other}的一塊`;
    default: return `${other}是它生的`;
  }
}
/** What more there is to say about an object. */
function rest(w: WorldState, c: Claim): string[] {
  const l = c.lore!, blow = l.brought && (BLOW[l.brought.act] ?? '壞年頭');
  return [
    ...(l.brought ? [l.brought.good ? `之後${blow}就過去了` : `之後就來了${blow}`] : []),
    ...(l.mate ? [bond(l.mate.bond, names.reading(w.things[l.mate.thing]!.kind, l.mate.reading))] : []), ...(l.turn ? [`最後，${turned(w, l.turn.how, l.turn.who)}`] : []),
  ];
}
const found = (w: WorldState, c: Claim): string => `${who(w, c.who)}${c.place === null ? '' : `在${placeOf(w, c.place)}`}找到了${names.reading(w.things[c.lore!.thing]!.kind, c.lore!.reading)}`;
/** A belief in full. */
export function tell(w: WorldState, c: Claim): string {
  const all = c.lore && !c.marvel ? [found(w, c), `那是${READINGS[w.things[c.lore.thing]!.kind]![c.lore.reading]!.gloss}`] : [clause(w, c)];
  if (c.lore) all.push(...rest(w, c));
  if (c.because) all.push(because(w, c));
  if (c.moral) all.push(rule(w, c.moral));
  return all.map((s) => `${s}。`).join('');
}
/** The same as a clause. */
export const story = (w: WorldState, c: Claim): string => (c.lore && !c.marvel ? found(w, c) : clause(w, c));
/** What somebody did, without saying who. It follows 他 or stands alone, so the three stories that begin with something else are turned around. */
export function deed(w: WorldState, c: Claim, id: number): string | undefined {
  if (c.who?.person === id && !c.marvel && !c.lore) {
    if (c.act === 'founded') return `帶著${people(c.count ?? 0)}${c.place === null ? '' : `在${placeOf(w, c.place)}`}上岸，建了這個村子`;
    if (c.act === 'seized' && c.thing !== 'stones') return `趁${who(w, c.to)}還不出債，拿走了${goods(c.thing ?? 'land')}`;
    if (c.act === 'hoarded') return '在別人挨餓的時候藏著糧食';
  }
  const text = story(w, c), start = mark(id);
  // "Zern and two others drowned" has no part that is Zern's alone.
  return text.startsWith(start) && !/^(?:和|找到的)/.test(text.slice(start.length)) ? text.slice(start.length) : undefined;
}

/** Habits that have to do with no object, by the words the engine has for them. They follow 不可以. */
const HABIT: Record<string, string> = {
  'whistle by the sea': '在海邊吹口哨', 'point at the horizon': '用手指著海平線', 'hang a wet coat upside down': '把溼外套倒著晾', 'leave an oar standing up': '把槳豎著放', 'look back when a boat leaves': '在船離岸時回頭看', 'step over a net': '從漁網上跨過去',
  'wish a rower good luck': '祝划船的人好運', 'count the sick aloud': '把病人數出聲來', 'sleep with a door open': '開著門睡覺', 'drink before sunrise': '在日出以前喝水', 'sneeze without saying sorry': '打了噴嚏不說對不起', 'sit in a chair that is still warm': '坐還沒涼的椅子',
  'count the grain aloud': '把穀子數出聲來', 'eat standing up': '站著吃飯', 'scrape an empty pot': '刮空鍋子', 'say that they are full': '說自己吃飽了', 'step over a plough': '從犁上跨過去', 'praise a field out loud': '開口誇一塊田', 'point at a cloud': '用手指著雲',
  'carry a knife after dark': '在天黑以後帶刀', 'call a name twice at night': '在夜裡把一個名字喊兩次', 'pass a blade from hand to hand': '把刀直接遞到別人手上', 'walk home the way they came': '照原路走回家', 'carry fire between two houses': '把火從一家端到另一家', 'light three lamps from one flame': '用同一個火苗點三盞燈',
  'poke a neighbor\'s fire': '撥鄰居家的火', 'look up at the night sky': '抬頭看夜裡的天', 'go bareheaded after dark': '在天黑以後不戴帽子', 'wave at the moon': '向月亮揮手', 'turn a boat over on the landing beach': '在上岸的海灘把船翻過來', 'ask why the founders left home': '問祖先為什麼離開老家',
  'land on the left foot': '用左腳上岸', 'touch the tools of the dead': '碰死人的工具', 'take payment for teaching': '教人東西還收謝禮', 'finish a job on the day it was begun': '把一件事在開工當天做完', 'walk around a stone against the sun': '逆著太陽繞石頭走', 'count the standing stones': '數立著的石頭',
  'lean on a stone': '靠在石頭上', 'swim alone': '一個人游泳', 'turn back once a journey has begun': '出了門又折回來', 'say "easy" before a thing is done': '在事情做完以前說「簡單」', 'thank the sea aloud': '出聲謝謝海', 'let go of a rope first': '搶先放開繩子',
  'turn their back on the sea': '背對著海', 'throw a bone into the water': '把骨頭丟進水裡', 'take the first thing the tide brings': '撿潮水送來的第一樣東西', 'shout in the hills': '在山裡大喊', 'roll a stone downhill': '把石頭滾下山', 'lend a spoon after dark': '在天黑以後借湯匙給人',
  'look into another family\'s basket': '往別人家的籃子裡看', 'step over a boundary stone': '從界石上跨過去', 'plough on a full moon': '在滿月時犁田', 'say goodbye twice': '說兩次再見', 'sweep toward the door': '朝著門口掃地', 'untie another person\'s boat': '解開別人的船', 'ask a stranger\'s name before supper': '晚飯以前就問陌生人的名字',
  'count a guest\'s bags': '數客人帶了幾包東西', 'swear on a full stomach': '吃飽了才發誓', 'shake hands across a doorway': '隔著門檻握手', 'sharpen a hoe on a feast day': '在過節時磨鋤頭', 'throw a stone over a wall': '把石頭丟過牆', 'raise a hand at a table': '在飯桌上動手',
  'leave a table angry': '帶著氣離開飯桌', 'refuse a second bowl': '推掉第二碗', 'thank a cook before eating': '還沒吃就謝煮飯的人',
};
/** The thing by its name where the engine only says "it". `of`: what the reader knows the thing as. */
const named = (x: Asked, text: string, of: { kind: string; reading: string } | null): string => (of ? text.replace(x.kind === 'gnome' ? /[他它]/ : /它/, names.reading(of.kind, of.reading)) : text);
/** What people do or must not do, by the words the engine has for it. */
export function act(text: string | undefined, of: { kind: string; reading: string } | null = null): string | undefined {
  if (text === undefined) return undefined;
  const x = asked(text), r = x && READINGS[x.kind]![x.reading]!;
  return x && r ? named(x, x.as === 'feast' ? r.feast!.act : r[x.as]!, of) : HABIT[text];
}
const bySea = (w: WorldState, m: Moral, kinds: readonly string[]): boolean => kinds.includes(w.places[m.place!]!.kind);
/** What a custom asks for, as a sentence without its full stop. */
export function rule(w: WorldState, m: Moral, of: { kind: string; reading: string } | null = null): string {
  const f = (): string => who(w, m.figure!), place = (): string => placeOf(w, m.place!);
  switch (m.kind) {
    case 'shun-place': return bySea(w, m, ['cove', 'reef']) ? `誰都不可以把船划到${place()}` : `誰都不可以到${place()}去`;
    case 'shun-food': return `誰都不可以吃${names.food(m.food!)}`;
    case 'shun-family': return `誰都不可以跟${f()}結親`;
    case 'bar-from-rule': return `${f()}的人永遠不可以當頭人`;
    case 'share-food': return '誰家有糧食，誰家就得分出來';
    case 'punish-theft': return '偷東西的人絕對不能原諒';
    case 'punish-blood': return '流了血就得償還';
    case 'forgive-debts': return '舊債應該一筆勾銷';
    case 'welcome-strangers': return '海上來的陌生人一定要收留';
    case 'honor': return `大家都要敬重${f()}`;
    case 'remember': return '每年都要記得死去的人';
    case 'keep-peace': return '誰都不可以對鄰居動手';
    case 'offering': return bySea(w, m, ['cove', 'reef', 'spring', 'marsh']) ? `第一批漁獲裡最好的，要還給${place()}` : `收成裡最好的，要留在${place()}`;
    case 'keep-fire': return `${place()}的火要整夜燒著`;
    case 'close-doors': return '從海上來的人，一個都不准上岸';
    case 'wash': return '碰麵包或病人以前，一定要先洗手';
    case 'unname': return `絕對不可以說出${f()}的名字`;
    case 'shun-act': return `誰都不可以${act(m.act, of)}`;
    case 'empty-seat': return '每張飯桌都要空出一個位子';
    case 'must-act': return `人人都要${act(m.act, of)}`;
    case 'thing-feast': return `每年一次，全村${act(m.act, of)}`;
  }
}
/** The name of a feast, by the name the engine has for it. */
export function feast(m: Moral): string {
  const x = asked(m.act);
  return x ? READINGS[x.kind]![x.reading]!.feast!.name : '那個節';
}
/** The same where only the name is known. */
export const feastNamed = (name: string): string => { for (const o of OBJECTS) for (const r of o.readings) if (r.feast?.name === name) return READINGS[o.id]![r.key]!.feast!.name; return '那個節'; };
/** Days of remembrance, and faiths that go by what happened. */
const DAY: Partial<Record<Claim['act'], string>> = { storm: '風暴日', drowned: '溺者日', starved: '挨餓日', 'failed-harvest': '空田日', plague: '病者日', sign: '兆頭日', buried: '山崩日' };
const OF: Partial<Record<Claim['act'], string>> = { plague: '疫病', storm: '風暴', starved: '荒年', drowned: '溺者', sign: '兆頭', buried: '山崩' };
/** What a custom was called in a year. */
export function customName(w: WorldState, c: Custom, year: number, of: { kind: string; reading: string } | null = null): string {
  const m = c.was.find((x) => year <= x.until)?.moral ?? c.moral, f = (): string => who(w, m.figure!), place = (): string => placeOf(w, m.place!);
  if (c.kind === 'religion') return `${faith(w, c, year)}信仰`;
  switch (m.kind) {
    case 'shun-place': return `${place()}的禁令`;
    case 'shun-food': return `不吃${names.food(m.food!)}的規矩`;
    case 'shun-family': return `不跟${f()}結親的規矩`;
    case 'bar-from-rule': return `${f()}不得當頭人的規矩`;
    case 'share-food': return '開倉的規矩';
    case 'punish-theft': return '治賊的規矩';
    case 'punish-blood': return '血債的規矩';
    case 'forgive-debts': return '忘掉舊債的規矩';
    case 'welcome-strangers': return '開門的規矩';
    case 'honor': return `${f()}節`;
    case 'remember': return DAY[w.versions[c.founding]!.claim.act] ?? '亡者日';
    case 'keep-peace': return '和氣日';
    case 'offering': return `${place()}還禮日`;
    case 'keep-fire': return `${place()}夜火的規矩`;
    case 'close-doors': return '封岸的規矩';
    case 'wash': return '洗手的規矩';
    case 'unname': return `不提${f()}的規矩`;
    case 'shun-act': return `不可以${act(m.act, of)}的規矩`;
    case 'empty-seat': return '空位之夜';
    case 'must-act': return `${act(m.act, of)}的規矩`;
    case 'thing-feast': return feast(m);
  }
}
/** What a faith is a faith in, for its own name and for the name of a paper. */
export function faith(w: WorldState, c: Custom, year = 9999999): string {
  const m = c.was.find((x) => year <= x.until)?.moral ?? c.moral, { marvel, lore, act: what } = w.versions[c.founding]!.claim;
  if (lore) return names.reading(w.things[lore.thing]!.kind, lore.reading);
  if (marvel) return MARVEL_FAITH[marvel] ?? '老故事';
  if (m.kind === 'offering' || m.kind === 'shun-place') return placeOf(w, m.place!);
  return m.kind === 'honor' ? who(w, m.figure!) : OF[what] ?? '老故事';
}
