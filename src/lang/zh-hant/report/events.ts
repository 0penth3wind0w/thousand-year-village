/** True events as plain sentences in Traditional Chinese, for the finale. People are marks. */
import type { TrueEvent, WorldState } from '../../../engine/types.ts';
import { role, roles } from '../../../report/look.ts';
import { mark } from '../../facts.ts';
import { names } from '../names.ts';
import { OBJECTS, READINGS } from '../objects.ts';
import { count, list, people } from '../words.ts';
import { signName } from './marvels.ts';
import { CRAFT, CRIME, DISASTER, FIRST, goods, house, placeOf } from './nouns.ts';
import { act, customName } from './tell.ts';

const ORIGIN: Record<string, string> = { wreck: '船在礁石上撞散了', war: '他們在躲一場戰爭', banished: '老家把他們趕了出來', hunger: '老家已經沒有東西吃', drifted: '船沒了帆，漂了十一天', debt: '他們還不出債，逃了出來' };
const FAILED: Record<string, string> = { frost: '晚來的霜凍死了作物', drought: '乾旱曬死了作物', rain: '雨下個不停，作物都爛了', blight: '枯病毀了作物' };
const LIE: Record<string, string> = { hoard: '偷藏糧食', bribe: '收了禮就給方便', kin: '判案只向著自家人', mad: '腦子糊塗了', well: '弄髒了泉水' };
/** What the finder was doing: 正在…. */
export const ERRANDS: Record<string, string> = {
  water: '打水', washing: '洗衣服', plough: '犁田', hoeing: '鋤草', tide: '沿著潮線走', net: '收網', visit: '掃墓', firewood: '撿柴', goat: '找山羊', shortcut: '抄近路', mussels: '採淡菜', reeds: '割蘆葦', stuck: '把一隻腳從泥裡拔出來',
  eggs: '撿鳥蛋', dare: '跟人打賭爬高', playing: '玩耍', digging: '挖地', rafters: '清理屋梁', visiting: '作客', 'visit-again': '作客',
};
const THEN: Record<string, string> = { kept: '把它留了下來', given: '把它交給頭人', left: '把它留在原地', buried: '把它埋了', sunk: '把它丟進海裡', returned: '把它還給原主' };
const the = (w: WorldState, thing: number): string => { const x = OBJECTS[w.things[thing]!.kind]!; return `那${x[1]}${x[0]}`; };
const an = (w: WorldState, thing: number): string => { const x = OBJECTS[w.things[thing]!.kind]!; return `一${x[1]}${x[0]}`; };
const span = (n: number): string => (n < 1 ? '不到一年' : `${count(n)}年`);

