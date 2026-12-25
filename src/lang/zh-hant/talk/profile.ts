/** The written profile in Traditional Chinese. */
import type { Card, Kin, Tie } from '../../../talk/card.ts';
import { tieTo, turn, wanted, type Avoided, type Profile, type Want } from '../../../talk/words.ts';
import { gap } from '../../missing.ts';
import { count, list } from '../words.ts';
import { TOPIC, TRAIT, WANT } from './bank.ts';

/** The card does not say who is older, so a sister is 姊妹, never 姊姊 or 妹妹. Nor does it say whose mother a grandmother is. */
export const TIE: Record<Tie, string> = { mother: '母親', father: '父親', wife: '妻子', husband: '丈夫', daughter: '女兒', son: '兒子', sister: '姊妹', brother: '兄弟', grandmother: '祖母', grandfather: '祖父' };
export const HOW = { deep: '很深的仇', firm: '實實在在的過節', small: '一點小過節' };

/** What a language that is still being written lacks. */
const lines = (name: string): { profile: readonly string[]; plain: string; speech: string } => ({ profile: [gap('zh-hant', name)], plain: gap('zh-hant', name), speech: gap('zh-hant', name) });
export const traitOf = (t: Card['traits'][number]): { profile: readonly string[]; speech: string } => TRAIT[t] ?? lines(`talk.trait.${t}`);
export const wantOf = (c: Card): { profile: string; plain: string } => wanted(c, { [c.want.kind]: WANT[c.want.kind] ?? lines(`talk.want.${c.want.kind}`) } as Record<Card['want']['kind'], Want>);
export const topicOf = (c: Card): Avoided => { const all = TOPIC[c.avoids.topic]; return all ? turn(all, c.avoids.way) : { profile: gap('zh-hant', `talk.topic.${c.avoids.topic}`), plain: gap('zh-hant', `talk.topic.${c.avoids.topic}`) }; };
const fill = (c: Card, text: string): string => text.replace(/\{(n|whom|他)\}/g, (_, k: string) => (k === 'n' ? c.first : k === '他' ? (c.sex === 'f' ? '她' : '他') : c.want.whom ?? ''));

function family(c: Card): string {
  const said: string[] = [], spouse = c.kin.find((k) => k.tie === 'wife' || k.tie === 'husband');
  const some = (ties: readonly Tie[]): string => ties.flatMap((tie) => { const n = c.kin.filter((k) => k.tie === tie && k.now === 'here').map((k) => k.name); return n.length === 0 ? [] : [`${count(n.length)}個${TIE[tie]}，${n.length > 1 ? '分別是' : '叫'}${list(n)}`]; }).join('；');
  if (c.stranger === 'castaway') said.push(c.cameWith.length > 0 ? `{n}是跟${list(c.cameWith)}一起從海上來的，這裡沒有別人認識以前的{他}。` : '{n}是從海上來的，這裡沒有人認識以前的{他}。');
  if (c.stranger === 'returner') said.push('{n}的父母有一方離開了這座島，{他}在海的另一邊出生，長大以後才來到這裡。');
  if (spouse) said.push(`{他}的${TIE[spouse.tie]}是${spouse.name}。`);
  const children = some(['daughter', 'son']), others = some(['sister', 'brother']);
  if (children) said.push(`{他}有${children}。`);
  if (children && !spouse) said.push('{他}現在沒有伴。');
  if (others) said.push(`{他}${children ? '還' : ''}有${others}。`);
  const parents = c.kin.filter((k) => k.tie === 'mother' || k.tie === 'father'), of = (now: Kin['now']): Kin[] => parents.filter((k) => k.now === now), here = of('here'), dead = of('dead'), gone = of('gone');
  if (here.length === 2) said.push(`父母${list(here.map((k) => k.name))}都還在。`); else if (here[0]) said.push(`${TIE[here[0].tie]}${here[0].name}還在。`);
  if (dead.length === 2) said.push('父母都過世了。'); else if (dead[0]) said.push(`${TIE[dead[0].tie]}過世了。`);
  if (c.stranger !== 'returner') { if (gone.length === 2) said.push('父母都離開了島上，沒有回來。'); else if (gone[0]) said.push(`${TIE[gone[0].tie]}離開了島上，沒有回來。`); }
  return said.length === 0 ? '{他}在島上已經沒有家人了。' : said.join('');
}
function quarrels(c: Card): string {
  const [one, ...rest] = c.grudges, named = (x: string): string => { const t = tieTo(c, x); return t ? `{他}的${TIE[t]}${x}` : x; };
  if (!one) return '';
  return `{他}跟${named(one.against)}有${HOW[one.how]}${one.old ? '，是跟家具一起傳下來的' : ''}。${rest.length === 0 ? '' : `跟${list(rest.map((g) => named(g.against)))}也有些什麼，{他}都記著帳。`}`;
}

export function profileOf(c: Card): Profile {
  const told = c.beliefs.slice(0, 5), mine = told.findIndex((b) => b.own), say = (x: string): string => fill(c, x);
  return {
    name: c.name,
    line: `${c.age}歲${c.office === 'elder' ? `，${c.era.village}的頭人` : c.office === 'editor' ? '，印報紙的人' : c.office === 'keeper' ? '，守著信仰的人' : ''}，${c.era.year}年`,
    paragraphs: [
      c.traits.map((t, i) => { const line = turn(traitOf(t).profile, c.avoids.way); return i === 1 ? line.replace(/^\{n\}/, '{他}') : line; }).join(''),
      family(c), wantOf(c).profile + quarrels(c), topicOf(c).profile,
    ].map(say),
    stories: told.length === 0 ? null : { heading: say('只要你不打斷，{n}就會告訴你'), lines: told.map((b, i) => b.text + (i === mine ? say('{他}講得好像是別人的事。') : '') + (b.faint ? say('細節{他}已經不太確定了。') : '')) },
  };
}
/** Things worth asking, for somebody who sits there with nothing to say. */
export const openers = (c: Card): string[] => [
  '這裡發生過最奇怪的事是什麼？',
  c.grudges[0] ? `你覺得${c.grudges[0].against}這個人怎麼樣？` : '在這裡，最好別得罪誰？',
  c.era.rules[0] ? '如果可以取消一條規矩，你會選哪一條？' : '你最想要的是什麼？',
];
