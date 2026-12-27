/** English words for facts, and what English does to a finished line. */
import { CRAFTS } from '../../../engine/crafts.ts';
import { objectKind, readingOf } from '../../../engine/objects.ts';
import type { Claim, Custom, Id } from '../../../engine/types.ts';
import type { Village } from '../../../news/known.ts';
import { ruleFact } from '../../../news/vars.ts';
import { plainName } from '../../../news/write.ts';
import { readingAs } from '../../../report/look.ts';
import { mark, type Called, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { News } from '../../language.ts';
import { MARVEL_FAITH, signName } from '../report/marvels.ts';
import { customName, moralText, storyClause, tell } from '../report/tell.ts';
import { blowName } from '../report/things.ts';
import { craftName, first } from '../report/words.ts';

const ONES = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
/** Numbers in words, as a newspaper prints them. */
export const num = (n: number): string => n < 20 ? ONES[n]! : n < 100 ? `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${ONES[n % 10]}` : ''}`
  : `${n < 200 ? 'a' : ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` and ${num(n % 100)}` : ''}`;

const SEASON = ['spring', 'summer', 'autumn', 'winter'];
const ORIGIN: Record<string, string> = {
  wreck: 'off a ship that had come apart on the rocks', war: 'away from a war', banished: 'after being told to leave somewhere else',
  hunger: 'out of a country with nothing left to eat', drifted: 'after eleven days adrift', debt: 'some way ahead of their debts',
};
const CRIME: Record<string, string> = { murder: 'a killing', theft: 'theft', arson: 'burning a house', 'deadly-arson': 'a deadly fire', beating: 'a beating' };
const BLOW: Record<string, string> = { plague: 'the sickness', storm: 'the storm', famine: 'the hunger', 'boat-lost': 'the lost boat' };
const SLUR: Record<string, string> = {
  hoard: 'is hiding food', bribe: 'takes gifts for favors', kin: 'only ever judges for the family', mad: 'has begun talking to the furniture', well: 'has fouled the spring',
};
const OVER: Record<string, string> = {
  seizure: 'over a debt', quarrel: 'over an insult', theft: 'over a theft', beating: 'after a beating', 'inheritance-quarrel': 'over an inheritance', 'moved-stones': 'over a furrow of land', arson: 'after a fire',
  'elder-contest': 'over the elder\'s chair', elopement: 'over a wedding', slander: 'over an old story', 'secret-out': 'after a secret comes out',
};

type Moments = FactOf<'when'> | FactOf<'when-from'> | FactOf<'when-plain'>;
/** "in the spring of year 63", or "last spring" when it is that recent. */
const when = ({ at, now }: Pick<Moments, 'at' | 'now'>): string => at.year === now ? `this ${SEASON[at.season]}` : at.year === now - 1 ? `last ${SEASON[at.season]}` : `in the ${SEASON[at.season]} of year ${at.year}`;
/** The same, told from another event nearby: "that same autumn", "four years later". */
function whenFrom(f: FactOf<'when-from'>): string {
  const { from, at } = f, gap = at.year - from.year, years = Math.abs(gap);
  if (f.again && gap === 0) return at.season === from.season ? 'before that season was out' : `by ${SEASON[at.season]}`;
  if (f.again && gap > 1 && years <= 20 && !f.odd) return `${num(years)} years after that`;
  if (gap === 0) return at.season === from.season ? `that same ${SEASON[at.season]}` : at.season < from.season ? 'earlier that year' : `that ${SEASON[at.season]}`;
  if (years === 1) return gap > 0 ? `the next ${SEASON[at.season]}` : 'the year before';
  if (years <= 20) return `${num(years)} years ${gap > 0 ? 'later' : 'earlier'}`;
  return when(f);
}
function longAgo(years: number): string {
  if (years < 100) return 'before most of us were born';
  if (years < 140) return 'more than a hundred years ago';
  if (years < 190) return 'a hundred and fifty years ago or more';
  if (years < 280) return 'some two hundred years ago';
  if (years < 380) return 'some three hundred years ago';
  if (years < 500) return 'four hundred years ago or more';
  return 'longer ago than anyone can count';
}
function longSpan(years: number): string {
  if (years < 100) return 'most of a hundred years';
  if (years < 140) return 'more than a hundred years';
  if (years < 190) return 'a hundred and fifty years';
  if (years < 280) return 'two hundred years';
  if (years < 380) return 'three hundred years';
  if (years < 500) return 'four hundred years';
  return 'hundreds of years';
}

const familyOf = (v: Village, id: Id): string => `the ${v.w.families[id]!.name} family`;
const nameOf = (kind: string, reading: string): string => readingOf(kind, reading).name;

/**
 * What must or must not be done, with the object named: "leave room beside the One-Footed Guest", where the rule
 * itself only says "it". Readers have not all been to the meeting.
 */
function actOf(r: Pick<FactOf<'rule'>, 'moral' | 'kind' | 'reading'>): string | undefined {
  const { act } = r.moral;
  // Here "it" is the hole, the blowing, or the village itself.
  if (r.kind === null || /\banything\b|\bhole without\b|\bpeople it\b|\buntil it hurts\b|\bwhere it stands\b/.test(act ?? '')) return act;
  return act?.replace(/\b(it|them|him)\b/, `the ${nameOf(r.kind, r.reading!)}`);
}
/** The words of a rule with the object put in. */
const spelled = (r: FactOf<'rule'>, text: string): string => (r.moral.act === undefined ? text : text.replace(r.moral.act, actOf(r)!));

/** The story as a clause. Names keep their capital, other first words lose it, and numbers are spelled out. */
export function story(v: Village, c: Claim): string {
  // The full account of an object runs to several sentences. This is the short of it.
  if (c.lore && !c.marvel) return `${c.who?.person !== undefined ? plainName(v, c.who.person) : c.who?.family !== undefined ? familyOf(v, c.who.family) : 'somebody'} found the ${readingAs(v.w, c.lore.thing, c.lore.reading).name}${c.place === null ? '' : ` at ${v.w.places[c.place]!.name}`}`;
  const text = storyClause(v.w, { ...c, because: null }).replace(/\b\d+\b/g, (n) => num(Number(n)));
  const names = [c.who, c.to].flatMap((f) => (f?.person !== undefined ? [first(v.w, f.person)] : [])).concat(c.place === null ? [] : [v.w.places[c.place]!.name.split(' ')[0]!]);
  return names.includes(text.split(' ')[0]!) ? text : text.charAt(0).toLowerCase() + text.slice(1);
}
/** What a custom was called in a year, and today if none is given. */
const custom = (v: Village, c: Custom, year: number | null, as: Called | null): string => {
  const moral = c.was.find((x) => (year ?? 9999999) <= x.until)?.moral ?? c.moral;
  return spelled(ruleFact(v, moral, as), customName(v.w, c, year ?? 9999999));
};

/** Words for a fact, if the hole asks for nothing in particular. */
function plain(name: string, x: Exclude<Fact, true>, v: Village): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'family': return familyOf(v, x.id);
    case 'someone': return x.family === null ? 'somebody' : `one of ${familyOf(v, x.family)}`;
    case 'surname': return x.name;
    case 'surnames': return x.names.join(' and ');
    case 'pair': return `${mark(x.ids[0])} and ${mark(x.ids[1])}`;
    case 'place': return v.w.places[x.id]!.name;
    case 'number': return num(x.n);
    case 'age': case 'year': return String(x.n);
    case 'in-year': return `year ${x.n}`;
    case 'people': return x.n === 1 ? 'one person' : `${num(x.n)} people`;
    case 'others': return x.n === 1 ? 'one other' : `${num(Math.max(1, x.n))} others`;
    case 'years': return x.n > 1 ? `${num(x.n)} years` : x.n === 1 ? 'one year' : 'less than a year';
    case 'deaths': return x.n === 1 ? 'one death' : `${num(x.n)} deaths`;
    case 'children': return `${num(x.n)} children`;
    case 'ago': return longAgo(x.n);
    case 'span': return longSpan(x.n);
    case 'when': return when(x);
    case 'when-from': return whenFrom(x);
    case 'when-plain': return x.at.year === x.now ? `this ${SEASON[x.at.season]}` : `in the ${SEASON[x.at.season]} of year ${x.at.year}`;
    // `what` stands where anything may stand, and so it comes with its article. `name` has its own in the line.
    case 'reading': return `${name === 'what' ? 'the ' : ''}${nameOf(x.kind, x.reading)}`;
    case 'gloss': return readingOf(x.kind, x.reading).gloss;
    case 'use': return objectKind(x.kind)!.uses[x.use];
    case 'goods': return x.what === 'food' ? 'food' : x.what === 'land' ? (name === 'goods' ? 'a strip of land' : 'land') : `the ${x.what}`;
    case 'item': return `the ${x.name}`;
    case 'craft': return craftName(x.id);
    case 'invention': return CRAFTS.find((c) => c.id === x.id)?.first;
    case 'sickness': case 'food': return x.name;
    case 'crime': return CRIME[x.of] ?? 'a crime';
    case 'harvest': return x.of;
    case 'origin': return ORIGIN[x.of];
    case 'blow': return BLOW[x.of];
    case 'pest': return x.of === 'rats' ? 'rats' : 'mould';
    case 'slur': return SLUR[x.of];
    case 'omen': return signName(x.of);
    case 'disaster': return `${blowName(x.act)}${x.year === null ? '' : ` of year ${x.year}`}`;
    case 'deed': return story(v, x.claim).replace(plainName(v, x.person), v.w.people[x.person]!.sex === 'f' ? 'she' : 'he');
    case 'rule': return spelled(x, moralText(v.w, x.moral));
    case 'custom': return custom(v, v.w.customs[x.id]!, x.year, x.as);
    case 'over': return x.kind !== null ? `over the ${nameOf(x.kind, x.reading!)}` : OVER[x.what];
    case 'headline': return x.bare ? x.text.replace(/[\u201c\u201d]/g, '') : quoted(x.text);
  }
}

/** Some crafts are things, and some are one thing. */
const ONE = ['nets', 'jars', 'knots', 'keel'];
/** The words that a line gets for something that is so. The rest are their own word: `{shelf}` is a shelf. */
const SO: Record<string, string> = { handy: 'it', loss: 'it', inlaw: 'mother-in-law' };
/** he, him and his for one person; they for a family. */
export const PRONOUNS: Record<string, [f: string, m: string, n: string]> = { he: ['she', 'he', 'they'], him: ['her', 'him', 'them'], his: ['her', 'his', 'their'], himself: ['herself', 'himself', 'themselves'] };

function hole(name: string, f: Facts, v: Village): string | null | undefined {
  const x = f[name];
  if (x === true) return SO[name] ?? name;
  if (x) return plain(name, x, v);
  const rule = f['rule'] as FactOf<'rule'> | undefined;
  switch (name) {
    case 'tool': { const c = f['toolcraft'] as FactOf<'craft'> | undefined; return c && (ONE.includes(c.id) ? 'one' : 'it'); }
    case 'blowword': { const b = f['blow']; return b && b !== true ? plain(name, b, v)?.replace('the ', '') : undefined; }
    case 'sign': { const s = f['signs'] as FactOf<'deed'> | undefined; return s && tell(v.w, s.claim).replace(/\.$/, ''); }
    // "Take off their own hat to it: it is the rule now" leaves a reader asking whose.
    case 'act': case 'plainact': { const act = rule && (rule.moral.kind === 'thing-feast' ? rule.moral.act : actOf(rule)); return name === 'plainact' && /\bthe(y|ir)\b/.test(act ?? '') ? undefined : act; }
    case 'fullact': return rule && actOf(rule);
    case 'doit': return rule?.moral.act;
  }
  const m = /^(.+?)(he|him|his|himself)$/.exec(name), who = m && f[m[1]!];
  if (!m || !who || typeof who !== 'object') return undefined;
  const forms = PRONOUNS[m[2]!]!;
  if (who.is === 'person') return forms[v.w.people[who.id]!.sex === 'f' ? 0 : 1];
  // Whoever did the last thing to an object is a person, or gets no pronoun.
  return (who.is === 'family' || who.is === 'someone') && m[1] !== 't' ? forms[2] : undefined;
}

/** Capitals after full stops, curly quotes, and no doubled words from joined names. */
export function tidy(text: string): string {
  return text
    .replace(/\s+/g, ' ').trim()
    // The dead are usually several, and the lines are written for that.
    .replace(/\b(one (?:person|death)(?: fewer)?) (were|are|have)\b/gi, (_, one: string, verb: string) => `${one} ${verb === 'were' ? 'was' : verb === 'are' ? 'is' : 'has'}`)
    .replace(/\b(there|now) (were|are) (one (?:person|death))\b/gi, (_, a: string, verb: string, one: string) => `${a} ${verb === 'were' ? 'was' : 'is'} ${one}`)
    .replace(/\bafter that that\b/g, 'later that')
    // Names begin with anything: an Onion Board, an Eketi. Only One- sounds like a W.
    .replace(/\b([Aa]) (?=[AEIOU]\p{Ll})(?!One\b)/gu, '$1n ')
    // After a closing quote only when it ended in a full stop: "How?" said Wod.
    .replace(/(^["']?|[.!?]\s+["']?|\.["']\s+)([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase())
    .replace(/(^|[\s(\u2014])"/g, '$1\u201c').replace(/"/g, '\u201d')
    .replace(/(^|[\s(\u201c])'/g, '$1\u2018').replace(/'/g, '\u2019');
}
function echoes(a: string, b: string): boolean {
  const words = (t: string): Set<string> => new Set(t.toLowerCase().split(/[^\p{L}]+/u).filter((x) => x.length > 2));
  const x = words(a), y = words(b);
  return [...y].filter((q) => x.has(q)).length >= 0.6 * Math.min(x.size, y.size);
}

/** A headline inside quotation marks. The ones it has itself become single. */
export const quoted = (headline: string): string => headline.replace(/\u201c/g, '\u2018').replace(/\u201d/g, '\u2019');

export const grammar: Omit<News, 'bank' | 'hints' | 'spots'> = {
  hole, story, custom, echoes, finish: tidy,
  faith(v, c) {
    const { marvel, lore } = v.w.versions[c.founding]!.claim;
    return marvel && !lore ? MARVEL_FAITH[marvel]! : custom(v, c, c.begun, null).replace('the Faith of ', '');
  },
  join: (sentences) => sentences.join(' '),
  sentences: (text) => (text.match(/[^.!?]+[.!?]+/g) ?? []).map((x) => x.replace(/^[^\p{L}\p{N}\u0001]+/u, '')),
  // A villager called Skinda is no Skin. "A yellow ribbon" may begin a sentence.
  uses: (text, words) => new RegExp(`(?:^|\\P{L})${words.replace(/^[a-z]/, (c) => `[${c}${c.toUpperCase()}]`).replace(/'/g, "['\u2019]")}(?!\\p{L})`, 'u').test(text),
  title: (text) => text.replace(/^the /, 'The ').replace(/'/g, '\u2019'),
  keepsTitle: (title, faith) => !/ of the /.test(title) || (faith !== undefined && title.replace(/\u2019/g, "'").includes(faith)),
  mentions: (text, words) => new RegExp(`\\b${words}\\b`, 'i').test(text),
  cites: (text, headline) => text.includes(`\u201c${quoted(headline)}\u201d`),
};
