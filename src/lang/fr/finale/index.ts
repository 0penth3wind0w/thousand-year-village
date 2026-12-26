/** The finale in French: words for facts, headings, and how a line takes its values. */
import type { Pen } from '../../../finale/pen.ts';
import { asked } from '../../acts.ts';
import { mark, type Called, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { Corrections, Kicker, Label, Part } from '../../language.ts';
import { isFeminine, itemNoun, nameOf, names, placeNoun, sicknessNoun, withArticle } from '../names.ts';
import { ORIGIN, quoted } from '../news/holes.ts';
import { OBJECTS, READINGS } from '../objects.ts';
import { ERRANDS } from '../report/events.ts';
import { BLOW, family, goods, melt, people, placeOf, signName, who } from '../report/nouns.ts';
import { act, customName, feast, feastNamed, rule as asks } from '../report/tell.ts';
import { NATURE } from '../talk/bank.ts';
import { after, beforeAct, capital, form, list, num, several, sortOf, spaced, type Sort } from '../words.ts';
import { END_LINES } from './bank/ends.ts';
import { LEGEND_LINES, MARVELS, RULES, TURNED } from './bank/legends.ts';
import { TRUTHS } from './bank/objects.ts';
import { LIES, OVER, SECRET_LINES } from './bank/secrets.ts';
import { THING_LINES } from './bank/things.ts';

/** What somebody may be doing there one day: after "quelqu'un passera". */
const PASSING: Record<string, string> = { cove: 'en longeant la laisse de mer', reef: 'pour cueillir des moules', field: 'derrière une charrue', wood: 'pour ramasser du bois', spring: 'avec un seau', hill: 'à la recherche d’une chèvre', marsh: 'pour couper des roseaux', cliff: 'pour chercher des œufs', stone: 'pour rendre visite à un mort', digging: 'avec une bêche' };
/** Where a thing ends up that people want to be rid of: "s’en est débarrassé au fond de la mer". */
const CAST: Record<string, string> = { buried: 'au fond d’un trou', sunk: 'au fond de la mer', burned: 'dans le feu' };
/** After "mourir". */
const DIED: Record<string, string> = { storm: 'dans une tempête', famine: 'de faim', 'boat-lost': 'en mer' };
const SORT = { religion: 'la foi', holiday: 'la fête', law: 'la règle', taboo: 'l’interdit' } as const;
const times = (n: number): string => (n === 1 ? 'une fois' : `${num(n, true)} fois`);
const the = (kind: string): string => OBJECTS[kind]![0], a = (kind: string): string => OBJECTS[kind]![1];

/** What everybody did, in the past: it follows "à partir de l'an 322,". */
function rule(r: FactOf<'rule'>, p: Pen): string {
  const m = r.moral, kind = m.place === undefined ? '' : p.w.places[m.place]!.kind, f = m.figure, fam = f?.family ?? (f?.person === undefined ? undefined : p.person(f.person).family);
  const values: Record<string, string | undefined> = {
    place: m.place === undefined ? undefined : placeOf(p.w, m.place), food: m.food && names.food(m.food), act: act(m.act, asked(m.act)), name: m.kind === 'thing-feast' ? feast(m) : undefined, harvest: ['cove', 'reef', 'spring', 'marsh'].includes(kind) ? 'la première pêche' : 'la récolte',
    x: f && who(p.w, f), fam: fam === undefined ? undefined : family(p.w.families[fam]!.name),
  };
  return (RULES[m.kind === 'shun-place' && ['cove', 'reef'].includes(kind) ? 'shun-water' : m.kind] ?? RULES['remember']!).replace(/\{(?:(de|à) )?(\w+)\}/g, (_, word: 'de' | 'à' | undefined, h: string) => { const x = values[h] ?? ''; return word ? (h === 'act' ? beforeAct(word, x) : melt(p.w, word, x)) : x; });
}
/** The thing a rule is about, by the name the village has for it. */
const of = (r: FactOf<'rule'>): Called | null => (r.kind === null || r.reading === null ? null : { kind: r.kind, reading: r.reading });

function plain(name: string, x: Exclude<Fact, true>, p: Pen, f: Facts): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'persons': return list(x.ids.map(mark));
    case 'given': return names.given(x.name);
    case 'surname': return names.family(x.name);
    case 'family': return family(p.w.families[x.id]!.name);
    case 'place': return placeOf(p.w, x.id);
    case 'number': return num(x.n);
    case 'age': case 'year': return String(x.n);
    case 'years': return x.n < 1 ? 'moins d’un an' : several(x.n, 'an', 'ans');
    case 'people': return people(x.n);
    case 'times': return times(x.n);
    case 'reading': return nameOf(x.kind, x.reading);
    case 'gloss': return READINGS[x.kind]![x.reading]!.gloss;
    case 'object': return name === 'the' || name === 'it' ? the(x.kind) : a(x.kind);
    case 'objects': return list(x.kinds.map(the));
    case 'errand': return ERRANDS[x.of] ?? 'en passant par là';
    case 'passing': return PASSING[x.of];
    case 'won': return x.n === 0 ? 'cela n’a profité à personne' : `la chose a changé de maison ${times(x.n)} de cette façon`;
    // It is always the teller who is like that.
    case 'trait': return NATURE[x.trait][sort('t', f, p)?.f ? 1 : 0];
    case 'marvel': return MARVELS[x.of]?.[1];
    case 'turned': return TURNED[x.of];
    case 'cast': return CAST[x.how];
    case 'died': return x.of === 'plague' ? after('de', withArticle(sicknessNoun(x.name ?? ''))) : DIED[x.of];
    case 'woke': return TRUTHS[x.kind]?.woke;
    case 'sort': return SORT[x.of];
    case 'secret': return OVER[x.of]?.replace('{o}', x.person === null ? 'quelqu’un' : mark(x.person));
    case 'slur': return LIES[x.of];
    case 'goods': return goods(x.what);
    case 'origin': return ORIGIN[x.of];
    case 'omen': return signName(x.of);
    case 'feast': return feastNamed(x.name);
    case 'disaster': return BLOW[x.act] ?? 'la mauvaise année';
    case 'rule': return name === 'rule' ? rule(x, p) : asks(p.w, x.moral, of(x) ?? asked(x.moral.act));
    default: return undefined;
  }
}
function hole(name: string, f: Facts, p: Pen): string | null | undefined {
  return form(name, (key) => {
    const x = f[key], r = f['rule'] as FactOf<'rule'> | undefined;
    if (x === true) return undefined;
    if (x) return plain(key, x, p, f);
    return key === 'act' ? r && act(r.moral.act, of(r) ?? asked(r.moral.act)) : key === 'must' ? r && asks(p.w, r.moral, of(r) ?? asked(r.moral.act)) : undefined;
  }, (key) => sort(key, f, p), (word, x, key) => (key === 'act' ? beforeAct(word, x) : melt(p.w, word, x)));
}
/** What the words around a fact have to agree with. Nothing if there is no telling. */
function sort(key: string, f: Facts, p: Pen): Sort | undefined {
  const x = f[key], woman = (id: number): boolean => p.person(id).sex === 'f';
  if (!x || x === true) return undefined;
  if (typeof x === 'string') return sortOf(x);
  switch (x.is) {
    case 'person': return { f: woman(x.id) };
    case 'persons': return { f: x.ids.every(woman), many: x.ids.length > 1 };
    case 'family': return { f: true };
    case 'object': return { f: a(x.kind).startsWith('une ') };
    case 'objects': return { f: x.kinds.every((k) => a(k).startsWith('une ')), many: x.kinds.length > 1 };
    case 'reading': return { f: isFeminine(x.kind, x.reading) };
    case 'place': { const n = placeNoun(p.w.places[x.id]!.name); return { f: n.f === true, many: n.many === true }; }
    case 'goods': return x.what === 'food' ? { many: true } : x.what === 'land' ? { f: true } : { f: itemNoun(x.what).f === true };
    case 'number': case 'years': case 'times': return { many: x.n > 1 };
    case 'people': return { f: true, many: x.n > 1 };
    default: { const word = plain(key, x, p, f); return word === undefined ? undefined : sortOf(word); }
  }
}