export function event(w: WorldState, e: TrueEvent): string {
  const d = e.data, dead = Number(d['deaths'] ?? 0), at = e.place === null ? '村裡' : placeOf(w, e.place), n = (r: string): string => { const id = role(e, r); return id === null ? '有人' : mark(id); }, all = (r: string): string => list(roles(e, r).map(mark));
  const fam = (x: unknown): string => house(String(x)), custom = (): string => customName(w, w.customs[Number(d['custom'])]!, e.year), crime = CRIME[String(d['crime'])] ?? '犯罪', what = String(d['what']), thing = (): string => the(w, Number(d['thing']));
  switch (e.type) {
    case 'founding': return `${people(Number(d['count']))}由${n('leader')}帶頭，在${at}上岸，建了村子。${ORIGIN[String(d['origin'])]}。`;
    case 'harvest-failure': return `${FAILED[String(d['how'])]}${Number(d['share']) < 45 ? '，大半的田什麼也沒收到' : '，收成很差'}。`;
    case 'bounty': return '那是好幾年來最好的收成。';
    case 'famine': { const y = Number(d['years'] ?? 1), long = y > 1 ? `一連餓了${count(y)}年` : '全村挨餓'; return dead === 0 ? `${long}，不過沒有人死。` : `飢荒${y > 1 ? `前後${count(y)}年` : ''}餓死了${people(dead)}。`; }
    case 'famine-end': return '飢荒過去了。';
    case 'storm': return dead > 0 ? `一場大風暴打在${at}，死了${people(dead)}${dead <= 2 && roles(e, 'dead').length > 0 ? `：${all('dead')}` : ''}。` : `一場風暴掃過${at}，毀了存糧。`;
    case 'boat-lost': { const lost = roles(e, 'dead'); return lost.length === 0 ? `一條船在${at}外沉了，船上${people(Number(d['crew']))}都上了岸。` : `一條船在${at}外沉了，淹死了${all('dead')}${roles(e, 'survivor').length > 0 ? `，活下來的是${all('survivor')}` : ''}。`; }
    case 'fish-gone': return `${at}的網子收上來是空的。那裡的魚給捕得太兇了。`;
    case 'woods-bare': return `${at}差不多砍光了。`;
    case 'cold-turn': return '夏天變冷了，而且就這麼一直冷著。';
    case 'warm-turn': return '連著好些年又長又暖，就從這時開始。';
    case 'plague': return `${names.sickness(String(d['name']))}${d['again'] ? '又回來了' : '傳了開來'}${e.who.length > 0 ? `，是${n('carrier')}帶來的` : ''}${dead > 0 ? `，死了${people(dead)}` : '，不過沒有人死'}。`;
    case 'stores-spoiled': return what === 'rats' ? '老鼠鑽進糧倉，毀了很多存糧。' : '糧倉發了霉，毀了很多存糧。';
    case 'sign': switch (what) {
      case 'comet': return `天上有一顆拖著尾巴的星星，掛了${count(Number(d['nights']))}夜。`;
      case 'eclipse': return '太陽在正午暗了下來，鳥都不叫了。';
      case 'glow': return `${at}的海發了${count(Number(d['nights']))}夜的藍光。`;
      case 'red-moon': return '月亮升起來是暗紅色的。';
      default: return `${n('finder')}在${at}挖出了人骨，比村子老得多。`;
    }
    case 'red-tide': return `${at}的海變紅了，那裡的貝類有毒。`;
    case 'stranding': return what === 'whale' ? `一頭鯨魚在${at}擱淺，全村吃得很飽。` : `一艘船漂上${at}，船上一個人也沒有。`;
    case 'wildfire': return `火燒掉了大半個${at}。`;
    case 'landslide': return `${at}塌了一塊，埋掉了${names.place(String(d['field']))}的好土${dead > 0 ? `，死了${people(dead)}` : ''}。`;
    case 'feat': { const died = !!d['died'], loved = role(e, 'loved') === null ? '' : `為了讓${n('loved')}看見，`; switch (what) {
      case 'swim': return `${loved}${n('hero')}${died ? '想繞著島游一圈，淹死了' : '繞著整座島游了一圈'}。`;
      case 'row': return `${loved}${n('hero')}一個人從${at}划船出去${died ? '，想看看外面有什麼，再也沒有人見過' : '，九天以後回來了'}。`;
      case 'climb': return `${loved}${n('hero')}${died ? `爬${at}，摔死了` : `爬上了${at}，以前沒有人爬上去過`}。`;
      case 'winter': return `${loved}${n('hero')}${died ? `想一個人在${at}過冬，凍死了` : `一個人在${at}過了一整個冬天`}。`;
      default: return `${loved}${n('hero')}${died ? `扛一塊大石頭上${at}，給壓死了` : `把一塊大石頭扛上了${at}`}。`;
    } }
    case 'blackmail': return `${n('blackmailer')}知道${n('squeezed')}${over(e)}，拿了${goods(what)}，答應不說。`;
    case 'moved-stones': return `${n('thief')}夜裡移動了${at}的界石，占了${n('victim')}一長條地${d['noticed'] ? '' : '，沒有人發覺'}。`;
    case 'plot': return `${n('schemer')}四處散布謠言，說頭人${n('elder')}${LIE[String(d['lie'])]}。`;
    case 'turned-away': return `一條破船從海上載來${people(Number(d['count']))}。村子不讓他們上岸，喊得最大聲的是${n('gatekeeper')}。`;
    case 'birth': return d['unwed'] ? `${n('mother')}和${n('father')}生了${n('child')}，孩子的父親另有家室。沒有人瞞著這件事。` : d['hidden'] ? `${n('mother')}生了${n('child')}，從來沒有說過${n('father')}不是孩子的父親。` : `${n('child')}出生了。`;
    case 'death': return `${n('dead')}過世，${d['age']}歲。`;
    case 'marriage': return `${all('spouse')}成了親。`;
    case 'elopement': return `${all('spouse')}成了親，${e.causes.some((c) => c.kind === 'custom') ? '犯了禁忌' : '兩家當時正在結仇'}。`;
    case 'adoption': return `${n('guardian')}收養了${all('orphan')}。`;
    case 'jilted': return `${n('jilted')}愛過${n('loved')}，一直沒有原諒${n('rival')}。`;
    case 'inheritance': return `${n('heir')}繼承了${n('dead')}的東西。`;
    case 'inheritance-quarrel': return `${n('claimant')}和${n('heir')}為了${n('dead')}留下的東西吵了起來${d['item'] ? `，尤其是${names.item(String(d['item']))}` : ''}。`;
    case 'house-split': return d['calm'] ? `${fam(d['from'])}住不下了，${n('founder')}搬出來，另立了${fam(d['name'])}。` : `${n('founder')}一氣之下走出${fam(d['from'])}，另立了${fam(d['name'])}。`;
    case 'family-end': return `${n('last')}一走，${fam(d['name'])}就絕了，前後${span(Number(d['years']))}。`;
    case 'gift': return `${n('giver')}送糧食給${n('receiver')}一家，什麼也沒要。`;
    case 'loan': return `${n('borrower')}向${n('lender')}借了糧食。`;
    case 'seizure': return `為了一筆欠了${span(Number(d['years']))}的債，${n('lender')}拿走了${n('debtor')}的${goods(what)}。`;
    case 'theft': return `${n('thief')}偷了${n('victim')}的${d['thing'] === undefined ? goods(what) : thing().slice(1)}${d['caught'] ? '，給人抓到了' : '，從來沒有人懷疑過'}。`;
    case 'false-accusation': return `${n('accuser')}說${n('accused')}偷了${goods(what)}。真正的小偷是${n('thief')}。`;
    case 'affair': return `${all('lover')}偷偷成了一對情人。`;
    case 'secret-out': return secretOut(e);
    case 'quarrel': return `${n('aggressor')}${taunt(w, e)}。`;
    case 'beating': return `${n('aggressor')}把${n('target')}打成重傷。`;
    case 'arson': return `${n('aggressor')}放火燒了${n('target')}的房子${d['dead'] === undefined ? '' : `，${mark(Number(d['dead']))}死在裡面`}。`;
    case 'murder': return `${n('killer')}在${at}殺了${n('victim')}${d['hidden'] ? '，沒有人知道是誰做的' : ''}。`;
    case 'feud': return `${fam(d['a'])}和${fam(d['b'])}從此公開結仇。`;
    case 'feud-end': {
      const how = d['how'] === 'gone' ? '有一邊的人不在了，結仇也就完了' : d['how'] === 'marriage' ? `${all('spouse')}成了親，兩家看在這門親事上和好了` : d['how'] === 'peacemaker' ? `${n('peacemaker')}出面，把兩家勸和了` : '兩家都累了，慢慢就不提了';
      return `${fam(d['a'])}和${fam(d['b'])}結仇${span(Number(d['years']))}，${dead === 0 ? '沒有死人' : `死了${people(dead)}`}。${how}。`;
    }
    case 'war': return `${fam(d['a'])}和${fam(d['b'])}在${at}打了一場，${dead === 0 ? '不知怎麼的，沒有人死' : `死了${people(dead)}`}。`;
    case 'reconciled': return `${n('peacemaker')}跟${n('foe')}和好了。`;
    case 'rescue': return `${n('hero')}把${n('saved')}從${e.place !== null && ['cove', 'reef'].includes(w.places[e.place]!.kind) ? '水裡拉了上來' : '塌掉的東西底下拉了出來'}${d['enemies'] ? '，雖然兩個人是仇家' : ''}。`;
    case 'fine': return `${n('elder')}罰了${n('guilty')}，罪名是${crime}。`;
    case 'exile': return `${n('elder')}把${n('guilty')}趕出了島，罪名是${crime}。`;
    case 'execution': return `${n('elder')}處死了${n('guilty')}，罪名是${crime}。`;
    case 'pardon': return `${n('guilty')}犯了${crime}的罪，${n('elder')}把人放了，因為是自家親戚。`;
    case 'elder': return `${n('elder')}當上了頭人。`;
    case 'elder-contest': return `${n('elder')}當上了頭人，${n('rival')}大聲反對過。`;
    case 'elder-fall': return `${n('rebel')}帶著全村，把頭人${n('elder')}拉下了椅子。`;
    case 'discovery': { const c = String(d['craft']); if (!d['again']) return `${n('finder')}${FIRST[c]}。`; const x = e.causes.find((q) => q.kind === 'event' && w.events[q.event]!.type === 'lost-craft'), y = x && x.kind === 'event' ? e.year - w.events[x.event]!.year : 0; return `${CRAFT[c]}的本事失傳${y < 1 ? '不到一年' : `${count(y)}年`}以後，${n('finder')}又自己想了出來。`; }
    case 'lost-craft': return `${n('last-knower')}是最後一個會${CRAFT[String(d['craft'])]}的人。這門手藝就失傳了。`;
    case 'heirloom': return `${n('maker')}做了一件少見的好東西：${names.item(String(d['item']))}。`;
    case 'monument': { const p = placeOf(w, w.places[e.place!]!.size); return d['why'] === 'dead' ? `${n('raiser')}在${p}為死去的人立了一塊石頭。` : `${n('raiser')}在${p}立了一塊石頭，希望永遠不要有人忘記自己。`; }
    case 'castaway': return `${list(e.who.map((x) => mark(x.person)))}給海浪沖上${at}，就留了下來。`;
    case 'return': return `${n('returner')}回到了村子，是${d['exile'] ? '當年給趕走的' : '很久以前離開的'}${n('parent')}的孩子。`;
    case 'departure': return `${n('leaver')}從${at}坐船離開，再也沒有人見過。`;
    case 'input': return d['thing'] === undefined ? '有人在島上留下了一樣東西。' : `有人在${at}留下了${an(w, Number(d['thing']))}。`;
    case 'find': if (d['why'] === 'visiting') return `${n('finder')}看見${thing()}藏在${n('keeper')}家裡${d['then'] === 'returned' ? '，後來它回到了原主手上' : ''}。`;
      return `${d['age']}歲的${n('finder')}${ERRANDS[String(d['why'])] ? `${ERRANDS[String(d['why'])]}的時候` : '路過'}${e.place === null ? '' : `，在${at}`}${d['again'] ? `又找到了${thing()}` : `找到了${an(w, Number(d['thing']))}`}，把它當成${READINGS[w.things[Number(d['thing'])]!.kind]![String(d['reading'])]!.gloss}，${THEN[String(d['then'])]}。`;
    case 'thing-woke': return `${thing()}在${n('witness')}面前做了它本來就會做的事。`;
    case 'thing-quarrel': return `${n('claimant')}向${n('keeper')}討${thing()}，${d['won'] ? '討到了' : '沒有討到'}。`;
    case 'thing-given': return `${n('giver')}把${thing()}送給了全村。`;
    case 'thing-copied': return `${n('maker')}照著${thing()}做了一個，什麼也不會。`;
    case 'thing-end': switch (d['how']) {
      case 'stopped': return `${thing()}不動了。`;
      case 'broke': return `${n('culprit')}弄壞了${thing()}。`;
      case 'worn': return `${thing()}終於散掉了。`;
      case 'lost': return `${n('loser')}${e.place === null ? '' : `在${at}`}弄丟了${thing()}。`;
      case 'grave': return `${n('dead')}下葬的時候，${thing()}也一起埋了。`;
      case 'burned': return `${n('caster')}認定是${thing()}害死了人，把它燒了。`;
      case 'sunk': return `${n('caster')}認定是${thing()}害死了人，把它丟進海裡。`;
      default: return `${n('caster')}認定是${thing()}害死了人，把它埋了。`;
    }
    case 'custom': return `在${n('champion')}的鼓吹下，${custom()}成了${{ holiday: '每年的節日', taboo: '禁忌', law: '規矩', religion: '信仰' }[w.customs[Number(d['custom'])]!.kind]}。`;
    case 'custom-end': return `${custom()}前後${span(Number(d['years']))}，${{ forgotten: '後來沒有人記得了', hunger: '因為大家太餓，沒有人守了', pointless: '它說的那些人都不在了，也就沒有意思了', split: '信的人吵成幾派，就散了' }[String(d['how'])]}。`;
    case 'custom-changed': { const c = w.customs[Number(d['custom'])]!, i = c.was.findIndex((x) => x.until === e.year); return `背後的故事變了，${custom()}也就改成了${customName(w, c, c.was[i + 1]?.until ?? 9999999)}。`; }
    case 'taboo-broken': { const m = w.customs[Number(d['custom'])]!.moral; return m.kind === 'shun-act' ? `有人看見${n('breaker')}${act(m.act)}，那是不可以的。` : `${n('breaker')}${d['hungry'] ? '餓得受不了，' : ''}破了${custom()}。`; }
    case 'feast-blood': return `在${custom()}上，${n('killer')}當著所有人的面殺了${n('victim')}。`;
    case 'religion': return `${n('prophet')}把老規矩收攏成一個信仰：${custom()}。`;
    case 'schism': return `信${custom()}的人分成兩派，一派跟著${n('side-a')}，一派跟著${n('side-b')}，吵的是誰的故事才對。`;
    case 'slander': return `${n('offended')}聽見${n('teller')}講一個老故事，讓${fam(d['family'])}很沒面子，就當成了侮辱。`;
    case 'scapegoat': return `全村把${DISASTER[String(d['for'])] ?? names.sickness(String(d['name']))}算在${n('blamed')}頭上，${d['deadly'] ? '把人殺了' : '把人趕走了'}。喊得最大聲的是${n('accuser')}。`;
    case 'defended': return `${n('accuser')}帶著一群人，要為${DISASTER[String(d['for'])] ?? '災禍'}找${n('saved')}算帳，${n('hero')}擋在前面，把他們趕了回去。`;
  }
}

