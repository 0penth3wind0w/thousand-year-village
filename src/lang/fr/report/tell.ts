/** The villagers' voice in French: stories as they are told, and the customs that grew from them. People are marks. */
import type { Claim, Custom, Figure, Moral, WorldState } from '../../../engine/types.ts';
import { asked } from '../../acts.ts';
import { mark } from '../../facts.ts';
import { gap } from '../../missing.ts';
import { itemNoun, nameOf, names, placeNoun, sicknessNoun, withArticle } from '../names.ts';
import { READINGS } from '../objects.ts';
import { after, capital, several } from '../words.ts';

export const placeOf = (w: WorldState, id: number): string => withArticle(placeNoun(w.places[id]!.name));
/** `de`, `à` or `que` before somebody. The mark becomes a name later, but the little word has to know now how that name begins. */
export function before(w: WorldState, word: 'de' | 'à' | 'que', id: number): string {
  const name = names.given(w.people[id]!.name);
  return after(word, name).replace(name, mark(id));
}
/** The same before any words. They may begin with somebody: "on dit qu’Ororia ...". */
export function melt(w: WorldState, word: 'de' | 'à' | 'que', text: string): string {
  const m = /^\u0001(\d+)\u0002/.exec(text);
  return m ? before(w, word, Number(m[1])) + text.slice(m[0].length) : after(word, text);
}
export const who = (w: WorldState, f: Figure | null, unknown = 'on ne sait qui'): string => (f?.person !== undefined ? mark(f.person) : f?.family !== undefined ? `la famille ${w.families[f.family]!.name}` : unknown);
/** Is it a woman, or a family? */
export const isF = (w: WorldState, f: Figure | null): boolean => (f?.person !== undefined ? w.people[f.person]!.sex === 'f' : f?.family !== undefined);
export const people = (n: number): string => several(n, 'personne', 'personnes', true);
export const goods = (what: string): string => (what === 'food' ? 'de quoi manger' : what === 'land' ? 'une bande de terre' : withArticle(itemNoun(what)));

/** What an uncanny story says happened, as a clause. */
const MARVELS: Record<string, (w: WorldState, c: Claim) => string> = {
  'whale-mouth': (w, c) => `${who(w, c.who)} a conduit ${people(c.count ?? 0)} hors de la gueule d’une baleine et fondé le village`,
};
/** What a faith that came of it is a faith in. */
export const MARVEL_FAITH: Record<string, string> = { 'whale-mouth': 'la Baleine' };
/** Something hard that somebody did, after "a": what it is, and what it is when it was the end of them. */
const FEATS: Record<string, readonly [did: string, died: string]> = {
  swim: ['fait le tour de l’île à la nage', 'péri en faisant le tour de l’île à la nage'], row: ['ramé seul jusqu’à perdre la terre de vue, puis dans l’autre sens', 'ramé jusqu’à perdre la terre de vue, et n’a pas été revu'],
};
/** What became of the bad year, by the act of the story about it. */
export const BLOW: Partial<Record<Claim['act'], string>> = { starved: 'la famine', storm: 'la tempête', drowned: 'la noyade', plague: 'la maladie', 'failed-harvest': 'la mauvaise récolte', buried: 'l’éboulement' };

