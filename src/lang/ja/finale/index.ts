/** The finale in Japanese: words for facts, headings, and how a line takes its values. */
import type { Pen } from '../../../finale/pen.ts';
import { mark, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { Corrections, Kicker, Label, Part } from '../../language.ts';
import { names, numeral } from '../names.ts';
import { of, ORIGIN, quoted } from '../news/holes.ts';
import { OBJECTS, READINGS } from '../objects.ts';
import { ERRANDS } from '../report/events.ts';
import { signName } from '../report/marvels.ts';
import { BLOW, goods, house, placeOf, who } from '../report/nouns.ts';
import { act, customName, feast, feastNamed, rule as asks } from '../report/tell.ts';
import { NATURE } from '../talk/bank.ts';
import { list, people, type Form } from '../words.ts';
import { END_LINES } from './bank/ends.ts';
import { LEGEND_LINES, MARVELS, RULES, TURNED } from './bank/legends.ts';
import { TRUTHS } from './bank/objects.ts';
import { LIES, OVER, SECRET_LINES } from './bank/secrets.ts';
import { THING_LINES } from './bank/things.ts';

/** What somebody may be doing there one day: 人 follows it. */
const PASSING: Record<string, string> = { cove: '波打ち際を歩く', reef: '貝を採りに来た', field: '犂を引く', wood: '薪を拾いに来た', spring: '桶をさげた', hill: '山羊を捜す', marsh: '葦を刈りに来た', cliff: '卵を採りに来た', stone: '死んだ身内を訪ねてきた', digging: '鋤をかついだ' };
const CAST: Record<string, string> = { buried: '土に埋めた', sunk: '海に投げこんだ', burned: '焼いた' };
const DIED: Record<string, string> = { storm: '嵐で死んだ', famine: '飢えて死んだ', 'boat-lost': '溺れて死んだ' };
const SORT = { religion: '教え', holiday: '祭り', law: '掟', taboo: '決まり' } as const;
const the = (kind: string): string => OBJECTS[kind]!;

/** What everybody did, in the past: it follows 322年から、. */
function rule(r: FactOf<'rule'>, p: Pen): string {
  const m = r.moral, kind = m.place === undefined ? '' : p.w.places[m.place]!.kind, f = m.figure, fam = f?.family ?? (f?.person === undefined ? undefined : p.person(f.person).family);
  const values: Record<string, string | undefined> = {
    place: m.place === undefined ? undefined : placeOf(p.w, m.place), food: m.food && names.food(m.food), 'act:て': act(m.act, null, 'て'), 'act:なければ': act(m.act, null, 'なければ'), name: m.kind === 'thing-feast' ? feast(m) : undefined, harvest: ['cove', 'reef', 'spring', 'marsh'].includes(kind) ? '初物の魚' : '穫り入れ',
    x: f && who(p.w, f), fam: fam === undefined ? undefined : names.family(p.w.families[fam]!.name),
  };
  return (RULES[m.kind === 'shun-place' && ['cove', 'reef'].includes(kind) ? 'shun-water' : m.kind] ?? RULES['remember']!).replace(/\{([^{}]+)\}/g, (_, h: string) => values[h] ?? '');
}

function plain(name: string, x: Exclude<Fact, true>, p: Pen): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'persons': return list(x.ids.map(mark));
    case 'given': return names.given(x.name);
    case 'surname': return names.family(x.name);
    case 'family': return house(p.w.families[x.id]!.name);
    case 'place': return placeOf(p.w, x.id);
    case 'number': return numeral(x.n);
    case 'age': case 'year': return String(x.n);
    case 'years': return x.n < 1 ? '一年足らず' : `${numeral(x.n)}年`;
    case 'people': return people(x.n);
    case 'times': return `${numeral(x.n)}度`;
    case 'reading': return names.reading(x.kind, x.reading);
    case 'gloss': return READINGS[x.kind]![x.reading]!.gloss;
    case 'object': return the(x.kind);
    case 'objects': return list(x.kinds.map(the));
    case 'errand': return ERRANDS[x.of] ?? '通りすがり';
    case 'passing': return PASSING[x.of];
    case 'won': return x.n === 0 ? 'その手で手に入れた者は一人もいない' : `その手で${numeral(x.n)}度、持ち主の家が変わった`;
    case 'trait': return NATURE[x.trait];
    case 'marvel': return MARVELS[x.of]?.[1];
    case 'turned': return TURNED[x.of];
    case 'cast': return CAST[x.how];
    case 'died': return x.of === 'plague' ? `${names.sickness(x.name ?? '')}で死んだ` : DIED[x.of];
    case 'woke': return TRUTHS[x.kind]?.woke;
    case 'sort': return SORT[x.of];
    case 'secret': return OVER[x.of]?.replace('{o}', x.person === null ? '誰か' : mark(x.person));
    case 'slur': return LIES[x.of];
    case 'goods': return goods(x.what);
    case 'origin': return ORIGIN[x.of];
    case 'omen': return signName(x.of);
    case 'feast': return feastNamed(x.name);
    case 'disaster': return BLOW[x.act] ?? '悪い年';
    case 'rule': return name === 'rule' ? rule(x, p) : asks(p.w, x.moral, of(x));
    default: return undefined;
  }
}
function hole(name: string, f: Facts, p: Pen): string | null | undefined {
  const x = f[name], r = f['rule'] as FactOf<'rule'> | undefined;
  if (x === true) return undefined;
  if (x) return plain(name, x, p);
  const [what, as] = name.split(':') as [string, Form | undefined];
  return what === 'act' ? r && act(r.moral.act, of(r), as) : what === 'must' ? r && asks(p.w, r.moral, of(r)) : undefined;
}

