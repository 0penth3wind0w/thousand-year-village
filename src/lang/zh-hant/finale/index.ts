/** The finale in Traditional Chinese: words for facts, headings, and how a line takes its values. */
import type { Pen } from '../../../finale/pen.ts';
import { asked } from '../../acts.ts';
import { mark, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { Corrections, Kicker, Label, Part } from '../../language.ts';
import { unfinished } from '../../missing.ts';
import { names } from '../names.ts';
import { ORIGIN, quoted } from '../news/holes.ts';
import { OBJECTS, READINGS } from '../objects.ts';
import { ERRANDS } from '../report/events.ts';
import { signName } from '../report/marvels.ts';
import { BLOW, goods, house, placeOf, who } from '../report/nouns.ts';
import { act, customName, feast, feastNamed, rule as asks } from '../report/tell.ts';
import { NATURE } from '../talk/bank.ts';
import { count, list, people } from '../words.ts';
import { END_LINES } from './bank/ends.ts';
import { LEGEND_LINES, MARVELS, RULES, TURNED } from './bank/legends.ts';
import { TRUTHS } from './bank/objects.ts';
import { LIES, OVER, SECRET_LINES } from './bank/secrets.ts';
import { THING_LINES } from './bank/things.ts';

/** What somebody may be doing there one day: 來{passing}的人. */
const PASSING: Record<string, string> = { cove: '沿著潮線走', reef: '採淡菜', field: '犁田', wood: '撿柴', spring: '打水', hill: '找山羊', marsh: '割蘆葦', cliff: '撿鳥蛋', stone: '看望故人', digging: '挖地' };
const CAST: Record<string, string> = { buried: '把它埋了', sunk: '把它丟進海裡', burned: '把它燒了' };
const DIED: Record<string, string> = { storm: '死在風暴裡', famine: '餓死', 'boat-lost': '淹死' };
const SORT = { religion: '信仰', holiday: '節日', law: '規矩', taboo: '規矩' } as const;
const the = (kind: string): string => OBJECTS[kind]![0], a = (kind: string): string => `一${OBJECTS[kind]![1]}${OBJECTS[kind]![0]}`;

/** What everybody did, in the past: it follows 從322年起，. */
function rule(r: FactOf<'rule'>, p: Pen): string {
  const m = r.moral, kind = m.place === undefined ? '' : p.w.places[m.place]!.kind, f = m.figure, fam = f?.family ?? (f?.person === undefined ? undefined : p.person(f.person).family);
  const values: Record<string, string | undefined> = {
    place: m.place === undefined ? undefined : placeOf(p.w, m.place), food: m.food && names.food(m.food), act: act(m.act), name: asked(m.act) ? feast(m) : undefined, harvest: ['cove', 'reef', 'spring', 'marsh'].includes(kind) ? '第一批漁獲' : '收成',
    x: f && who(p.w, f), fam: fam === undefined ? undefined : names.family(p.w.families[fam]!.name),
  };
  return (RULES[m.kind === 'shun-place' && ['cove', 'reef'].includes(kind) ? 'shun-water' : m.kind] ?? RULES['remember']!).replace(/\{(\w+)\}/g, (_, h: string) => values[h] ?? '');
}
/** The thing a rule is about, by the name the village has for it. */
const of = (r: FactOf<'rule'>): { kind: string; reading: string } | null => (r.kind === null || r.reading === null ? null : { kind: r.kind, reading: r.reading });

function plain(name: string, x: Exclude<Fact, true>, p: Pen): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'persons': return list(x.ids.map(mark));
    case 'given': return names.given(x.name);
    case 'surname': return names.family(x.name);
    case 'family': return house(p.w.families[x.id]!.name);
    case 'place': return placeOf(p.w, x.id);
    case 'number': return count(x.n);
    case 'age': case 'year': return String(x.n);
    case 'years': return x.n < 1 ? '不到一年' : `${count(x.n)}年`;
    case 'people': return people(x.n);
    case 'times': return `${count(x.n)}次`;
    case 'reading': return names.reading(x.kind, x.reading);
    case 'gloss': return READINGS[x.kind]![x.reading]!.gloss;
    case 'object': return name === 'the' || name === 'it' ? `那${OBJECTS[x.kind]![1]}${the(x.kind)}` : a(x.kind);
    case 'objects': return list(x.kinds.map(the));
    case 'errand': return ERRANDS[x.of] ?? '路過';
    case 'passing': return PASSING[x.of];
    case 'won': return x.n === 0 ? '沒有人靠這個辦法把它弄到手' : `它就這樣換了${count(x.n)}次主人`;
    case 'trait': return NATURE[x.trait];
    case 'marvel': return MARVELS[x.of]?.[1];
    case 'turned': return TURNED[x.of];
    case 'cast': return CAST[x.how];
    case 'died': return x.of === 'plague' ? `死於${names.sickness(x.name ?? '')}` : DIED[x.of];
    case 'woke': return TRUTHS[x.kind]?.woke;
    case 'sort': return SORT[x.of];
    case 'secret': return OVER[x.of]?.replace('{o}', x.person === null ? '某個人' : mark(x.person));
    case 'slur': return LIES[x.of];
    case 'goods': return goods(x.what);
    case 'origin': return ORIGIN[x.of];
    case 'omen': return signName(x.of);
    case 'feast': return feastNamed(x.name);
    case 'disaster': return BLOW[x.act] ?? '壞年頭';
    case 'rule': return name === 'rule' ? rule(x, p) : asks(p.w, x.moral, of(x));
    default: return undefined;
  }
}
function hole(name: string, f: Facts, p: Pen): string | null | undefined {
  if (name.startsWith('他 ')) { const who = f[name.slice(2)]; return who && typeof who === 'object' && who.is === 'person' ? (p.person(who.id).sex === 'f' ? '她' : '他') : undefined; }
  const x = f[name], r = f['rule'] as FactOf<'rule'> | undefined;
  if (x === true) return undefined;
  if (x) return plain(name, x, p);
  return name === 'act' ? r && act(r.moral.act, of(r)) : name === 'must' ? r && asks(p.w, r.moral, of(r)) : undefined;
}

