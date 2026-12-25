/** The written profile in Japanese. */
import type { Card, Kin, Tie } from '../../../talk/card.ts';
import { tieTo, turn, wanted, type Avoided, type Profile, type Want } from '../../../talk/words.ts';
import { gap } from '../../missing.ts';
import { list, people } from '../words.ts';
import { TOPIC, TRAIT, WANT } from './bank.ts';

/** The card does not say who is older, so a sister is neither 姉 nor 妹. */
export const TIE: Record<Tie, string> = { mother: '母', father: '父', wife: '妻', husband: '夫', daughter: '娘', son: '息子', sister: '女きょうだい', brother: '男きょうだい', grandmother: '祖母', grandfather: '祖父' };
export const HOW = { deep: '深い恨み', firm: 'はっきりした恨み', small: '小さな恨み' };

/** What a language that is still being written lacks. */
const lines = (name: string): { profile: readonly string[]; plain: string; speech: string } => ({ profile: [gap('ja', name)], plain: gap('ja', name), speech: gap('ja', name) });
export const traitOf = (t: Card['traits'][number]): { profile: readonly string[]; speech: string } => TRAIT[t] ?? lines(`talk.trait.${t}`);
export const wantOf = (c: Card): { profile: string; plain: string } => wanted(c, { [c.want.kind]: WANT[c.want.kind] ?? lines(`talk.want.${c.want.kind}`) } as Record<Card['want']['kind'], Want>);
export const topicOf = (c: Card): Avoided => { const all = TOPIC[c.avoids.topic]; return all ? turn(all, c.avoids.way) : { profile: gap('ja', `talk.topic.${c.avoids.topic}`), plain: gap('ja', `talk.topic.${c.avoids.topic}`) }; };
const fill = (c: Card, text: string): string => text.replace(/\{(n|whom)\}/g, (_, k: string) => (k === 'n' ? c.first : c.want.whom ?? ''));

function family(c: Card): string {
  const said: string[] = [], spouse = c.kin.find((k) => k.tie === 'wife' || k.tie === 'husband');
  const some = (tie: Tie): string[] => { const n = c.kin.filter((k) => k.tie === tie && k.now === 'here').map((k) => k.name); return n.length === 0 ? [] : [`${TIE[tie]}が${people(n.length)}（${list(n)}）`]; };
  if (c.stranger === 'castaway') said.push(c.cameWith.length > 0 ? `{n}は${list(c.cameWith)}とともに海から来た。それより前の{n}を知る者は、ほかにいない。` : '{n}は海から来た。それより前の{n}を知る者は、ここにはいない。');
  if (c.stranger === 'returner') said.push('{n}は、島を出た人の子として海の向こうで生まれ、大きくなってからここへ来た。');
  if (spouse) said.push(`${TIE[spouse.tie]}は${spouse.name}。`);
  const children = [...some('daughter'), ...some('son')], others = [...some('sister'), ...some('brother')];
  if (children.length > 0) said.push(`${children.join('、')}いる。`);
  if (children.length > 0 && !spouse) said.push('今は独り身である。');
  if (others.length > 0) said.push(`${children.length > 0 ? 'ほかに' : ''}${others.join('、')}いる。`);
  const parents = c.kin.filter((k) => k.tie === 'mother' || k.tie === 'father'), of = (now: Kin['now']): Kin[] => parents.filter((k) => k.now === now), here = of('here'), dead = of('dead'), gone = of('gone');
  if (here.length === 2) said.push(`両親の${list(here.map((k) => k.name))}は健在である。`); else if (here[0]) said.push(`${TIE[here[0].tie]}の${here[0].name}は健在である。`);
  if (dead.length === 2) said.push('両親はもう亡い。'); else if (dead[0]) said.push(`${TIE[dead[0].tie]}はもう亡い。`);
  if (c.stranger !== 'returner') { if (gone.length === 2) said.push('両親はどちらも島を出たまま、帰っていない。'); else if (gone[0]) said.push(`${TIE[gone[0].tie]}は島を出たまま、帰っていない。`); }
  return said.length === 0 ? '島に身寄りはもういない。' : said.join('');
}
function quarrels(c: Card): string {
  const [one, ...rest] = c.grudges, named = (x: string): string => { const t = tieTo(c, x); return t ? `${TIE[t]}の${x}` : x; };
  if (!one) return '';
  return `${named(one.against)}には${HOW[one.how]}がある。${one.old ? '家具と一緒に受け継いだものである。' : ''}${rest.length === 0 ? '' : `${list(rest.map((g) => named(g.against)))}とも何かあって、{n}はきちんと数えている。`}`;
}

export function profileOf(c: Card): Profile {
  const told = c.beliefs.slice(0, 5), mine = told.findIndex((b) => b.own), say = (x: string): string => fill(c, x);
  return {
    name: c.name,
    line: `${c.age}歳${c.office === 'elder' ? `、${c.era.village}の村おさ` : c.office === 'editor' ? '、新聞を刷る人' : c.office === 'keeper' ? '、教えを守る人' : ''}、${c.era.year}年`,
    paragraphs: [
      c.traits.map((t, i) => { const line = turn(traitOf(t).profile, c.avoids.way); return i === 1 ? line.replace(/^\{n\}は/, '') : line; }).join(''),
      family(c), wantOf(c).profile + quarrels(c), topicOf(c).profile,
    ].map(say),
    stories: told.length === 0 ? null : { heading: say('放っておくと{n}が話しだすこと'), lines: told.map((b, i) => b.text + (i === mine ? 'まるで他人のことのように話す。' : '') + (b.faint ? '細かいところは、もうあやしい。' : '')) },
  };
}
/** Things worth asking, for somebody who sits there with nothing to say. */
export const openers = (c: Card): string[] => [
  'ここで起きたことで、いちばん不思議だったのは何ですか。',
  c.grudges[0] ? `${c.grudges[0].against}のことは、どう思いますか。` : 'ここで怒らせないほうがいいのは、誰ですか。',
  c.era.rules[0] ? '一つだけなくしてよいなら、どの決まりをなくしますか。' : 'いちばんほしいものは何ですか。',
];
