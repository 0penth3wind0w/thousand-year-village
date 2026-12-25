/** French words for facts. Whatever has an article brings it along: `{place}` is "la source Claire", `{à place}` is "à la source Claire". */
import type { Id } from '../../../engine/types.ts';
import type { Village } from '../../../news/known.ts';
import { mark, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { News } from '../../language.ts';
import { gap } from '../../missing.ts';
import { isFeminine, itemNoun, nameOf, names, placeNoun, sicknessNoun, withArticle } from '../names.ts';
import { READINGS } from '../objects.ts';
import { act, BLOW, customName, deed, faith, goods, melt, people, placeOf, rule, story, tell } from '../report/tell.ts';
import { after, bare, capital, finish, form, num, several, spaced } from '../words.ts';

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
const CRIME: Record<string, string> = { murder: 'meurtre', theft: 'vol', arson: 'incendie', 'deadly-arson': 'incendie mortel', beating: 'coups et blessures' };
const HARVEST: Record<string, string> = { frost: 'le gel', drought: 'la sécheresse', rain: 'la pluie', blight: 'la rouille' };
const DISASTER: Record<string, string> = { plague: 'la maladie', storm: 'la tempête', famine: 'la faim', 'boat-lost': 'le bateau perdu' };
/** After "montre" and "a appris au village". */
export const CRAFT: Record<string, string> = {
  nets: 'les filets noués', traps: 'les pièges à poissons en pierre', keel: 'les bateaux à quille', stars: 'la route par les étoiles', salting: 'le poisson salé', jars: 'les jarres bouchées', manure: 'le fumier d’algues', plough: 'la charrue', resting: 'la jachère', terraces: 'les terrasses',
  ditches: 'les rigoles', acorns: 'le pain de glands', goats: 'l’élevage des chèvres', bark: 'l’écorce contre la fièvre', midwife: 'l’art des sages-femmes', boiling: 'l’eau bouillie', bones: 'les os remis en place', knots: 'les cordes à compter', songs: 'les chants qui se souviennent',
};

/** An old headline gets « » from the line, so what it quotes itself stands in “ ”. */
export const quoted = (headline: string): string => headline.replace(/«\s?/g, '“').replace(/\s?»/g, '”');

function plain(x: Exclude<Fact, true>, v: Village): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'family': return `la famille ${v.w.families[x.id]!.name}`;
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
    case 'gloss': return READINGS[x.kind]?.[x.reading]?.gloss ?? gap('fr', `gloss.${x.kind}.${x.reading}`);
    case 'goods': return goods(x.what);
    case 'item': return withArticle(itemNoun(x.name));
    case 'craft': return CRAFT[x.id];
    case 'sickness': return withArticle(sicknessNoun(x.name));
    case 'food': return names.food(x.name);
    case 'crime': return CRIME[x.of];
    case 'harvest': return HARVEST[x.of];
    case 'blow': return DISASTER[x.of];
    case 'pest': return x.of === 'rats' ? 'les rats' : 'la moisissure';
    case 'disaster': return `${BLOW[x.act] ?? 'la mauvaise année'}${x.year === null ? '' : ` de l’an ${x.year}`}`;
    case 'deed': return x.person < 0 ? tell(v.w, x.claim).replace(/\.$/, '') : deed(v.w, x.claim, x.person);
    case 'rule': return rule(v.w, x.moral);
    case 'custom': return customName(v.w, v.w.customs[x.id]!, x.year ?? 9999999);
    case 'headline': return quoted(x.text);
    default: return gap('fr', `fact.${x.is}`);
  }
}

/** Is this a feminine word, or a woman? Nothing if there is no telling. */
function feminine(key: string, f: Facts, v: Village): boolean | undefined {
  const x = f[key], woman = (id: Id): boolean => v.w.people[id]!.sex === 'f';
  if (!x || typeof x !== 'object') return undefined;
  if (x.is === 'person') return woman(x.id);
  if (x.is === 'pair') return x.ids.every(woman);
  if (x.is === 'family') return true;
  if (x.is === 'reading') return isFeminine(x.kind, x.reading);
  if (x.is === 'place') return placeNoun(v.w.places[x.id]!.name).f === true;
  if (x.is === 'item') return itemNoun(x.name).f === true;
  if (x.is === 'sickness') return sicknessNoun(x.name).f === true;
  return undefined;
}
function hole(name: string, f: Facts, v: Village): string | null | undefined {
  return form(name, (key) => {
    const fact = f[key];
    if (fact && fact !== true) return plain(fact, v);
    // Whoever writes a line asks for these with `{?shelf}`. There are no words behind them.
    if (fact === true) return undefined;
    const r = f['rule'] as FactOf<'rule'> | undefined;
    return key === 'act' ? act(r?.moral.act) : undefined;
  }, (key) => feminine(key, f, v), (word, x) => melt(v.w, word, x));
}

const words = (t: string): Set<string> => new Set(t.toLowerCase().split(/[^\p{L}]+/u).filter((x) => x.length > 3));
export const grammar: Omit<News, 'bank' | 'hints' | 'spots'> = {
  hole, finish,
  story: (v, c) => story(v.w, c),
  custom: (v, c, year) => customName(v.w, c, year ?? 9999999),
  faith: (v, c) => faith(v.w, c),
  join: (sentences) => sentences.join(' '),
  title: capital,
  keepsTitle: (title, faithName) => !/ (de la |du |des |de l’)/.test(title) || (faithName !== undefined && [faithName, after('de', faithName)].some((x) => title.includes(x))),
  mentions: (text, x) => text.toLowerCase().includes(bare(x).toLowerCase()),
  echoes(a, b) { const x = words(a), y = words(b); return [...y].filter((q) => x.has(q)).length >= 0.6 * Math.min(x.size, y.size); },
  uses: (text, x) => text.includes(finish(x)) || text.includes(spaced(bare(x))),
  cites: (text, headline) => text.includes(`«\u00a0${quoted(headline)}\u00a0»`),
};