function over(e: TrueEvent): string {
  const o = role(e, 'other') === null ? '某個人' : mark(role(e, 'other')!);
  return { affair: `偷偷跟${o}相好`, murder: `殺了${o}`, theft: `偷過${o}的東西`, child: '瞞著孩子的生父是誰' }[String(e.data['over'])] ?? '有事瞞著大家';
}
/** What an insult was: it follows the one who said it. */
function taunt(w: WorldState, e: TrueEvent): string {
  const id = role(e, 'target')!, x = mark(id);
  switch (e.data['about']) {
    case 'old-shame': {
      const c = e.causes.find((y) => y.kind === 'belief'), old = c && c.kind === 'belief' ? w.versions[c.version]?.claim.who?.person : undefined;
      return old === undefined ? `拿一個老故事笑${x}` : old === id ? `拿${x}自己當年的醜事笑人` : `拿${mark(old)}的老故事笑${x}`;
    }
    case 'begging': return `罵${x}是乞丐`;
    case 'debt': return `笑${x}欠債不還`;
    case 'father': return `叫${x}去找自己真正的父親`;
    case 'childless': return `笑${x}沒有孩子`;
    case 'stranger': return `叫${x}從哪裡來就游回哪裡去`;
    case 'thief': return `罵${x}是小偷`;
    case 'marriage': return `笑${x}的親事`;
    case 'inheritance': return `為了遺產罵${x}盜墓`;
    case 'coward': return `罵${x}是膽小鬼`;
    case 'boasts': return `笑${x}愛吹牛`;
    case 'wits': return `罵${x}是笨蛋`;
    default: return `說${x}的田丟人現眼`;
  }
}
function secretOut(e: TrueEvent): string {
  const k = mark(role(e, 'keeper')!), o = role(e, 'other') === null ? '某個人' : mark(role(e, 'other')!), g = role(e, 'gossip'), f = role(e, 'father'), y = Number(e.data['years']), ago = y <= 1 ? '' : `${count(y)}年前`, how = e.data['how'];
  // Whose child it was is the half of it that people did talk about.
  if (e.data['secret'] === 'child') return `事情傳了出來：${k}的孩子${o}，親生父親是${f === null ? '別人' : mark(f)}。`;
  const what = { theft: `${ago}偷了${o}的東西`, affair: `跟${o}有過一段情`, murder: `${ago}殺了${o}`, hoard: `在${e.year - y}年的飢荒裡，別人挨餓的時候藏著糧食`, coward: `${ago}丟下${o}淹死` }[String(e.data['secret'])] ?? '有一件事瞞著大家';
  return how === 'deathbed' ? `${k}臨死前承認，自己${what}。` : how === 'confessed' ? `${k}承認，自己${what}。` : how === 'witness' ? `${g === null ? '有人看見了，' : mark(g)}告訴大家，${k}${what}。` : `事情傳了出來：${k}${what}。`;
}

