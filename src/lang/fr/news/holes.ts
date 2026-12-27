/** French words for facts. Whatever has an article brings it along: `{place}` is "la source Claire", `{à place}` is "à la source Claire". */
import type { Custom, Id } from '../../../engine/types.ts';
import type { Village } from '../../../news/known.ts';
import { ruleFact } from '../../../news/vars.ts';
import { MARK, mark, type Called, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { News } from '../../language.ts';
import { isFeminine, itemNoun, nameOf, names, placeNoun, sicknessNoun, withArticle } from '../names.ts';
import { READINGS, USES } from '../objects.ts';
import { BLOW, CRAFT, CRIME, DISASTER, family, FEMININE_CRAFTS, FIRST, goods, melt, people, placeOf, signName, TOOL } from '../report/nouns.ts';
import { act, customName, customSort, deed, faith, rule, story, tell } from '../report/tell.ts';
import { after, bare, beforeAct, capital, finish, form, num, several, sortOf, spaced, type Sort } from '../words.ts';

const SEASON = ['printemps', 'été', 'automne', 'hiver'], IN = ['au printemps', 'à l’été', 'à l’automne', 'à l’hiver'], THIS = ['ce printemps', 'cet été', 'cet automne', 'cet hiver'];
type Moments = FactOf<'when'> | FactOf<'when-from'> | FactOf<'when-plain'>;
/** "au printemps de l’an 63", or "l’hiver dernier" when it is that recent. */
const when = ({ at, now }: Pick<Moments, 'at' | 'now'>): string => (at.year === now ? THIS[at.season]! : at.year === now - 1 ? `${at.season === 0 ? 'le ' : 'l’'}${SEASON[at.season]} dernier` : `${IN[at.season]} de l’an ${at.year}`);
function whenFrom(f: FactOf<'when-from'>): string {
  const { from, at } = f, gone = at.year - from.year, years = Math.abs(gone);
  if (gone === 0) return at.season === from.season ? (f.again ? 'avant la fin de la saison' : `${THIS[at.season]}-là`) : at.season < from.season ? 'plus tôt cette année-là' : f.again ? `${IN[at.season]} venu` : `${THIS[at.season]}-là`;
  if (years === 1) return gone > 0 ? `${at.season === 0 ? 'au' : 'l’'}${at.season === 0 ? ' ' : ''}${SEASON[at.season]} suivant` : 'l’année d’avant';
  if (years <= 20) return `${num(years)} ans ${gone > 0 ? (f.again && !f.odd ? 'après cela' : 'plus tard') : 'plus tôt'}`;
  return when(f);
}
/** Ways to say how long: [before this many years, ago, for]. */
const LONG: readonly (readonly [number, string, string])[] = [
  [100, 'avant la naissance de la plupart d’entre nous', 'près de cent ans'], [140, 'il y a plus de cent ans', 'plus de cent ans'], [190, 'il y a cent cinquante ans ou plus', 'cent cinquante ans'], [280, 'il y a quelque deux cents ans', 'deux cents ans'],
  [380, 'il y a quelque trois cents ans', 'trois cents ans'], [500, 'il y a quatre cents ans ou plus', 'quatre cents ans'], [Infinity, 'il y a plus longtemps qu’on ne sait compter', 'des centaines d’années'],
];
const HARVEST: Record<string, string> = { frost: 'le gel', drought: 'la sécheresse', rain: 'la pluie', blight: 'la rouille' };
/** How the first of them came to be here: at the end of a clause, or after a comma. */
export const ORIGIN: Record<string, string> = { wreck: 'quand leur bateau s’est ouvert sur les rochers', war: 'pour échapper à une guerre', banished: 'parce qu’ailleurs on leur avait montré la mer', hunger: 'pour échapper à la faim', drifted: 'après onze jours à la dérive', debt: 'avec un peu d’avance sur leurs créanciers' };
/** What people say about the elder: it follows the name. */
const SLUR: Record<string, string> = { hoard: 'cache des vivres', bribe: 'rend service contre des cadeaux', kin: 'ne juge que pour sa famille', mad: 'parle désormais aux meubles', well: 'a souillé la source' };
/** What a quarrel or a crime was over. */
const OVER: Record<string, string> = {
  seizure: 'pour une dette', quarrel: 'pour un mot de trop', theft: 'pour un vol', beating: 'après une raclée', 'inheritance-quarrel': 'pour un héritage', 'moved-stones': 'pour un sillon de terre', arson: 'après un incendie',
  'elder-contest': 'pour la chaise d’ancien', elopement: 'pour un mariage', slander: 'pour une vieille histoire', 'secret-out': 'après un secret éventé',
};

/** An old headline gets « » from the line, so what it quotes itself stands in “ ”. */
export const quoted = (headline: string): string => headline.replace(/«\s?/g, '“').replace(/\s?»/g, '”');

function plain(x: Exclude<Fact, true>, v: Village): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'family': return family(v.w.families[x.id]!.name);
    case 'someone': return x.family === null ? 'quelqu’un' : `quelqu’un de la famille ${v.w.families[x.family]!.name}`;
    case 'surname': return names.family(x.name);
    case 'surnames': return x.names.join(' et ');
    case 'pair': return `${mark(x.ids[0])} et ${mark(x.ids[1])}`;
    case 'place': return placeOf(v.w, x.id);
    case 'number': return num(x.n);
    case 'age': case 'year': return String(x.n);
    case 'in-year': return `l’an ${x.n}`;
    case 'people': return people(x.n);
    case 'others': return several(Math.max(1, x.n), 'autre', 'autres');
    case 'years': return x.n < 1 ? 'moins d’un an' : several(x.n, 'an', 'ans');
    case 'deaths': return several(x.n, 'mort', 'morts');
    case 'children': return several(x.n, 'enfant', 'enfants');
    case 'ago': return LONG.find(([n]) => x.n < n)![1];
    case 'span': return LONG.find(([n]) => x.n < n)![2];
    case 'when': return when(x);
    case 'when-from': return whenFrom(x);
    case 'when-plain': return x.at.year === x.now ? THIS[x.at.season] : `${IN[x.at.season]} de l’an ${x.at.year}`;
    case 'reading': return nameOf(x.kind, x.reading);
    case 'gloss': return READINGS[x.kind]![x.reading]!.gloss;
    case 'goods': return goods(x.what);
    case 'item': return withArticle(itemNoun(x.name));
    case 'craft': return CRAFT[x.id];
    case 'sickness': return withArticle(sicknessNoun(x.name));
    case 'food': return names.food(x.name);
    case 'crime': return CRIME[x.of] ?? 'un crime';
    case 'harvest': return HARVEST[x.of];
    case 'origin': return ORIGIN[x.of];
    case 'slur': return SLUR[x.of];
    case 'omen': return signName(x.of);
    case 'over': return x.kind !== null ? `à cause ${after('de', nameOf(x.kind, x.reading!))}` : OVER[x.what];
    case 'use': return USES[x.kind]![x.use];
    case 'invention': return FIRST[x.id];
    case 'blow': return DISASTER[x.of];
    case 'pest': return x.of === 'rats' ? 'les rats' : 'la moisissure';
    case 'disaster': return `${BLOW[x.act] ?? 'la mauvaise année'}${x.year === null ? '' : ` de l’an ${x.year}`}`;
    case 'deed': return x.person < 0 ? tell(v.w, x.claim).replace(/\.$/, '') : deed(v.w, x.claim, x.person);
    case 'rule': return rule(v.w, x.moral, of(x));
    case 'custom': return custom(v, v.w.customs[x.id]!, x.year, x.as);
    case 'headline': return x.bare ? quoted(x.text).replace(/[“”]/g, '') : quoted(x.text);
    // The rest is for the finale.
    default: return undefined;
  }
}
/** The thing a rule is about, by the name the reader knows. */
const of = (r: FactOf<'rule'>): Called | null => (r.kind === null || r.reading === null ? null : { kind: r.kind, reading: r.reading });
/** A rule keeps the name the thing had when it was made, unless the story around it uses another. */
function custom(v: Village, c: Custom, year: number | null, as: Called | null): string {
  const at = year ?? 9999999, m = c.was.find((x) => at <= x.until)?.moral ?? c.moral;
  return customName(v.w, c, at, of(ruleFact(v, m, as)));
}

