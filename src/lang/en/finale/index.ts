/** The finale in English: words for facts, headings, and how a line takes its values. */
import { objectKind, readingOf } from '../../../engine/objects.ts';
import type { PlaceKind } from '../../../engine/types.ts';
import type { Pen } from '../../../finale/pen.ts';
import { customKind } from '../../../report/look.ts';
import { mark, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { Corrections, Kicker, Label, Part } from '../../language.ts';
import { names as shown } from '../names.ts';
import { num, PRONOUNS, quoted } from '../news/holes.ts';
import { marked } from '../report/index.ts';
import { signName } from '../report/marvels.ts';
import { customName, moralText } from '../report/tell.ts';
import { blowName } from '../report/things.ts';
import { capital, traitText } from '../report/words.ts';
import { END_LINES } from './bank/ends.ts';
import { LEGEND_LINES, MARVELS, RULES, TURNED } from './bank/legends.ts';
import { TRUTHS } from './bank/objects.ts';
import { LIES, OVER, SECRET_LINES } from './bank/secrets.ts';
import { THING_LINES } from './bank/things.ts';

const ERRANDS: Record<string, string> = {
  water: 'fetching water', washing: 'washing clothes', plough: 'ploughing', hoeing: 'hoeing', tide: 'walking the tide line', net: 'pulling in a net', visit: 'visiting the graves', firewood: 'gathering firewood', goat: 'looking for a goat',
  shortcut: 'taking a shortcut', mussels: 'picking mussels', reeds: 'cutting reeds', stuck: 'pulling one foot out of the mud', eggs: 'collecting eggs', dare: 'climbing for a dare', playing: 'playing', digging: 'digging', rafters: 'clearing out the rafters', visiting: 'visiting', 'visit-again': 'paying a visit',
};
const PASSING: Record<PlaceKind | 'digging', string> = { cove: 'walking the tide line', reef: 'after mussels', field: 'with a plough', wood: 'after firewood', spring: 'with a bucket', hill: 'looking for a goat', marsh: 'cutting reeds', cliff: 'after eggs', stone: 'to visit somebody', digging: 'with a spade' };
const ORIGIN: Record<string, string> = { wreck: 'off a ship that had broken up on the rocks', war: 'who had run from a war', banished: 'who had been told to leave somewhere else', hunger: 'who had nothing left to eat at home', drifted: 'who had been adrift for eleven days', debt: 'who owed more than they could pay' };
const CAST: Record<string, string> = { buried: 'buried it', sunk: 'threw it into the sea', burned: 'burned it' };
const DIED: Record<string, string> = { storm: 'died in a storm', famine: 'starved', 'boat-lost': 'drowned' };
const SORT = { religion: 'faith', holiday: 'feast', law: 'rule', taboo: 'rule' } as const;

const times = (n: number): string => (n === 1 ? 'once' : n === 2 ? 'twice' : `${num(n)} times`);
const listed = (xs: readonly string[]): string => (xs.length <= 1 ? xs[0] ?? '' : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);
const a = (kind: string): string => objectKind(kind)!.name;
const the = (kind: string): string => a(kind).replace(/^an? /, 'the ');

/** What everybody did, in the past tense. */
function rule(r: FactOf<'rule'>, p: Pen): string {
  const m = r.moral, kind = m.place === undefined ? '' : p.w.places[m.place]!.kind, sea = ['cove', 'reef', 'spring', 'marsh'].includes(kind), boat = ['cove', 'reef'].includes(kind);
  const f = m.figure, fam = f?.family ?? (f?.person === undefined ? undefined : p.person(f.person).family);
  const holes: Record<string, string | undefined> = {
    place: m.place === undefined ? undefined : p.w.places[m.place]!.name, food: m.food, act: m.act, name: m.name?.replace(/^(?!the )/, ''), harvest: sea ? 'first catch' : 'harvest',
    x: f?.person !== undefined ? mark(f.person) : f?.family !== undefined ? `the ${p.w.families[f.family]!.name} family` : undefined, fam: fam === undefined ? undefined : p.w.families[fam]!.name,
  };
  return (RULES[m.kind === 'shun-place' && boat ? 'shun-water' : m.kind] ?? RULES['remember']!).replace(/\{(\w+)\}/g, (_, h: string) => holes[h] ?? '');
}
/** What is still held, in the present. */
function must(r: FactOf<'rule'>, p: Pen): string {
  const f = r.moral.figure, text = marked(p.w, moralText(p.w, r.moral), f?.person === undefined ? [] : [f.person]);
  // A duty can pass from the gnome to a thing that is nobody.
  return r.kind === null || r.kind === 'gnome' ? text : text.replace(/\bgreet him\b/, 'greet it');
}
/** What a rule makes people do, with the thing named as the village names it. */
function act(r: FactOf<'rule'>): string | undefined {
  const x = r.moral.act;
  if (!x || r.kind === null || r.reading === null || /\banything\b|\bhole without\b|\bpeople it\b/.test(x)) return x;
  return x.replace(/\b(it|him)\b/, `the ${readingOf(r.kind, r.reading).name}`);
}

function plain(name: string, x: Exclude<Fact, true>, p: Pen): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'persons': return listed(x.ids.map(mark));
    case 'given': return shown.given(x.name);
    case 'feast': case 'surname': return x.name;
    case 'family': return `the ${p.w.families[x.id]!.name} family`;
    case 'place': return p.w.places[x.id]!.name;
    case 'number': return num(x.n);
    case 'age': case 'year': return String(x.n);
    case 'years': return x.n === 1 ? 'one year' : `${num(x.n)} years`;
    case 'people': return x.n === 1 ? 'one person' : `${num(x.n)} people`;
    case 'times': return times(x.n);
    case 'won': return x.n === 0 ? 'Nobody got it that way' : `It changed houses ${times(x.n)} that way`;
    case 'reading': return `the ${readingOf(x.kind, x.reading).name}`;
    case 'gloss': return readingOf(x.kind, x.reading).gloss;
    case 'object': return name === 'it' || name === 'the' ? the(x.kind) : a(x.kind);
    case 'objects': return listed(x.kinds.map(the));
    case 'errand': return ERRANDS[x.of] ?? 'passing by';
    case 'passing': return PASSING[x.of as PlaceKind];
    case 'trait': return name === 'vain' ? x.trait : traitText(x.trait);
    case 'marvel': return MARVELS[x.of]?.[1];
    case 'turned': return TURNED[x.of];
    case 'cast': return CAST[x.how];
    case 'died': return x.of === 'plague' ? `died of ${x.name}` : DIED[x.of];
    case 'woke': return TRUTHS[x.kind]!.woke;
    case 'sort': return SORT[x.of];
    case 'secret': return OVER[x.of]?.replace('{o}', x.person === null ? 'somebody' : mark(x.person));
    case 'slur': return LIES[x.of];
    case 'goods': return x.what === 'food' || x.what === 'land' ? x.what : `the ${x.what}`;
    case 'origin': return ORIGIN[x.of];
    case 'omen': return signName(x.of);
    case 'disaster': return blowName(x.act);
    case 'rule': return name === 'rule' ? rule(x, p) : must(x, p);
    default: return undefined;
  }
}
const SO: Record<string, string> = { law: 'rule', theright: 'the right', two: 'two different people' };

