/** True events as plain sentences in Japanese, for the finale. People are marks. */
import type { TrueEvent, WorldState } from '../../../engine/types.ts';
import { role, roles } from '../../../report/look.ts';
import { mark } from '../../facts.ts';
import { names, numeral } from '../names.ts';
import { OBJECTS, READINGS } from '../objects.ts';
import { list, people } from '../words.ts';
import { signName } from './marvels.ts';
import { CRAFT, CRIME, DISASTER, FIRST, goods, house, placeOf } from './nouns.ts';
import { act, customName } from './tell.ts';

const ORIGIN: Record<string, string> = { wreck: '船が岩で砕けたのである', war: '戦から逃れてきたのである', banished: '故郷を追い出されたのである', hunger: '飢えた国をあとにしてきたのである', drifted: '帆をなくして十一日漂ったすえのことである', debt: '返せない借りから逃げてきたのである' };
const FAILED: Record<string, string> = { frost: '遅い霜で作物が枯れた', drought: '日照りで作物が焼けた', rain: '長雨で作物が腐った', blight: '立ち枯れで作物がだめになった' };
/** After the elder's name and が. */
const LIE: Record<string, string> = { hoard: '食べ物を隠している', bribe: '贈り物をもらって手心を加えている', kin: '自分の身内の肩しか持たない', mad: 'おかしくなりかけている', well: '泉を汚した' };
/** What the finder was doing: "で" and "に" follow it. */
export const ERRANDS: Record<string, string> = {
  water: '水汲みの途中', washing: '洗い物の途中', plough: '犂を引く途中', hoeing: '草取りの途中', tide: '波打ち際を歩く途中', net: '網を引く途中', visit: '墓参りの途中', firewood: '薪拾いの途中', goat: '山羊を捜す途中', shortcut: '近道の途中', mussels: '貝採りの途中', reeds: '葦刈りの途中', stuck: '泥から足を抜く途中',
  eggs: '卵採りの途中', dare: '度胸試しに登る途中', playing: '遊びの途中', digging: '穴掘りの途中', rafters: '屋根裏の片付けの途中', visiting: 'よその家へ行った先', 'visit-again': 'よその家へ行った先',
};
const THEN: Record<string, string> = { kept: '手もとに置いた', given: '村おさに渡した', left: 'その場に残した', buried: '土に埋めた', sunk: '海に投げこんだ', returned: '持ち主に返させた' };
const the = (w: WorldState, thing: number): string => OBJECTS[w.things[thing]!.kind]!;
const span = (n: number): string => (n < 1 ? '一年足らず' : `${numeral(n)}年`);