/** What the words around a fact have to agree with. Nothing if there is no telling. */
function sort(key: string, f: Facts, v: Village): Sort | undefined {
  const x = f[key], woman = (id: Id): boolean => v.w.people[id]!.sex === 'f';
  if (key === 'tool') { const c = f['toolcraft'] as FactOf<'craft'> | undefined; return c && sortOf(TOOL[c.id]!); }
  if (key === 'blowword') return sort('blow', f, v);
  if (!x || x === true) return undefined;
  // A line that was picked before: "un bloc de petits carrés".
  if (typeof x === 'string') return sortOf(x);
  switch (x.is) {
    case 'person': return { f: woman(x.id) };
    case 'pair': return { f: x.ids.every(woman), many: true };
    // Whoever did the last thing to an object is a person, or gets no pronoun.
    case 'someone': return key === 't' ? undefined : {};
    case 'family': return { f: true };
    case 'reading': return { f: isFeminine(x.kind, x.reading) };
    case 'place': { const n = placeNoun(v.w.places[x.id]!.name); return { f: n.f === true, many: n.many === true }; }
    case 'item': return { f: itemNoun(x.name).f === true };
    case 'sickness': return { f: sicknessNoun(x.name).f === true };
    case 'craft': return { f: FEMININE_CRAFTS.includes(x.id), many: CRAFT[x.id]!.startsWith('les ') };
    case 'food': return { ...sortOf(names.food(x.name)), f: ['eels', 'mussels', 'seal meat'].includes(x.name) };
    case 'goods': return x.what === 'food' ? { many: true } : x.what === 'land' ? { f: true } : { f: itemNoun(x.what).f === true };
    case 'custom': return customSort(custom(v, v.w.customs[x.id]!, x.year, x.as));
    case 'number': case 'years': case 'deaths': case 'children': case 'others': return { many: x.n > 1 };
    case 'people': return { f: true, many: x.n > 1 };
    default: { const word = plain(x, v); return word === undefined ? undefined : sortOf(word); }
  }
}
function hole(name: string, f: Facts, v: Village): string | null | undefined {
  return form(name, (key) => {
    const x = f[key], r = f['rule'] as FactOf<'rule'> | undefined;
    // Whoever writes a line asks for these with `{?shelf}`. There are no words behind them.
    if (x === true) return undefined;
    if (x) return plain(x, v);
    switch (key) {
      // What a feast is about stands in the line already, so there it is only a pronoun.
      case 'act': case 'plainact': return r && act(r.moral.act, r.moral.kind === 'thing-feast' ? null : of(r));
      case 'fullact': return r && act(r.moral.act, of(r));
      case 'doit': return r && act(r.moral.act);
      case 'tool': { const c = f['toolcraft'] as FactOf<'craft'> | undefined; return c && TOOL[c.id]; }
      case 'blowword': { const b = f['blow'] as FactOf<'blow'> | undefined; return b && DISASTER[b.of] && bare(DISASTER[b.of]!); }
      case 'sign': { const s = f['signs'] as FactOf<'deed'> | undefined; return s && tell(v.w, s.claim).replace(/\.$/, ''); }
    }
    return undefined;
  }, (key) => sort(key, f, v), (word, x, key) => (/act$|^doit$|^use$/.test(key) ? beforeAct(word, x) : melt(v.w, word, x)));
}