/** The same as a noun: 41年某人偷東西的事. It follows 為了, 說起 and 記得. */
export function brief(w: WorldState, e: TrueEvent): string | null {
  const d = e.data, y = `${e.year}年`, at = e.place === null ? '村裡' : placeOf(w, e.place), n = (r: string): string => { const id = role(e, r); return id === null ? '某人' : mark(id); }, all = (r: string): string => list(roles(e, r).map(mark));
  const fam = (x: unknown): string => house(String(x)), custom = (): string => customName(w, w.customs[Number(d['custom'])]!, e.year), what = String(d['what']), craft = CRAFT[String(d['craft'])], thing = (): string => the(w, Number(d['thing'])), it = (s: string): string => `${y}${s}的事`;
  switch (e.type) {
    case 'founding': return '建村的事';
    case 'harvest-failure': return `${y}的歉收`;
    case 'famine': return `${y}的飢荒`;
    case 'storm': return `${y}的風暴`;
    case 'boat-lost': return `${y}的船難`;
    case 'plague': return `${y}的${names.sickness(String(d['name']))}`;
    case 'cold-turn': return `${y}變冷的天氣`;
    case 'warm-turn': return `${y}變暖的天氣`;
    case 'death': return it(`${n('dead')}過世`);
    case 'marriage': case 'elopement': return it(`${all('spouse')}成親`);
    case 'jilted': return it(`${n('rival')}從${n('jilted')}身邊搶走${n('loved')}`);
    case 'inheritance': return it(`${n('heir')}拿到遺產`);
    case 'inheritance-quarrel': return it(`${n('claimant')}和${n('heir')}爭遺產`);
    case 'loan': return it(`${n('borrower')}借糧食`);
    case 'seizure': return it(`${n('lender')}拿走${n('debtor')}的${goods(what)}`);
    case 'theft': return it(`${n('thief')}偷${n('victim')}東西`);
    case 'false-accusation': return it(`${n('accuser')}冤枉${n('accused')}`);
    case 'affair': return `${all('lover')}那段情`;
    case 'secret-out': switch (d['secret']) {
      case 'affair': return it(`${n('keeper')}和${n('other')}的私情傳開`);
      case 'child': return it(`${n('other')}的身世傳開`);
      case 'murder': return it(`揭穿${n('keeper')}殺了${n('other')}`);
      case 'theft': return it(`揭穿${n('keeper')}偷東西`);
      case 'hoard': return it(`揭穿${n('keeper')}藏糧食`);
      default: return it(`揭穿${n('keeper')}丟下${n('other')}淹死`);
    }
    case 'quarrel': return it(`${n('aggressor')}${taunt(w, e)}`);
    case 'stores-spoiled': return it(what === 'rats' ? '糧倉鬧老鼠' : '糧倉發霉');
    case 'sign': return `${y}${signName(what)}`;
    case 'red-tide': return `${y}變紅的海`;
    case 'stranding': return `${y}上岸的${what === 'whale' ? '鯨魚' : '空船'}`;
    case 'wildfire': return `${y}${at}的大火`;
    case 'landslide': return `${y}${at}的山崩`;
    case 'feat': return it(`${n('hero')}${d['died'] ? '逞強送命' : '出風頭'}`);
    case 'blackmail': return it(`${n('blackmailer')}敲詐${n('squeezed')}`);
    case 'moved-stones': return it(`${n('thief')}移動${n('victim')}的界石`);
    case 'plot': return it(`${n('schemer')}造${n('elder')}的謠`);
    case 'turned-away': return it('把陌生人趕回海上');
    case 'woods-bare': return it(`${at}砍光`);
    case 'fish-gone': return it(`${at}捕不到魚`);
    case 'beating': return it(`${n('aggressor')}打傷${n('target')}`);
    case 'arson': return it(`${n('aggressor')}燒了${n('target')}房子`);
    case 'murder': return it(`${n('killer')}殺了${n('victim')}`);
    case 'feud': return it(`${fam(d['a'])}和${fam(d['b'])}結仇`);
    case 'war': return it(`${fam(d['a'])}和${fam(d['b'])}打起來`);
    case 'pardon': return it(`${n('elder')}放走${n('guilty')}`);
    case 'exile': return it(`把${n('guilty')}趕出島`);
    case 'execution': return it(`處死${n('guilty')}`);
    case 'fine': return it(`${n('elder')}罰${n('guilty')}`);
    case 'elder-contest': return it('爭頭人椅子');
    case 'elder-fall': return it(`頭人${n('elder')}給拉下椅子`);
    case 'discovery': return it(`${n('finder')}想出怎麼${craft}`);
    case 'lost-craft': return it(`${craft}失傳`);
    case 'castaway': return it(`${mark(e.who[0]!.person)}漂上岸`);
    case 'return': return it(`${n('returner')}回來`);
    case 'departure': return it(`${n('leaver')}離開`);
    case 'monument': return it('立石頭');
    case 'birth': return it(`${n('child')}出生`);
    case 'custom': case 'religion': return it(`有了${custom()}`);
    case 'custom-changed': return it(`${custom()}改名`);
    case 'custom-end': return it(`${custom()}結束`);
    case 'taboo-broken': return it(`${n('breaker')}破了${custom()}`);
    case 'feast-blood': return it(`${n('killer')}在節慶上殺了${n('victim')}`);
    case 'schism': return it('信的人分成兩派');
    case 'slander': return it(`${n('teller')}講了一個得罪人的故事`);
    case 'scapegoat': return it(`全村把氣出在${n('blamed')}身上`);
    case 'defended': return it(`${n('hero')}擋住一群人`);
    case 'gift': return it(`${n('giver')}送糧食給${n('receiver')}`);
    case 'rescue': return it(`${n('hero')}救了${n('saved')}`);
    case 'house-split': return it(`${fam(d['name'])}另立門戶`);
    case 'feud-end': return it(`${fam(d['a'])}和${fam(d['b'])}不再結仇`);
    case 'input': return it(`有人在${at}留下東西`);
    case 'find': return it(`${n('finder')}找到${thing()}`);
    case 'thing-woke': return it(`${thing()}動起來`);
    case 'thing-quarrel': return it(`${n('claimant')}和${n('keeper')}搶${thing()}`);
    case 'thing-given': return it(`把${thing()}送給全村`);
    case 'thing-copied': return it(`有人照著${thing()}做了一個`);
    case 'thing-end': return it(`${thing()}沒了`);
    default: return null;
  }
}