function hole(name: string, f: Facts, p: Pen): string | null | undefined {
  const x = f[name];
  if (x === true) return SO[name] ?? name;
  if (x) return plain(name, x, p);
  const r = f['rule'] as FactOf<'rule'> | undefined, list = f['list'] as FactOf<'objects'> | undefined;
  if (name === 'must') return r && must(r, p);
  if (name === 'act') return r && act(r);
  if (name === 'are') return list && (list.kinds.length === 1 ? 'is' : 'are');
  const m = /^(.+)(he|him|his)$/.exec(name), who = m && f[m[1]!];
  if (!m || !who || typeof who !== 'object') return undefined;
  if (who.is === 'person') return PRONOUNS[m[2]!]![p.person(who.id).sex === 'f' ? 0 : 1];
  return who.is === 'someone' ? PRONOUNS[m[2]!]![0] : undefined;
}

const parts: Record<Part, string> = {
  things: 'What you left', 'things-rest': 'And also', 'things-little': 'What nobody made much of', legends: 'What they believed', began: 'How it began', rules: 'Rules', secrets: 'Never found out', heads: 'Headlines',
};
const NEVER = 'Never in the paper';
function names(x: Extract<Kicker, { is: 'left' }>['names']): string {
  switch (x) {
    case 'not-found': return 'Never found';
    case 'in-passing': return 'Named only in passing';
    case 'only-small-print': return 'Only in the small print';
    case 'named-in-small-print': return 'Named only in the small print';
    case 'never-named': return 'Never named in the paper';
  }
  const all = x.map((n) => `the ${n}`);
  return 'In print: '.concat(all.length === 1 ? all[0]! : all.length === 2 ? `${all[0]}, later ${all[1]}` : `${all[0]}, then ${all.slice(1, -1).join(', then ')}, and in the end ${all.at(-1)}`);
}
function kicker(k: Kicker, p: Pen): string {
  switch (k.is) {
    case 'year': return `Year ${k.year}`;
    case 'after': return `After year ${k.year}`;
    case 'unprinted': return `Year ${k.year}. ${NEVER}`;
    case 'village': return `${p.w.village}, year ${k.year}`;
    case 'years': return `Years ${k.from} to ${k.to}`;
    case 'headline': return `Year ${k.year}: \u201c${quoted(k.text)}\u201d`;
    case 'custom': return capital(customKind(k.custom));
    case 'left': return `Left at ${p.w.places[k.place]!.name}, year ${k.year}. ${names(k.names)}`;
  }
}
function label(l: Label, p: Pen): string {
  switch (l.is) {
    case 'landed': return 'Where the first of them came ashore';
    case 'happened': return `Where this truly happened: \u201c${quoted(l.headline)}\u201d`;
    case 'killed': return `Where ${p.name(l.person)} was killed`;
    case 'stones': return 'Where the boundary stones were moved';
    case 'left': return `You left ${a(l.kind)} here`;
    case 'now': return `${capital(the(l.kind))} is here now`;
  }
}

