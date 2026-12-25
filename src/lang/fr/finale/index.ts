/** The finale in French: words for facts, headings, and how a line takes its values. */
import type { Pen } from '../../../finale/pen.ts';
import { asked } from '../../acts.ts';
import { mark, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { Corrections, Kicker, Label, Part } from '../../language.ts';
import { gap, unfinished } from '../../missing.ts';
import { isFeminine, nameOf, names, placeNoun } from '../names.ts';
import { quoted } from '../news/holes.ts';
import { OBJECTS, READINGS } from '../objects.ts';
import { act, BLOW, customName, feast, melt, people, placeOf, rule as asks } from '../report/tell.ts';
import { after, capital, form, list, num, several, spaced } from '../words.ts';
import { END_LINES } from './bank/ends.ts';
import { LEGEND_LINES, MARVELS, RULES } from './bank/legends.ts';
import { TRUTHS } from './bank/objects.ts';
import { SECRET_LINES } from './bank/secrets.ts';
import { THING_LINES } from './bank/things.ts';

/** What the finder was doing: "l’a trouvé, en lavant du linge". */
const ERRANDS: Record<string, string> = {
  water: 'en allant à l’eau', washing: 'en lavant du linge', plough: 'en labourant', hoeing: 'en sarclant', tide: 'en longeant la laisse de mer', net: 'en remontant un filet', visit: 'en allant sur les tombes', firewood: 'en ramassant du bois', goat: 'en cherchant une chèvre',
  shortcut: 'en prenant un raccourci', mussels: 'en cueillant des moules', reeds: 'en coupant des roseaux', stuck: 'en retirant un pied de la vase', eggs: 'en ramassant des œufs', dare: 'en grimpant par défi', playing: 'en jouant', digging: 'en creusant', rafters: 'en vidant les combles', visiting: 'en visite', 'visit-again': 'en visite',
};
const times = (n: number): string => (n === 1 ? 'une fois' : `${num(n, true)} fois`);
const the = (kind: string): string => OBJECTS[kind]![0], a = (kind: string): string => OBJECTS[kind]![1];

function plain(name: string, x: Exclude<Fact, true>, p: Pen): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'persons': return list(x.ids.map(mark));
    case 'given': return names.given(x.name);
    case 'surname': return names.family(x.name);
    case 'family': return `la famille ${p.w.families[x.id]!.name}`;
    case 'place': return placeOf(p.w, x.id);
    case 'number': return num(x.n, true);
    case 'age': case 'year': return String(x.n);
    case 'years': return x.n < 1 ? 'moins d’un an' : several(x.n, 'an', 'ans');
    case 'people': return people(x.n);
    case 'times': return times(x.n);
    case 'reading': return nameOf(x.kind, x.reading);
    case 'gloss': return READINGS[x.kind]?.[x.reading]?.gloss ?? gap('fr', `gloss.${x.kind}.${x.reading}`);
    case 'object': return name === 'the' || name === 'it' ? the(x.kind) : a(x.kind);
    case 'objects': return list(x.kinds.map(the));
    case 'errand': return ERRANDS[x.of] ?? 'en passant par là';
    case 'marvel': return MARVELS[x.of]?.[1] ?? gap('fr', `marvel.${x.of}`);
    case 'woke': return TRUTHS[x.kind]?.woke;
    case 'disaster': return BLOW[x.act] ?? 'la mauvaise année';
    case 'rule': return name === 'rule' ? (RULES[x.moral.kind] ?? gap('fr', `finale.rule.${x.moral.kind}`)).replace('{name}', asked(x.moral.act) ? feast(x.moral) : '') : asks(p.w, x.moral);
    default: return gap('fr', `finale.fact.${x.is}`);
  }
}
function hole(name: string, f: Facts, p: Pen): string | null | undefined {
  return form(name, (key) => {
    const x = f[key], r = f['rule'] as FactOf<'rule'> | undefined;
    if (x && x !== true) return plain(key, x, p);
    return key === 'act' ? act(r?.moral.act) : undefined;
  }, (key) => feminine(f[key], p), (word, x) => melt(p.w, word, x));
}
/** Is this a feminine word, or a woman? Nothing if there is no telling. */
function feminine(x: Fact | null | undefined, p: Pen): boolean | undefined {
  if (!x || typeof x !== 'object') return undefined;
  switch (x.is) {
    case 'person': return p.person(x.id).sex === 'f';
    case 'persons': return x.ids.every((id) => p.person(id).sex === 'f');
    case 'family': return true;
    case 'object': return a(x.kind).startsWith('une ');
    case 'reading': return isFeminine(x.kind, x.reading);
    case 'place': return placeNoun(p.w.places[x.id]!.name).f === true;
    default: return undefined;
  }
}

