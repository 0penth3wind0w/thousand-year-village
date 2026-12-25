/** The finale in Traditional Chinese: words for facts, headings, and how a line takes its values. */
import type { Pen } from '../../../finale/pen.ts';
import { asked } from '../../acts.ts';
import { mark, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { Corrections, Kicker, Label, Part } from '../../language.ts';
import { gap, unfinished } from '../../missing.ts';
import { names } from '../names.ts';
import { OBJECTS, READINGS } from '../objects.ts';
import { act, BLOW, customName, feast, house, placeOf, rule as asks } from '../report/tell.ts';
import { count, list, people } from '../words.ts';
import { END_LINES } from './bank/ends.ts';
import { LEGEND_LINES, MARVELS, RULES } from './bank/legends.ts';
import { TRUTHS } from './bank/objects.ts';
import { SECRET_LINES } from './bank/secrets.ts';
import { THING_LINES } from './bank/things.ts';

/** What the finder was doing: it stands before 撿到了它. */
const ERRANDS: Record<string, string> = {
  water: '去打水', washing: '洗衣服', plough: '犁田', hoeing: '鋤草', tide: '沿著潮線走', net: '收網', visit: '去掃墓', firewood: '撿柴', goat: '找山羊',
  shortcut: '抄近路', mussels: '採淡菜', reeds: '割蘆葦', stuck: '把一隻腳從泥裡拔出來', eggs: '撿鳥蛋', dare: '跟人打賭去爬崖', playing: '在玩', digging: '挖地', rafters: '清理屋梁', visiting: '去作客', 'visit-again': '去作客',
};
const the = (kind: string): string => OBJECTS[kind]![0], a = (kind: string): string => `一${OBJECTS[kind]![1]}${OBJECTS[kind]![0]}`;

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
    case 'gloss': return READINGS[x.kind]?.[x.reading]?.gloss ?? gap('zh-hant', `gloss.${x.kind}.${x.reading}`);
    case 'object': return name === 'the' || name === 'it' ? `那${OBJECTS[x.kind]![1]}${the(x.kind)}` : a(x.kind);
    case 'objects': return list(x.kinds.map(the));
    case 'errand': return ERRANDS[x.of] ?? '路過';
    case 'marvel': return MARVELS[x.of]?.[1] ?? gap('zh-hant', `marvel.${x.of}`);
    case 'woke': return TRUTHS[x.kind]?.woke;
    case 'disaster': return BLOW[x.act] ?? '壞年頭';
    case 'rule': return name === 'rule' ? (RULES[x.moral.kind] ?? gap('zh-hant', `finale.rule.${x.moral.kind}`)).replace('{name}', asked(x.moral.act) ? feast(x.moral) : '') : asks(p.w, x.moral);
    default: return gap('zh-hant', `finale.fact.${x.is}`);
  }
}
function hole(name: string, f: Facts, p: Pen): string | null | undefined {
  if (name.startsWith('他 ')) { const who = f[name.slice(2)]; return who && typeof who === 'object' && who.is === 'person' ? (p.person(who.id).sex === 'f' ? '她' : '他') : undefined; }
  const x = f[name], r = f['rule'] as FactOf<'rule'> | undefined;
  if (x && x !== true) return plain(name, x, p);
  return name === 'act' ? act(r?.moral.act) : undefined;
}

const parts: Record<Part, string> = {
  things: '你留下的東西', 'things-rest': '還有', 'things-little': '沒人當一回事的東西', legends: '他們相信的事', began: '最初的事', rules: '規矩', secrets: '始終沒人發現的事', heads: '頭條',
};
/** An old headline stands in 『』, and may have 「」 of its own. */
const quoted = (headline: string): string => headline.replace(/『/g, '「').replace(/』/g, '」');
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
  counts: (headline, n) => headline.includes(`${count(n)}個`),
  ofPaper: (above, lines) => /『|報紙|本報/.test([above.replace(/報上叫它.*/, ''), ...lines].join('').replace(NEVER, '')),
});
