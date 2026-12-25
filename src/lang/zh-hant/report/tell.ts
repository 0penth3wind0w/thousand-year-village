/** The villagers' voice in Traditional Chinese: stories as they are told, and the customs that grew from them. People are marks. */
import type { Claim, Custom, Figure, Moral, WorldState } from '../../../engine/types.ts';
import { asked } from '../../acts.ts';
import { mark } from '../../facts.ts';
import { gap } from '../../missing.ts';
import { names } from '../names.ts';
import { READINGS } from '../objects.ts';
import { people } from '../words.ts';

export const placeOf = (w: WorldState, id: number): string => names.place(w.places[id]!.name);
export const house = (name: string): string => `${names.family(name)}家`;
export const who = (w: WorldState, f: Figure | null, unknown = '有人'): string => (f?.person !== undefined ? mark(f.person) : f?.family !== undefined ? house(w.families[f.family]!.name) : unknown);
export const goods = (what: string): string => (what === 'food' ? '糧食' : what === 'land' ? '土地' : names.item(what));

/** What an uncanny story says happened, as a clause. */
const MARVELS: Record<string, (w: WorldState, c: Claim) => string> = {
  'whale-mouth': (w, c) => `${who(w, c.who)}帶著${people(c.count ?? 0)}從鯨魚嘴裡走出來，建了這個村子`,
};
/** What a faith that came of it is a faith in. */
export const MARVEL_FAITH: Record<string, string> = { 'whale-mouth': '鯨魚' };
const FEATS: Record<string, readonly [did: string, died: string]> = {
  swim: ['繞著整座島游了一圈', '想繞著整座島游一圈，沒有游完'], row: ['一個人把船划到看不見陸地的地方，又划了回來', '一個人把船划到看不見陸地的地方，沒有回來'],
};
/** What became of the bad year, by the act of the story about it. */
export const BLOW: Partial<Record<Claim['act'], string>> = { starved: '飢荒', storm: '風暴', drowned: '船難', plague: '疫病', 'failed-harvest': '歉收', buried: '山崩' };

function clause(w: WorldState, c: Claim): string {
  const a = who(w, c.who), b = who(w, c.to), at = c.place === null ? '' : `在${placeOf(w, c.place)}`, n = c.count ?? 0;
  if (c.marvel) return MARVELS[c.marvel]?.(w, c) ?? gap('zh-hant', `marvel.${c.marvel}`);
  switch (c.act) {
    case 'killed': return `${a}${at}殺了${b}`;
    case 'arrived': return c.to ? `${a}渡海回來了，就是失蹤的${b}的孩子` : `${a}${at}從海裡走上岸`;
    case 'plague': return `${c.to ? `${b}帶來的` : ''}${c.thing ? names.sickness(c.thing) : '疫病'}奪走了${people(n)}`;
    case 'storm': return `${c.place === null ? '' : `${placeOf(w, c.place)}的`}一場風暴奪走了${people(n)}`;
    case 'starved': return `一場飢荒奪走了${people(n)}`;
    case 'feat': { const [what, died] = [(c.thing ?? '').replace('-died', ''), (c.thing ?? '').endsWith('-died')], x = FEATS[what]; return x ? `${a}${c.to ? `為了${b}，` : ''}${x[died ? 1 : 0]}` : gap('zh-hant', `feat.${what}`); }
    default: return gap('zh-hant', `belief.${c.act}`);
  }
}
/** How the story of an object ends. */
function turned(w: WorldState, how: string, f: Figure | null): string {
  switch (how) {
    case 'given': return `${who(w, f)}把它送給了全村`;
    default: return gap('zh-hant', `turn.${how}`);
  }
}
function found(w: WorldState, c: Claim): string[] {
  const l = c.lore!, kind = w.things[l.thing]!.kind;
  return [
    `${who(w, c.who)}${c.place === null ? '' : `在${placeOf(w, c.place)}`}找到了${names.reading(kind, l.reading)}`, `那是${READINGS[kind]?.[l.reading]?.gloss ?? gap('zh-hant', `gloss.${kind}.${l.reading}`)}`,
    ...(l.brought ? [`之後${l.brought.good ? '' : '就來了'}${BLOW[l.brought.act] ?? '壞年頭'}${l.brought.good ? '就過去了' : ''}`] : []),
    ...(l.mate ? [gap('zh-hant', `bond.${l.mate.bond}`)] : []), ...(l.turn ? [`最後${turned(w, l.turn.how, l.turn.who)}`] : []),
  ];
}
/** A belief in full. */
export function tell(w: WorldState, c: Claim): string {
  const all = c.lore && !c.marvel ? found(w, c) : [clause(w, c), ...(c.lore ? [gap('zh-hant', 'belief.marvel-found')] : [])];
  if (c.because) all.push(gap('zh-hant', `because.${c.because.deed}`));
  if (c.moral) all.push(rule(w, c.moral));
  return all.map((s) => `${s}。`).join('');
}
/** The same as a clause. */
export const story = (w: WorldState, c: Claim): string => (c.lore && !c.marvel ? found(w, c)[0]! : clause(w, c));
/** What somebody did, without saying who. Only if the story begins with them. */
export function deed(w: WorldState, c: Claim, id: number): string | undefined {
  const text = story(w, c), start = mark(id);
  return text.startsWith(start) && !text.includes('⟦') ? text.slice(start.length) : undefined;
}

/** What people do or must not do, by the words the engine has for it. */
export function act(text: string | undefined): string | undefined {
  const x = asked(text), r = x && READINGS[x.kind]?.[x.reading];
  return text === undefined ? undefined : (x && (x.as === 'feast' ? r?.feast?.act : r?.[x.as])) || gap('zh-hant', `act.${text}`);
}
/** What a custom asks for, as a sentence without its full stop. */
export function rule(w: WorldState, m: Moral): string {
  switch (m.kind) {
    case 'honor': return `大家都要敬重${who(w, m.figure!)}`;
    case 'thing-feast': return `每年一次，全村${act(m.act)}`;
    default: return gap('zh-hant', `rule.${m.kind}`);
  }
}
/** The name of a feast, by the name the engine has for it. */
export function feast(m: Moral): string {
  const x = asked(m.act);
  return (x && READINGS[x.kind]?.[x.reading]?.feast?.name) ?? gap('zh-hant', `feast.${m.name ?? ''}`);
}
/** What a custom was called in a year. */
export function customName(w: WorldState, c: Custom, year: number): string {
  const m = c.was.find((x) => year <= x.until)?.moral ?? c.moral;
  if (c.kind === 'religion') return `${faith(w, c)}信仰`;
  switch (m.kind) {
    case 'honor': return `${who(w, m.figure!)}節`;
    case 'thing-feast': return feast(m);
    default: return gap('zh-hant', `custom.${m.kind}`);
  }
}
export function faith(w: WorldState, c: Custom): string {
  const { marvel, lore } = w.versions[c.founding]!.claim;
  return marvel && !lore ? MARVEL_FAITH[marvel] ?? gap('zh-hant', `faith.${marvel}`) : gap('zh-hant', 'faith');
}