export function event(w: WorldState, e: TrueEvent): string {
  const d = e.data, dead = Number(d['deaths'] ?? 0), at = e.place === null ? '村' : placeOf(w, e.place), n = (r: string): string => { const id = role(e, r); return id === null ? '誰か' : mark(id); }, all = (r: string): string => list(roles(e, r).map(mark)), two = (r: string): string => roles(e, r).map(mark).join('と');
  const fam = (x: unknown): string => house(String(x)), custom = (): string => customName(w, w.customs[Number(d['custom'])]!, e.year), crime = CRIME[String(d['crime'])] ?? '罪', what = String(d['what']), thing = (): string => the(w, Number(d['thing']));
  switch (e.type) {
    case 'founding': return `${people(Number(d['count']))}が${n('leader')}に率いられて${at}に上がり、村を開いた。${ORIGIN[String(d['origin'])]}。`;
    case 'harvest-failure': return `${FAILED[String(d['how'])]}。${Number(d['share']) < 45 ? 'ほとんどの畑で何も穫れなかった' : '穫り入れは乏しかった'}。`;
    case 'bounty': return '何年ぶりかの豊作だった。';
    case 'famine': { const y = Number(d['years'] ?? 1); return dead === 0 ? `村は${y > 1 ? `${numeral(y)}年` : ''}飢えたが、誰も死ななかった。` : `飢饉${y > 1 ? `が${numeral(y)}年続き、` : 'で'}${people(dead)}が死んだ。`; }
    case 'famine-end': return '飢饉は終わった。';
    case 'storm': return dead > 0 ? `大きな嵐が${at}を襲い、${people(dead)}が死んだ${dead <= 2 && roles(e, 'dead').length > 0 ? `（${all('dead')}）` : ''}。` : `嵐が${at}を吹き荒れ、蓄えがだめになった。`;
    case 'boat-lost': { const lost = roles(e, 'dead'); return lost.length === 0 ? `${at}の沖で舟が沈んだが、乗っていた${people(Number(d['crew']))}は皆、岸に着いた。` : `${at}の沖で舟が沈んだ。溺れて死んだのは${all('dead')}${roles(e, 'survivor').length > 0 ? `、助かったのは${all('survivor')}` : ''}である。`; }
    case 'fish-gone': return `${at}では、網が空で上がるようになった。獲りすぎたのである。`;
    case 'woods-bare': return `${at}の木は、ほとんど切り尽くされた。`;
    case 'cold-turn': return '夏が冷たくなり、そのまま戻らなかった。';
    case 'warm-turn': return '夏の長い、暖かな年が続くようになった。';
    case 'plague': return `${e.who.length > 0 ? `${n('carrier')}の持ちこんだ` : ''}${names.sickness(String(d['name']))}が${d['again'] ? 'ふたたび' : ''}広まり、${dead > 0 ? `${people(dead)}が死んだ` : '誰も死なずに済んだ'}。`;
    case 'stores-spoiled': return what === 'rats' ? '蔵に鼠が入り、食べ物をあらかただめにした。' : '蔵に黴が出て、食べ物があらかただめになった。';
    case 'sign': switch (what) {
      case 'comet': return `尾を引く星が、${numeral(Number(d['nights']))}夜のあいだ空にあった。`;
      case 'eclipse': return '真昼に日が暗くなり、鳥が鳴きやんだ。';
      case 'glow': return `${at}の海が、${numeral(Number(d['nights']))}夜のあいだ青く光った。`;
      case 'red-moon': return '月が暗い赤で昇った。';
      default: return `${n('finder')}が${at}で人の骨を掘り出した。村よりずっと古いものだった。`;
    }
    case 'red-tide': return `${at}の海が赤くなり、そこの貝に毒が回った。`;
    case 'stranding': return what === 'whale' ? `鯨が${at}に打ち上がり、村はたらふく食べた。` : `誰も乗っていない船が${at}に流れ着いた。`;
    case 'wildfire': return `火事で${at}のほとんどが焼けた。`;
    case 'landslide': return `${at}の一部が崩れて、${names.place(String(d['field']))}のよい土が埋まった${dead > 0 ? `。${people(dead)}が死んだ` : ''}。`;
    case 'feat': { const died = !!d['died'], loved = role(e, 'loved') === null ? '' : `${n('loved')}にいいところを見せようと、`, hero = `${loved}${n('hero')}が`; switch (what) {
      case 'swim': return `${hero}島のまわりを泳${died ? 'ごうとして、溺れて死んだ' : 'いで一周した'}。`;
      case 'row': return `${hero}一人で${at}から漕ぎ出し、${died ? '沖に何があるのかを見に行って、それきり誰も姿を見ていない' : '九日たって帰ってきた'}。`;
      case 'climb': return `${hero}${died ? `${at}を登っていて、落ちて死んだ` : `、まだ誰も登ったことのない${at}を登りきった`}。`;
      case 'winter': return `${hero}${died ? `一人で冬を越そうとして、${at}で凍え死んだ` : `ひと冬を${at}で一人で過ごした`}。`;
      default: return `${hero}${died ? `大きな石を${at}へ担ぎ上げていて、下敷きになって死んだ` : `大きな石を${at}の上まで担ぎ上げた`}。`;
    } }
    case 'blackmail': return `${n('blackmailer')}は、${n('squeezed')}が${over(e)}ことを知り、黙っている代わりに${goods(what)}を受け取った。`;
    case 'moved-stones': return `${n('thief')}が夜のうちに${at}の境の石を動かし、${n('victim')}の土地を細長く取った。${d['noticed'] ? '' : '誰も気づかなかった。'}`;
    case 'plot': return `${n('schemer')}が、村おさの${n('elder')}は${LIE[String(d['lie'])]}という嘘を広めた。`;
    case 'turned-away': return `海から、壊れた舟で${people(Number(d['count']))}が来た。村は岸に上げなかった。いちばん声の大きかったのは${n('gatekeeper')}である。`;
    case 'birth': return d['unwed'] ? `${n('mother')}と${n('father')}のあいだに${n('child')}が生まれた。父親には別に連れ合いがいた。誰も隠さなかった。` : d['hidden'] ? `${n('mother')}が${n('child')}を産んだ。${n('father')}の子ではないことを、とうとう誰にも言わなかった。` : `${n('child')}が生まれた。`;
    case 'death': return `${n('dead')}が${d['age']}歳で死んだ。`;
    case 'marriage': return `${two('spouse')}が一緒になった。`;
    case 'elopement': return `${two('spouse')}が、${e.causes.some((c) => c.kind === 'custom') ? '禁忌を破って' : '両家が争っているさなかに'}一緒になった。`;
    case 'adoption': return `${n('guardian')}が${two('orphan')}を引き取った。`;
    case 'jilted': return `${n('jilted')}は${n('loved')}を好いていて、${n('rival')}を決して許さなかった。`;
    case 'inheritance': return `${n('dead')}の残したものを、${n('heir')}が継いだ。`;
    case 'inheritance-quarrel': return `${n('dead')}の残したものをめぐって、${n('claimant')}と${n('heir')}が争った${d['item'] ? `。いちばんもめたのは${names.item(String(d['item']))}である` : ''}。`;
    case 'house-split': return `${n('founder')}が、${d['calm'] ? `手狭になった${fam(d['from'])}を出て` : `腹を立てて${fam(d['from'])}を飛び出し`}、${fam(d['name'])}を立てた。`;
    case 'family-end': return `${n('last')}を最後に、${fam(d['name'])}は${span(Number(d['years']))}で絶えた。`;
    case 'gift': return `${n('giver')}が${n('receiver')}の家に食べ物を運び、何も求めなかった。`;
    case 'loan': return `${n('borrower')}が${n('lender')}から食べ物を借りた。`;
    case 'seizure': return `${n('lender')}が、${span(Number(d['years']))}前の借りのかたに、${n('debtor')}から${goods(what)}を取り上げた。`;
    case 'theft': return `${n('thief')}が${n('victim')}から${d['thing'] === undefined ? goods(what) : thing()}を盗み、${d['caught'] ? '捕まった' : '疑われることもなかった'}。`;
    case 'false-accusation': return `${n('accuser')}が、${goods(what)}を盗んだのは${n('accused')}だと言い立てた。盗んだのは${n('thief')}だった。`;
    case 'affair': return `${two('lover')}が、ひそかに通じるようになった。`;
    case 'secret-out': return secretOut(e);
    case 'quarrel': return `${n('aggressor')}が${taunt(w, e)}。`;
    case 'beating': return `${n('aggressor')}が${n('target')}をひどく殴った。`;
    case 'arson': return `${n('aggressor')}が${n('target')}の家に火をつけた${d['dead'] === undefined ? '' : `。中で${mark(Number(d['dead']))}が死んだ`}。`;
    case 'murder': return `${n('killer')}が${at}で${n('victim')}を殺した。${d['hidden'] ? '誰のしわざか、知る者はいなかった。' : ''}`;
    case 'feud': return `${fam(d['a'])}と${fam(d['b'])}は、この年から表立って争うようになった。`;
    case 'feud-end': {
      const how = d['how'] === 'gone' ? '片方の家がいなくなって終わった' : d['how'] === 'marriage' ? `${two('spouse')}が一緒になったのに免じて終わった` : d['how'] === 'peacemaker' ? `${n('peacemaker')}が両家を説き伏せて終わった` : '皆がくたびれて、いつのまにか終わった';
      return `${fam(d['a'])}と${fam(d['b'])}の争いは、${how}。${span(Number(d['years']))}続き、${dead === 0 ? '死んだ者はいなかった' : `${people(dead)}が死んだ`}。`;
    }
    case 'war': return `${fam(d['a'])}と${fam(d['b'])}が${at}でぶつかった。${dead === 0 ? 'どういうわけか、誰も死ななかった' : `${people(dead)}が死んだ`}。`;
    case 'reconciled': return `${n('peacemaker')}が${n('foe')}と仲直りした。`;
    case 'rescue': return `${n('hero')}が${n('saved')}を${e.place !== null && ['cove', 'reef'].includes(w.places[e.place]!.kind) ? '水の中' : '崩れたものの下'}から助け出した${d['enemies'] ? '。敵どうしだった' : ''}。`;
    case 'fine': return `${n('elder')}が、${crime}のかどで${n('guilty')}に償いをさせた。`;
    case 'exile': return `${n('elder')}が、${crime}のかどで${n('guilty')}を追放した。`;
    case 'execution': return `${n('elder')}が、${crime}のかどで${n('guilty')}を死罪にした。`;
    case 'pardon': return `${n('elder')}が、${crime}をした${n('guilty')}を見逃した。自分の身内だった。`;
    case 'elder': return `${n('elder')}が村おさになった。`;
    case 'elder-contest': return `${n('rival')}が大声で異を唱えるなか、${n('elder')}が村おさになった。`;
    case 'elder-fall': return `${n('rebel')}が村の先に立ち、村おさの${n('elder')}を椅子から引きずりおろした。`;
    case 'discovery': { const c = String(d['craft']); if (!d['again']) return `${n('finder')}が${/^どれ/.test(FIRST[c]!) ? '、' : ''}${FIRST[c]!}。`; const x = e.causes.find((q) => q.kind === 'event' && w.events[q.event]!.type === 'lost-craft'), y = x && x.kind === 'event' ? e.year - w.events[x.event]!.year : 0; return `${n('finder')}が${CRAFT[c]!}を自分で編み出した。${y < 1 ? '忘れられたのと同じ年のことである' : `忘れられてから${numeral(y)}年たっていた`}。`; }
    case 'lost-craft': return `${CRAFT[String(d['craft'])]!}を知っていたのは、${n('last-knower')}が最後だった。それきり失われた。`;
    case 'heirloom': return `${n('maker')}が、めったにないほど美しい${names.item(String(d['item']))}を作った。`;
    case 'monument': return `${n('raiser')}が、${d['why'] === 'dead' ? '死んだ人々のために' : 'いつまでも忘れられないようにと'}${placeOf(w, w.places[e.place!]!.size)}に石を立てた。`;
    case 'castaway': return `${list(e.who.map((x) => mark(x.person)))}が${at}に流れ着き、そのまま居ついた。`;
    case 'return': return `${d['exile'] === 2 ? '追い出された' : d['exile'] ? '追放された' : 'とうに島を出た'}${n('parent')}の子、${n('returner')}が、村に帰ってきた。`;
    case 'departure': return `${n('leaver')}が${at}から舟で出て、それきり誰も姿を見ていない。`;
    case 'input': return d['thing'] === undefined ? '島に何かが一つ置かれた。' : `誰かが${at}に${thing()}を置いた。`;
    case 'find': if (d['why'] === 'visiting') return `${n('finder')}が、${n('keeper')}の家に隠してあった${thing()}を見つけた${d['then'] === 'returned' ? '。それは持ち主のもとへ戻った' : ''}。`;
      return `${n('finder')}（${d['age']}）が${ERRANDS[String(d['why'])] ?? '通りすがり'}に${e.place === null ? '' : `${at}で`}${thing()}を${d['again'] ? 'また' : ''}見つけ、${READINGS[w.things[Number(d['thing'])]!.kind]![String(d['reading'])]!.gloss}だと思い、${THEN[String(d['then'])]}。`;
    case 'thing-woke': return `${thing()}が、${n('witness')}の前で、もともとの働きをした。`;
    case 'thing-quarrel': return `${n('claimant')}が、${n('keeper')}の持っていた${thing()}を自分のものだと言い立て、${d['won'] ? '手に入れた' : '手に入れられなかった'}。`;
    case 'thing-given': return `${n('giver')}が${thing()}を村じゅうのものにした。`;
    case 'thing-copied': return `${n('maker')}が${thing()}に似せたものを作った。それは何もしなかった。`;
    case 'thing-end': switch (d['how']) {
      case 'stopped': return `${thing()}が動かなくなった。`;
      case 'broke': return `${n('culprit')}が${thing()}を壊した。`;
      case 'worn': return `${thing()}が、とうとうばらばらになった。`;
      case 'lost': return `${n('loser')}が${e.place === null ? '' : `${at}で`}${thing()}を失くした。`;
      case 'grave': return `${n('dead')}が${thing()}と一緒に葬られた。`;
      case 'burned': return `${n('caster')}が、人が死んだのは${thing()}のせいだと決めて、焼いた。`;
      case 'sunk': return `${n('caster')}が、人が死んだのは${thing()}のせいだと決めて、海に投げこんだ。`;
      default: return `${n('caster')}が、人が死んだのは${thing()}のせいだと決めて、土に埋めた。`;
    }
    case 'custom': return `${n('champion')}の働きかけで、${custom()}が${{ holiday: '毎年の祭り', taboo: '禁忌', law: '掟', religion: '教え' }[w.customs[Number(d['custom'])]!.kind]}になった。`;
    case 'custom-end': return `${custom()}は${span(Number(d['years']))}で${{ forgotten: '忘れられた', hunger: '、腹をすかせた人々に見捨てられた', pointless: '、名の出てくる者が一人もいなくなり、意味をなくした', split: '、信じる者どうしの言い争いでばらばらになった' }[String(d['how'])]}。`;
    case 'custom-changed': { const c = w.customs[Number(d['custom'])]!, i = c.was.findIndex((x) => x.until === e.year); return `もとの話が変わったので、${custom()}は${customName(w, c, c.was[i + 1]?.until ?? 9999999)}になった。`; }
    case 'taboo-broken': { const m = w.customs[Number(d['custom'])]!.moral; return m.kind === 'shun-act' ? `${n('breaker')}が、してはならないことになっているのに、${act(m.act, null, 'た')!}ところを見られた。` : `${n('breaker')}が${d['hungry'] ? '空腹に負けて' : ''}${custom()}を破った。`; }
    case 'feast-blood': return `${custom()}のさなか、皆の見ている前で、${n('killer')}が${n('victim')}を殺した。`;
    case 'religion': return `${n('prophet')}が昔からの決まりを一つの教えにまとめた。${custom()}である。`;
    case 'schism': return `${custom()}を信じる者が、誰の話が正しいのかをめぐって、${n('side-a')}の側と${n('side-b')}の側に分かれた。`;
    case 'slander': return `${n('teller')}が${fam(d['family'])}の恥になる昔話をするのを${n('offended')}が聞き、侮辱と受け取った。`;
    case 'scapegoat': return `村は${DISASTER[String(d['for'])] ?? names.sickness(String(d['name']))}を${n('blamed')}のせいにして、${d['deadly'] ? '殺した' : '追い出した'}。いちばん声の大きかったのは${n('accuser')}である。`;
    case 'defended': return `${DISASTER[String(d['for'])] ?? '災い'}のことで、${n('accuser')}を先頭に人々が${n('saved')}のところへ押しかけたが、${n('hero')}が立ちふさがって追い返した。`;
  }
}