const parts: Record<Part, string> = {
  things: 'あなたが置いてきたもの', 'things-rest': 'そのほか', 'things-little': 'あまり気に留められなかったもの', legends: '信じられていたこと', began: '始まり', rules: '決まりごと', secrets: '最後まで知られなかったこと', heads: '見出し',
};
const NEVER = '紙面には一度も出ない';
function called(x: Extract<Kicker, { is: 'left' }>['names']): string {
  switch (x) {
    case 'not-found': return '見つからずじまい';
    case 'in-passing': return '名前はついでに出ただけ';
    case 'only-small-print': return '小さな活字だけ';
    case 'named-in-small-print': return '名前は小さな活字だけ';
    case 'never-named': return '名前は一度も出ない';
  }
  const all = x.map((n) => `「${n}」`);
  return `紙面での名は${all.length === 1 ? all[0]! : `${all.slice(0, -1).join('、のちに')}、最後には${all.at(-1)!}`}`;
}
function kicker(k: Kicker, p: Pen): string {
  switch (k.is) {
    case 'year': return `${k.year}年`;
    case 'after': return `${k.year}年よりあと`;
    case 'unprinted': return `${k.year}年。${NEVER}`;
    case 'village': return `${names.village(p.w.village)}、${k.year}年`;
    case 'years': return `${k.from}年から${k.to}年まで`;
    case 'headline': return `${k.year}年『${quoted(k.text)}』`;
    case 'custom': return { religion: '教え', holiday: '祭り', law: '掟', taboo: '禁忌' }[k.custom.kind];
    case 'left': return `${k.year}年、${placeOf(p.w, k.place)}に置く。${called(k.names)}`;
  }
}
function label(l: Label, p: Pen): string {
  switch (l.is) {
    case 'landed': return '最初の人々が上がった浜';
    case 'happened': return `本当はここで起きた：『${quoted(l.headline)}』`;
    case 'killed': return `${p.name(l.person)}が殺された場所`;
    case 'stones': return '境の石が動かされた場所';
    case 'left': return `ここに${the(l.kind)}を置いた`;
    case 'now': return `${the(l.kind)}は今ここにある`;
  }
}

export const finale: Corrections = {
  lines: { ...THING_LINES, ...LEGEND_LINES, ...SECRET_LINES, ...END_LINES }, objects: TRUTHS, marvels: MARVELS, parts, hole, kicker, label, quoted,
  page: { title: '訂正', happened: (y) => `${y}年、実際にあったこと`, told: (y) => `${y}年に語られていたこと`, years: (from, to) => (from === to ? `${from}年` : `${from}年から${to}年`) },
  write: (line, value) => line.replace(/\{([^{}]+)\}/g, (_, h: string) => value(h)),
  custom: (p, c) => `${customName(p.w, c, 9999999)}。`,
  // Thirteen ends in three, and says something else.
  counts: (headline, n) => new RegExp(`(?:^|[^〇一二三四五六七八九十百千])${numeral(n)}人`).test(headline),
  ofPaper: (above, lines) => /『|新聞|本紙/.test([above.replace(/紙面での名は.*/, ''), ...lines].join('').replace(NEVER, '')),
};