const words = (t: string): Set<string> => new Set(t.toLowerCase().split(/[^\p{L}]+/u).filter((x) => x.length > 3));
export const grammar: Omit<News, 'bank' | 'hints' | 'spots'> = {
  hole, finish,
  story: (v, c) => story(v.w, c),
  custom,
  // It stands in the paper's own name, where nobody is named in full.
  faith: (v, c) => faith(v.w, c).replace(MARK, (_, id: string) => names.given(v.w.people[Number(id)]!.name)),
  join: (sentences) => sentences.join(' '),
  sentences: (text) => (text.match(/[^.!?]+[.!?]+/g) ?? []).map((x) => x.replace(/^[^\p{L}\p{N}\u0001]+/u, '')),
  title: capital,
// Only these names have a faith in them: see `paper.name@pious`.
  keepsTitle: (title, faithName) => !/^(Le Témoin|La Lampe) |[ \u00a0]: une lecture$/.test(title) || (faithName !== undefined && [faithName, after('de', faithName)].some((x) => title.toLowerCase().includes(x.toLowerCase()))),
  mentions: (text, x) => text.toLowerCase().includes(bare(x).toLowerCase()),
  echoes(a, b) { const x = words(a), y = words(b); return [...y].filter((q) => x.has(q)).length >= 0.6 * Math.min(x.size, y.size); },
  uses: (text, x) => text.includes(finish(x)) || text.includes(spaced(bare(x))),
  cites: (text, headline) => text.includes(`«\u00a0${quoted(headline)}\u00a0»`),
};