/** What somebody hid: after the name and が, before こと. */
function over(e: TrueEvent): string {
  const o = role(e, 'other') === null ? '誰か' : mark(role(e, 'other')!);
  return { affair: `${o}とひそかに通じている`, murder: `${o}を殺した`, theft: `${o}から盗みを働いた`, child: '子の父親が誰かを隠している' }[String(e.data['over'])] ?? '何かを隠している';
}
/** What an insult was: it follows the one who said it. */
function taunt(w: WorldState, e: TrueEvent): string {
  const id = role(e, 'target')!, x = mark(id);
  switch (e.data['about']) {
    case 'old-shame': {
      const c = e.causes.find((y) => y.kind === 'belief'), old = c && c.kind === 'belief' ? w.versions[c.version]?.claim.who?.person : undefined;
      return old === undefined ? `昔話を持ち出して${x}をあざけった` : old === id ? `${x}の昔の恥を持ち出してあざけった` : `${mark(old)}の昔話を持ち出して${x}をあざけった`;
    }
    case 'begging': return `${x}を物乞い呼ばわりした`;
    case 'debt': return `借りを返さない${x}をあざけった`;
    case 'father': return `${x}に、本当の父親を捜しに行けと言った`;
    case 'childless': return `${x}に子がないのをあざけった`;
    case 'stranger': return `${x}に、来たところへ泳いで帰れと言った`;
    case 'thief': return `${x}を盗人呼ばわりした`;
    case 'marriage': return `${x}の縁組をあざけった`;
    case 'inheritance': return `遺産のことで${x}を墓荒らし呼ばわりした`;
    case 'coward': return `${x}を臆病者呼ばわりした`;
    case 'boasts': return `${x}の自慢を笑いものにした`;
    case 'wits': return `${x}をまぬけ呼ばわりした`;
    default: return `${x}の畑を村の恥だと言った`;
  }
}
function secretOut(e: TrueEvent): string {
  const k = mark(role(e, 'keeper')!), o = role(e, 'other') === null ? '誰か' : mark(role(e, 'other')!), g = role(e, 'gossip'), f = role(e, 'father'), y = Number(e.data['years']), ago = y <= 1 ? '' : `${numeral(y)}年前に`, how = e.data['how'];
  // Whose child it was is the half of it that people did talk about.
  if (e.data['secret'] === 'child') return `${k}の子${o}が、${f === null ? '別の男' : mark(f)}の子だったことが知れた。`;
  const what = { theft: `${ago}${o}から盗みを働いた`, affair: `${o}と通じていた`, murder: `${ago}${o}を殺した`, hoard: `${e.year - y}年の飢饉で皆が飢えているときに食べ物を隠していた`, coward: `${ago}溺れる${o}を置き去りにした` }[String(e.data['secret'])] ?? '隠し事をしていた';
  return how === 'deathbed' ? `死の床で${k}が、${what}と打ち明けた。` : how === 'confessed' ? `${k}が、${what}と打ち明けた。` : how === 'witness' ? `${g === null ? '見ていた者' : mark(g)}が、${k}が${what}と皆に話した。` : `${k}が${what}ことが知れた。`;
}