const parts: Record<Part, string> = {
  things: '你留下的東西', 'things-rest': '還有', 'things-little': '沒人當一回事的東西', legends: '他們相信的事', began: '最初的事', rules: '規矩', secrets: '始終沒人發現的事', heads: '頭條',
};
const NEVER = '從未見報';
function called(x: Extract<Kicker, { is: 'left' }>['names']): string {
  switch (x) {
    case 'not-found': return '始終沒有人找到';
    case 'in-passing': return '只是順帶提到名字';
    case 'only-small-print': return '只出現在小字裡';
    case 'named-in-small-print': return '名字只出現在小字裡';
    case 'never-named': return '名字從未見報';
  }
  const all = x.map((n) => `「${n}」`);
  return `報上叫它${all.length === 1 ? all[0]! : `${all.slice(0, -1).join('，後來叫')}，最後叫${all.at(-1)!}`}`;
}
function kicker(k: Kicker, p: Pen): string {
  switch (k.is) {
    case 'year': return `${k.year}年`;
    case 'after': return `${k.year}年以後`;
    case 'unprinted': return `${k.year}年。${NEVER}`;
    case 'village': return `${names.village(p.w.village)}，${k.year}年`;
    case 'years': return `${k.from}年到${k.to}年`;
    case 'headline': return `${k.year}年『${quoted(k.text)}』`;
    case 'custom': return { religion: '信仰', holiday: '節日', law: '規矩', taboo: '禁忌' }[k.custom.kind];
    case 'left': return `${k.year}年留在${placeOf(p.w, k.place)}。${called(k.names)}`;
  }
}
function label(l: Label, p: Pen): string {
  switch (l.is) {
    case 'landed': return '最早一批人上岸的地方';
    case 'happened': return `這件事其實發生在這裡：『${quoted(l.headline)}』`;
    case 'killed': return `${p.name(l.person)}在這裡遇害`;
    case 'stones': return '界石在這裡被人移動過';
    case 'left': return `你在這裡留下了${a(l.kind)}`;
    case 'now': return `${the(l.kind)}現在就在這裡`;
  }
}

export const finale: Corrections = unfinished<Corrections>('zh-hant', 'finale', {
  lines: { ...THING_LINES, ...LEGEND_LINES, ...SECRET_LINES, ...END_LINES }, objects: TRUTHS, marvels: MARVELS, parts, hole, kicker, label, quoted,
  page: { title: '更正', happened: (y) => `${y}年，實際發生的事`, told: (y) => `${y}年，大家口中的事`, years: (from, to) => (from === to ? `${from}年` : `${from}年到${to}年`) },
  write: (line, value) => line.replace(/\{([^{}]+)\}/g, (_, h: string) => value(h)),
  custom: (p, c) => `${customName(p.w, c, 9999999)}。`,
  // Thirteen ends in three, and says something else.
  counts: (headline, n) => new RegExp(`(?<![〇一二兩三四五六七八九十百千])${count(n)}個`).test(headline),
  ofPaper: (above, lines) => /『|報紙|本報/.test([above.replace(/報上叫它.*/, ''), ...lines].join('').replace(NEVER, '')),
});