const curly = (text: string): string => text.replace(/'/g, '\u2019');
export const LINES = { ...THING_LINES, ...LEGEND_LINES, ...SECRET_LINES, ...END_LINES };
export const finale: Corrections = {
  lines: LINES, objects: TRUTHS, marvels: MARVELS, parts, hole, quoted,
  // Names of objects are written with a straight apostrophe, and printed with a curly one.
  kicker: (k, p) => curly(kicker(k, p)), label: (l, p) => curly(label(l, p)),
  page: { title: 'Corrections', happened: (y) => `What happened, year ${y}`, told: (y) => `What was told, year ${y}`, years: (from, to) => (from === to ? `${from}` : `${from} to ${to}`) },
  // A value that opens a sentence gets a capital.
  write: (line, value) => line.replace(/(^|[.?!] )?\{([^{}]+)\}/g, (_, start: string | undefined, h: string) => { const x = value(h); return start === undefined ? x : start + capital(x); }).replace(/\banother (?:an?|one) /g, 'another '),
  custom: (p, c) => { const f = c.moral.figure?.person; return `${capital(marked(p.w, customName(p.w, c), f === undefined ? [] : [f]))}.`; },
  counts: (headline, n) => new RegExp(`(?:^|[^\\w-])${num(n)}(?![\\w-])`, 'i').test(headline),
  ofPaper: (above, lines) => /\u201c|\bpaper\b/i.test([above, ...lines].join(' ').replace(NEVER, '')),
};
