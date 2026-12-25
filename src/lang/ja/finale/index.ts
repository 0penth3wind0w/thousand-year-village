/** The finale in Japanese: words for facts, headings, and how a line takes its values. */
import type { Pen } from '../../../finale/pen.ts';
import { asked } from '../../acts.ts';
import { mark, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { Corrections, Kicker, Label, Part } from '../../language.ts';
import { gap, unfinished } from '../../missing.ts';
import { names, numeral } from '../names.ts';
import { OBJECTS, READINGS } from '../objects.ts';
import { act, BLOW, customName, feast, house, placeOf, rule as asks } from '../report/tell.ts';
import { list, people } from '../words.ts';
import { END_LINES } from './bank/ends.ts';
import { LEGEND_LINES, MARVELS, RULES } from './bank/legends.ts';
import { TRUTHS } from './bank/objects.ts';
import { SECRET_LINES } from './bank/secrets.ts';
import { THING_LINES } from './bank/things.ts';

/** What the finder was doing: "で拾った" follows it. */
const ERRANDS: Record<string, string> = {
  water: '水汲みの途中', washing: '洗い物の途中', plough: '犂を引く途中', hoeing: '草取りの途中', tide: '波打ち際を歩く途中', net: '網を引く途中', visit: '墓参りの途中', firewood: '薪拾いの途中', goat: '山羊を捜す途中',
  shortcut: '近道の途中', mussels: '貝採りの途中', reeds: '葦刈りの途中', stuck: '泥から足を抜く途中', eggs: '卵採りの途中', dare: '度胸試しに登る途中', playing: '遊びの途中', digging: '穴掘りの途中', rafters: '屋根裏の片付けの途中', visiting: 'よその家へ行った先', 'visit-again': 'よその家へ行った先',
};
const the = (kind: string): string => OBJECTS[kind]!;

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
    case 'gloss': return READINGS[x.kind]?.[x.reading]?.gloss ?? gap('ja', `gloss.${x.kind}.${x.reading}`);
    case 'object': return the(x.kind);
    case 'objects': return list(x.kinds.map(the));
    case 'errand': return ERRANDS[x.of] ?? '通りすがり';
    case 'marvel': return MARVELS[x.of]?.[1] ?? gap('ja', `marvel.${x.of}`);
    case 'woke': return TRUTHS[x.kind]?.woke;
    case 'disaster': return BLOW[x.act] ?? '悪い年';
    case 'rule': return name === 'rule' ? (RULES[x.moral.kind] ?? gap('ja', `finale.rule.${x.moral.kind}`)).replace('{name}', asked(x.moral.act) ? feast(x.moral) : '') : asks(p.w, x.moral);
    default: return gap('ja', `finale.fact.${x.is}`);
  }
}
function hole(name: string, f: Facts, p: Pen): string | null | undefined {
  const x = f[name], r = f['rule'] as FactOf<'rule'> | undefined;
  if (x && x !== true) return plain(name, x, p);
  return name === 'act' ? act(r?.moral.act) : undefined;
}

const parts: Record<Part, string> = {
  things: '置いてきたもの', 'things-rest': 'そのほか', 'things-little': 'あまり気に留められなかったもの', legends: '信じられていたこと', began: '始まり', rules: '決まりごと', secrets: '最後まで知られなかったこと', heads: '見出し',
};
/** An old headline stands in 『』, and may have 「」 of its own. */
const quoted = (headline: string): string => headline.replace(/『/g, '「').replace(/』/g, '」');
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

export const finale: Corrections = unfinished<Corrections>('ja', 'finale', {
  lines: { ...THING_LINES, ...LEGEND_LINES, ...SECRET_LINES, ...END_LINES }, objects: TRUTHS, marvels: MARVELS, parts, hole, kicker, label, quoted,
  page: { title: '訂正', happened: (y) => `${y}年、実際にあったこと`, told: (y) => `${y}年に語られていたこと`, years: (from, to) => (from === to ? `${from}年` : `${from}年から${to}年`) },
  write: (line, value) => line.replace(/\{([^{}]+)\}/g, (_, h: string) => value(h)),
  custom: (p, c) => `${customName(p.w, c, 9999999)}。`,
  counts: (headline, n) => headline.includes(`${numeral(n)}人`),
  ofPaper: (above, lines) => /『|新聞|本紙/.test([above.replace(/紙面での名は.*/, ''), ...lines].join('').replace(NEVER, '')),
});