/** The same as a noun: 41年に誰それが盗みを働いた件. It stands before のこと, をめぐって, がもとで. */
export function brief(w: WorldState, e: TrueEvent): string | null {
  const d = e.data, y = `${e.year}年`, at = e.place === null ? '村' : placeOf(w, e.place), n = (r: string): string => { const id = role(e, r); return id === null ? '誰か' : mark(id); }, two = (r: string): string => roles(e, r).map(mark).join('と');
  const fam = (x: unknown): string => house(String(x)), custom = (): string => customName(w, w.customs[Number(d['custom'])]!, e.year), what = String(d['what']), craft = CRAFT[String(d['craft'])], thing = (): string => the(w, Number(d['thing'])), it = (s: string): string => `${y}に${s}件`;
  switch (e.type) {
    case 'founding': return '村が開かれたこと';
    case 'harvest-failure': return `${y}の凶作`;
    case 'famine': return `${y}の飢饉`;
    case 'storm': return `${y}の嵐`;
    case 'boat-lost': return `${y}に沈んだ舟`;
    case 'plague': return `${y}の${names.sickness(String(d['name']))}`;
    case 'cold-turn': return `${y}に始まった寒さ`;
    case 'warm-turn': return `${y}に始まった暖かい年々`;
    case 'death': return `${y}の${n('dead')}の死`;
    case 'marriage': case 'elopement': return `${y}の${two('spouse')}の縁組`;
    case 'jilted': return it(`${n('jilted')}が${n('loved')}を${n('rival')}に取られた`);
    case 'inheritance': return it(`${n('heir')}が受け継いだ`);
    case 'inheritance-quarrel': return `${y}の${n('claimant')}と${n('heir')}の遺産争い`;
    case 'loan': return it(`${n('borrower')}が食べ物を借りた`);
    case 'seizure': return it(`${n('lender')}が${n('debtor')}から${goods(what)}を取り上げた`);
    case 'theft': return it(`${n('thief')}が${n('victim')}から盗んだ`);
    case 'false-accusation': return it(`${n('accuser')}が${n('accused')}に濡れ衣を着せた`);
    case 'affair': return `${two('lover')}の仲`;
    case 'secret-out': switch (d['secret']) {
      case 'affair': return it(`${n('keeper')}と${n('other')}の仲が知れた`);
      case 'child': return it(`${n('other')}の父親のことが知れた`);
      case 'murder': return it(`${n('keeper')}が${n('other')}を殺したと知れた`);
      case 'theft': return it(`${n('keeper')}の盗みが知れた`);
      case 'hoard': return it(`${n('keeper')}が食べ物を隠していたと知れた`);
      default: return it(`${n('keeper')}が溺れる${n('other')}を置き去りにしたと知れた`);
    }
    case 'quarrel': return it(`${n('aggressor')}が${taunt(w, e)}`);
    case 'stores-spoiled': return `${y}の蔵の${what === 'rats' ? '鼠' : '黴'}`;
    case 'sign': return `${y}の${signName(what)}`;
    case 'red-tide': return `${y}の赤い毒の海`;
    case 'stranding': return `${y}に浜に着いた${what === 'whale' ? '鯨' : '無人の船'}`;
    case 'wildfire': return `${y}の${at}の火事`;
    case 'landslide': return `${y}の${at}の崖崩れ`;
    case 'feat': return `${y}の${n('hero')}の${d['died'] ? '命取りの' : ''}離れ業`;
    case 'blackmail': return it(`${n('blackmailer')}が${n('squeezed')}をゆすった`);
    case 'moved-stones': return it(`${n('thief')}が${n('victim')}の境の石を動かした`);
    case 'plot': return it(`${n('schemer')}が${n('elder')}について嘘を広めた`);
    case 'turned-away': return it('よそ者を海へ追い返した');
    case 'woods-bare': return it(`${at}を切り尽くした`);
    case 'fish-gone': return `${y}の${at}の空の網`;
    case 'beating': return it(`${n('aggressor')}が${n('target')}を殴った`);
    case 'arson': return it(`${n('aggressor')}が${n('target')}の家を焼いた`);
    case 'murder': return it(`${n('killer')}が${n('victim')}を殺した`);
    case 'feud': return `${fam(d['a'])}と${fam(d['b'])}の争い`;
    case 'war': return `${y}の${fam(d['a'])}と${fam(d['b'])}のぶつかり合い`;
    case 'pardon': return it(`${n('elder')}が${n('guilty')}を見逃した`);
    case 'exile': return `${y}の${n('guilty')}の追放`;
    case 'execution': return it(`${n('guilty')}が裁かれて死んだ`);
    case 'fine': return it(`${n('elder')}が${n('guilty')}に償いをさせた`);
    case 'elder-contest': return `${y}の村おさ争い`;
    case 'elder-fall': return it(`村おさの${n('elder')}が引きずりおろされた`);
    case 'discovery': return it(`${n('finder')}が${craft!}を編み出した`);
    case 'lost-craft': return it(`${craft!}が失われた`);
    case 'castaway': return it(`${mark(e.who[0]!.person)}が流れ着いた`);
    case 'return': return it(`${n('returner')}が帰ってきた`);
    case 'departure': return it(`${n('leaver')}が島を出た`);
    case 'monument': return it(`${at}が立てられた`);
    case 'birth': return `${y}の${n('child')}の誕生`;
    case 'custom': case 'religion': return it(`${custom()}が始まった`);
    case 'custom-changed': return it(`${custom()}の名が変わった`);
    case 'custom-end': return it(`${custom()}が終わった`);
    case 'taboo-broken': return it(`${n('breaker')}が${custom()}を破った`);
    case 'feast-blood': return it(`祭りで${n('victim')}が殺された`);
    case 'schism': return it('信じる者が二つに割れた');
    case 'slander': return it(`${n('teller')}が人の恥になる話をした`);
    case 'scapegoat': return it(`村が${n('blamed')}に罪をかぶせた`);
    case 'defended': return it(`${n('hero')}が人々の前に立ちふさがった`);
    case 'gift': return it(`${n('giver')}が${n('receiver')}の家を養った`);
    case 'rescue': return it(`${n('hero')}が${n('saved')}を助けた`);
    case 'house-split': return it(`${fam(d['name'])}が立った`);
    case 'feud-end': return it(`${fam(d['a'])}と${fam(d['b'])}の争いが終わった`);
    case 'input': return it(`${at}に何かが置かれた`);
    case 'find': return it(`${n('finder')}が${thing()}を見つけた`);
    case 'thing-woke': return it(`${thing()}が動いた`);
    case 'thing-quarrel': return it(`${n('claimant')}と${n('keeper')}が${thing()}を取り合った`);
    case 'thing-given': return it(`${thing()}が村じゅうのものになった`);
    case 'thing-copied': return it(`${thing()}に似せたものが作られた`);
    case 'thing-end': return it(`${thing()}が終わりを迎えた`);
    default: return null;
  }
}
