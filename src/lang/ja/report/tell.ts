/** The villagers' voice in Japanese: stories as they are told, and the customs that grew from them. People are marks. */
import type { Claim, Custom, Figure, Moral, WorldState } from '../../../engine/types.ts';
import { asked } from '../../acts.ts';
import { mark } from '../../facts.ts';
import { gap } from '../../missing.ts';
import { names } from '../names.ts';
import { READINGS } from '../objects.ts';
import { people } from '../words.ts';

export const placeOf = (w: WorldState, id: number): string => names.place(w.places[id]!.name);
export const house = (name: string): string => `${names.family(name)}家`;
export const who = (w: WorldState, f: Figure | null, unknown = '誰か'): string => (f?.person !== undefined ? mark(f.person) : f?.family !== undefined ? house(w.families[f.family]!.name) : unknown);
export const goods = (what: string): string => (what === 'food' ? '食べ物' : what === 'land' ? '土地' : names.item(what));

/** What an uncanny story says happened, as a clause. */
const MARVELS: Record<string, (w: WorldState, c: Claim) => string> = {
  'whale-mouth': (w, c) => `${who(w, c.who)}が${people(c.count ?? 0)}を率いて鯨の口から出て、村を開いた`,
};
/** What a faith that came of it is a faith in. */
export const MARVEL_FAITH: Record<string, string> = { 'whale-mouth': '鯨' };
const FEATS: Record<string, readonly [did: string, died: string]> = {
  swim: ['島のまわりを泳いで一周した', '島のまわりを泳いでいて死んだ'], row: ['陸の見えないところまで一人で漕ぎ出し、帰ってきた', '陸の見えないところまで一人で漕ぎ出し、帰らなかった'],
};
/** What became of the bad year, by the act of the story about it. */
export const BLOW: Partial<Record<Claim['act'], string>> = { starved: '飢え', storm: '嵐', drowned: '水難', plague: '病', 'failed-harvest': '凶作', buried: '崖崩れ' };

function clause(w: WorldState, c: Claim): string {
  const a = who(w, c.who), b = who(w, c.to), at = c.place === null ? '' : `${placeOf(w, c.place)}で`, n = c.count ?? 0;
  if (c.marvel) return MARVELS[c.marvel]?.(w, c) ?? gap('ja', `marvel.${c.marvel}`);
  switch (c.act) {
    case 'killed': return `${a}が${at}${b}を殺した`;
    case 'arrived': return c.to ? `行方知れずだった${b}の子、${a}が海を渡って帰ってきた` : `${a}が${c.place === null ? '' : `${placeOf(w, c.place)}で`}海から上がってきた`;
    case 'plague': return `${c.to ? `${b}の持ち込んだ` : ''}${c.thing ? names.sickness(c.thing) : '病'}で${people(n)}が死んだ`;
    case 'storm': return `${c.place === null ? '' : `${placeOf(w, c.place)}に`}嵐が来て${people(n)}が死んだ`;
    case 'starved': return `飢えで${people(n)}が死んだ`;
    case 'feat': { const [what, died] = [(c.thing ?? '').replace('-died', ''), (c.thing ?? '').endsWith('-died')], x = FEATS[what]; return x ? `${a}が${c.to ? `${b}を思って` : ''}${x[died ? 1 : 0]}` : gap('ja', `feat.${what}`); }
    default: return gap('ja', `belief.${c.act}`);
  }
}
/** How the story of an object ends. */
function turned(w: WorldState, how: string, f: Figure | null): string {
  switch (how) {
    case 'given': return `${who(w, f)}がそれを村じゅうのものにした`;
    default: return gap('ja', `turn.${how}`);
  }
}
function found(w: WorldState, c: Claim): string[] {
  const l = c.lore!, kind = w.things[l.thing]!.kind;
  return [
    `${who(w, c.who)}が${c.place === null ? '' : `${placeOf(w, c.place)}で`}${names.reading(kind, l.reading)}を見つけた`, `それは${READINGS[kind]?.[l.reading]?.gloss ?? gap('ja', `gloss.${kind}.${l.reading}`)}だ`,
    ...(l.brought ? [`そのあと${BLOW[l.brought.act] ?? '悪い年'}${l.brought.good ? 'は終わった' : 'が来た'}`] : []),
    ...(l.mate ? [gap('ja', `bond.${l.mate.bond}`)] : []), ...(l.turn ? [`最後に${turned(w, l.turn.how, l.turn.who)}`] : []),
  ];
}
/** A belief in full. */
export function tell(w: WorldState, c: Claim): string {
  const all = c.lore && !c.marvel ? found(w, c) : [clause(w, c), ...(c.lore ? [gap('ja', 'belief.marvel-found')] : [])];
  if (c.because) all.push(gap('ja', `because.${c.because.deed}`));
  if (c.moral) all.push(rule(w, c.moral));
  return all.map((s) => `${s}。`).join('');
}
/** The same as a clause: "...という話". */
export const story = (w: WorldState, c: Claim): string => (c.lore && !c.marvel ? found(w, c)[0]! : clause(w, c));
/** What somebody did, without saying who. Only if the story begins with them. */
export function deed(w: WorldState, c: Claim, id: number): string | undefined {
  const text = story(w, c), start = `${mark(id)}が`;
  return text.startsWith(start) && !text.includes('⟦') ? text.slice(start.length) : undefined;
}

/** What people do or must not do, by the words the engine has for it. */
export function act(text: string | undefined): string | undefined {
  const x = asked(text), r = x && READINGS[x.kind]?.[x.reading];
  return text === undefined ? undefined : (x && (x.as === 'feast' ? r?.feast?.act : r?.[x.as])) || gap('ja', `act.${text}`);
}
/** What a custom asks for, as a sentence without its full stop. */
export function rule(w: WorldState, m: Moral): string {
  switch (m.kind) {
    case 'honor': return `${who(w, m.figure!)}を敬わなければならない`;
    case 'thing-feast': return `年に一度、村は${act(m.act)}`;
    default: return gap('ja', `rule.${m.kind}`);
  }
}
/** The name of a feast, by the name the engine has for it. */
export function feast(m: Moral): string {
  const x = asked(m.act);
  return (x && READINGS[x.kind]?.[x.reading]?.feast?.name) ?? gap('ja', `feast.${m.name ?? ''}`);
}
/** What a custom was called in a year. */
export function customName(w: WorldState, c: Custom, year: number): string {
  const m = c.was.find((x) => year <= x.until)?.moral ?? c.moral;
  if (c.kind === 'religion') return `${faith(w, c)}の教え`;
  switch (m.kind) {
    case 'honor': return `${who(w, m.figure!)}の祭り`;
    case 'thing-feast': return feast(m);
    default: return gap('ja', `custom.${m.kind}`);
  }
}
export function faith(w: WorldState, c: Custom): string {
  const { marvel, lore } = w.versions[c.founding]!.claim;
  return marvel && !lore ? MARVEL_FAITH[marvel] ?? gap('ja', `faith.${marvel}`) : gap('ja', 'faith');
}