const parts: Record<Part, string> = {
  things: 'Ce que vous avez laissé', 'things-rest': 'Et aussi', 'things-little': 'Ce dont on n’a pas fait grand cas', legends: 'Ce qu’ils croyaient', began: 'Comment tout a commencé', rules: 'Les règles', secrets: 'Jamais découvert', heads: 'Les gros titres',
};
const NEVER = 'Jamais dans le journal';
function called(x: Extract<Kicker, { is: 'left' }>['names']): string {
  switch (x) {
    case 'not-found': return 'Jamais trouvé';
    case 'in-passing': return 'Nommé seulement en passant';
    case 'only-small-print': return 'Seulement en petits caractères';
    case 'named-in-small-print': return 'Nommé seulement en petits caractères';
    case 'never-named': return 'Jamais nommé dans le journal';
  }
  const all = x.map((n) => `« ${n} »`);
  return `Imprimé sous le nom de ${all.length === 1 ? all[0]! : `${all.slice(0, -1).join(', puis ')}, et pour finir ${all.at(-1)!}`}`;
}
function kicker(k: Kicker, p: Pen): string {
  switch (k.is) {
    case 'year': return `An ${k.year}`;
    case 'after': return `Après l’an ${k.year}`;
    case 'unprinted': return `An ${k.year}. ${NEVER}`;
    case 'village': return `${names.village(p.w.village)}, an ${k.year}`;
    case 'years': return `De l’an ${k.from} à l’an ${k.to}`;
    case 'headline': return `An ${k.year} : « ${quoted(k.text)} »`;
    case 'custom': return { religion: 'Foi', holiday: 'Fête', law: 'Loi', taboo: 'Interdit' }[k.custom.kind];
    case 'left': return `Laissé ${after('à', placeOf(p.w, k.place))}, an ${k.year}. ${called(k.names)}`;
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

export const finale: Corrections = unfinished<Corrections>('fr', 'finale', {
  lines: { ...THING_LINES, ...LEGEND_LINES, ...SECRET_LINES, ...END_LINES }, objects: TRUTHS, marvels: MARVELS, parts, hole, kicker: (k, p) => spaced(kicker(k, p)), label: (l, p) => spaced(label(l, p)), quoted,
  page: { title: 'Rectifications', happened: (y) => `Ce qui s’est passé, an ${y}`, told: (y) => `Ce qu’on a raconté, an ${y}`, years: (from, to) => (from === to ? `${from}` : `${from} à ${to}`) },
  // Capitals come with `finish`, once all names are in.
  write: (line, value) => spaced(line.replace(/\{([^{}]+)\}/g, (_, h: string) => value(h))),
  custom: (p, c) => `${capital(customName(p.w, c, 9999999))}.`,
  counts: (headline, n) => ` ${headline.toLowerCase()} `.includes(` ${num(n)} `) || ` ${headline.toLowerCase()} `.includes(` ${num(n, true)} `),
  ofPaper: (above, lines) => /«|\bjournal\b/i.test([above.replace(/Imprimé sous.*/, ''), ...lines].join(' ').replace(NEVER, '')),
});