const parts: Record<Part, string> = {
  things: 'Ce que vous avez laissé', 'things-rest': 'Et aussi', 'things-little': 'Ce dont on n’a pas fait grand cas', legends: 'Ce qu’ils croyaient', began: 'Comment tout a commencé', rules: 'Les règles', secrets: 'Jamais découvert', heads: 'Les gros titres',
};
const NEVER = 'Jamais dans le journal';
/** Nothing here agrees with the thing, which may be a boot or a hat. */
function called(x: Extract<Kicker, { is: 'left' }>['names']): string {
  switch (x) {
    case 'not-found': return 'Personne n’est tombé dessus';
    case 'in-passing': return 'Un nom, mais seulement en passant';
    case 'only-small-print': return 'Seulement en petits caractères';
    case 'named-in-small-print': return 'Un nom, mais en petits caractères';
    case 'never-named': return 'Le journal n’a jamais donné de nom';
  }
  const all = x.map((n) => `« ${n} »`);
  return `${IN_PRINT} : ${all.length < 3 ? all.join(', plus tard ') : `${all.slice(0, -1).join(', puis ')}, et pour finir ${all.at(-1)!}`}`;
}
const IN_PRINT = 'Dans le journal';
function kicker(k: Kicker, p: Pen): string {
  switch (k.is) {
    case 'year': return `An ${k.year}`;
    case 'after': return `Après l’an ${k.year}`;
    case 'unprinted': return `An ${k.year}. ${NEVER}`;
    case 'village': return `${names.village(p.w.village)}, an ${k.year}`;
    case 'years': return `De l’an ${k.from} à l’an ${k.to}`;
    case 'headline': return `An ${k.year} : « ${quoted(k.text)} »`;
    case 'custom': return { religion: 'Foi', holiday: 'Fête', law: 'Loi', taboo: 'Interdit' }[k.custom.kind];
    case 'left': return `An ${k.year}, ${after('à', placeOf(p.w, k.place))}. ${called(k.names)}`;
  }
}
function label(l: Label, p: Pen): string {
  switch (l.is) {
    case 'landed': return 'Ici, les premiers ont touché terre';
    case 'happened': return `Ici s’est vraiment passé ceci : « ${quoted(l.headline)} »`;
    case 'killed': return `Ici, on a tué ${p.name(l.person)}`;
    case 'stones': return 'Ici, on a déplacé les bornes';
    case 'left': return `Vous avez laissé ici ${a(l.kind)}`;
    case 'now': return `${capital(the(l.kind))} : c’est ici, à présent`;
  }
}

export const finale: Corrections = {
  lines: { ...THING_LINES, ...LEGEND_LINES, ...SECRET_LINES, ...END_LINES }, objects: TRUTHS, marvels: MARVELS, parts, hole, kicker: (k, p) => spaced(kicker(k, p)), label: (l, p) => spaced(label(l, p)), quoted,
  page: { title: 'Rectifications', happened: (y) => `Ce qui s’est passé, an ${y}`, told: (y) => `Ce qu’on a raconté, an ${y}`, years: (from, to) => (from === to ? `${from}` : `${from} à ${to}`) },
  // Capitals come with `finish`, once all names are in.
  write: (line, value) => spaced(line.replace(/\{([^{}]+)\}/g, (_, h: string) => value(h))),
  custom: (p, c) => `${capital(customName(p.w, c, 9999999))}.`,
  counts: (headline, n) => ` ${headline.toLowerCase()} `.includes(` ${num(n)} `) || ` ${headline.toLowerCase()} `.includes(` ${num(n, true)} `),
  ofPaper: (above, lines) => /«|\bjournal\b/i.test([above.replace(new RegExp(`${IN_PRINT} :.*`), ''), ...lines].join(' ').replace(NEVER, '')),
};