function clause(w: WorldState, c: Claim): string {
  const a = who(w, c.who), b = who(w, c.to), at = c.place === null ? '' : ` ${after('à', placeOf(w, c.place))}`, n = c.count ?? 0;
  if (c.marvel) return MARVELS[c.marvel]?.(w, c) ?? gap('fr', `marvel.${c.marvel}`);
  switch (c.act) {
    case 'killed': return `${a} a tué ${b}${at}`;
    case 'arrived': return c.to ? `${a} est revenu${isF(w, c.who) ? 'e' : ''} par la mer, enfant ${melt(w, 'de', b)} qu’on croyait perdu${isF(w, c.to) ? 'e' : ''}` : `${a} est sorti${isF(w, c.who) ? 'e' : ''} de la mer${at}`;
    case 'plague': { const x = c.thing ? sicknessNoun(c.thing) : null; return `${x ? withArticle(x) : 'une maladie'} a emporté ${people(n)}${c.to ? `, et c’est ${b} qui l’avait ${x && !x.f ? 'apporté' : 'apportée'}` : ''}`; }
    case 'storm': return `une tempête a éclaté${c.place === null ? '' : ` sur ${placeOf(w, c.place)}`} et emporté ${people(n)}`;
    case 'starved': return `une famine a emporté ${people(n)}`;
    case 'feat': { const [what, died] = [(c.thing ?? '').replace('-died', ''), (c.thing ?? '').endsWith('-died')], x = FEATS[what]; return x ? `${a} a ${x[died ? 1 : 0]}${c.to ? `, par amour pour ${b}` : ''}` : gap('fr', `feat.${what}`); }
    default: return gap('fr', `belief.${c.act}`);
  }
}
/** How the story of an object ends, with "it" for the object. */
function turned(w: WorldState, how: string, f: Figure | null): string {
  switch (how) {
    case 'given': return `${who(w, f, 'quelqu’un')} l’a offert à tout le village`;
    default: return gap('fr', `turn.${how}`);
  }
}
function found(w: WorldState, c: Claim): string[] {
  const l = c.lore!, kind = w.things[l.thing]!.kind, r = READINGS[kind]?.[l.reading];
  return [
    `${who(w, c.who, 'quelqu’un')} a trouvé ${nameOf(kind, l.reading)}${c.place === null ? '' : ` ${after('à', placeOf(w, c.place))}`}`, `c’est ${r?.gloss ?? gap('fr', `gloss.${kind}.${l.reading}`)}`,
    ...(l.brought ? [`${l.brought.good ? 'après cela' : 'après cela est venue'} ${BLOW[l.brought.act] ?? 'la mauvaise année'}${l.brought.good ? ' a pris fin' : ''}`] : []),
    ...(l.mate ? [gap('fr', `bond.${l.mate.bond}`)] : []), ...(l.turn ? [`à la fin, ${turned(w, l.turn.how, l.turn.who)}`] : []),
  ];
}
/** A belief in full. */
export function tell(w: WorldState, c: Claim): string {
  const all = c.lore && !c.marvel ? found(w, c) : [clause(w, c), ...(c.lore ? [gap('fr', 'belief.marvel-found')] : [])];
  if (c.because) all.push(gap('fr', `because.${c.because.deed}`));
  if (c.moral) all.push(rule(w, c.moral));
  return all.map((s) => `${capital(s)}.`).join(' ');
}
/** The same as a clause: "on dit que ...". */
export const story = (w: WorldState, c: Claim): string => (c.lore && !c.marvel ? found(w, c)[0]! : clause(w, c));
/** What somebody did, without saying who: "a tué ...". Only if the story begins with them. */
export function deed(w: WorldState, c: Claim, id: number): string | undefined {
  const text = story(w, c), start = `${mark(id)} `;
  return text.startsWith(start) && !text.includes('⟦') ? text.slice(start.length) : undefined;
}

/** What people do or must not do, by the words the engine has for it. */
export function act(text: string | undefined): string | undefined {
  const x = asked(text), r = x && READINGS[x.kind]?.[x.reading];
  return text === undefined ? undefined : (x && (x.as === 'feast' ? r?.feast?.act : r?.[x.as])) || gap('fr', `act.${text}`);
}
/** What a custom asks for, as a sentence without its capital. */
export function rule(w: WorldState, m: Moral): string {
  switch (m.kind) {
    case 'honor': return `il faut honorer ${who(w, m.figure!)}`;
    case 'thing-feast': return `une fois par an, le village ${act(m.act)}`;
    default: return gap('fr', `rule.${m.kind}`);
  }
}
/** The name of a feast, by the name the engine has for it. */
export function feast(m: Moral): string {
  const x = asked(m.act);
  return (x && READINGS[x.kind]?.[x.reading]?.feast?.name) ?? gap('fr', `feast.${m.name ?? ''}`);
}
/** What a custom was called in a year, with its article. */
export function customName(w: WorldState, c: Custom, year: number): string {
  const m = c.was.find((x) => year <= x.until)?.moral ?? c.moral;
  if (c.kind === 'religion') return `la foi ${after('de', faith(w, c))}`;
  switch (m.kind) {
    case 'honor': return `la fête ${melt(w, 'de', who(w, m.figure!))}`;
    case 'thing-feast': return feast(m);
    default: return gap('fr', `custom.${m.kind}`);
  }
}
export function faith(w: WorldState, c: Custom): string {
  const { marvel, lore } = w.versions[c.founding]!.claim;
  return marvel && !lore ? MARVEL_FAITH[marvel] ?? gap('fr', `faith.${marvel}`) : gap('fr', 'faith');
}
