/** Uncanny forms a story can grow into. The wording lives in the report; here is only which story can become what. */
import { objectKind, type ObjectKind } from '../objects.ts';
import type { Act, Claim, WorldState } from '../types.ts';

type Test = (w: WorldState, c: Claim) => boolean;
const byWater: Test = (w, c) => c.place !== null && ['cove', 'reef', 'spring', 'marsh'].includes(w.places[c.place]!.kind);
const placed: Test = (_, c) => c.place !== null;
const named: Test = (_, c) => c.who?.person !== undefined;
const both: Test = (_, c) => c.who !== null && c.to !== null;

const is = (test: (o: ObjectKind) => boolean): Test => (w, c) => c.lore !== undefined && test(objectKind(w.things[c.lore.thing]!.kind)!);

const MARVELS: Partial<Record<Act, [string, Test?][]>> = {
  founded: [['whale-mouth'], ['walked-water'], ['followed-bird'], ['grew-in-rows', named]],
  storm: [['grey-woman', placed], ['sea-debt'], ['bell'], ['sea-stood'], ['white-horses', placed], ['sack-of-wind']],
  drowned: [['seals', named], ['sea-wedding', named], ['lamp-below', (w, c) => named(w, c) && placed(w, c)]],
  plague: [['pale-guest'], ['whispering-well'], ['bell'], ['counted'], ['moths'], ['dream'], ['empty-coat']],
  starved: [['closed-earth'], ['black-birds'], ['thin-man'], ['grain-walked'], ['stones-in-pots'], ['mice']],
  'failed-harvest': [['closed-earth'], ['black-birds'], ['grain-walked']],
  buried: [['hill-turned', placed]],
  killed: [['bare-ground', placed], ['still-walks', (w, c) => placed(w, c) && both(w, c)], ['blood-water', byWater], ['footprints', (w, c) => placed(w, c) && both(w, c)]],
  stole: [['luck', both]],
  burned: [['spoke-fire', both], ['fire-below', both]],
  saved: [['from-the-dead', both], ['whale-back', both]],
  fed: [['endless-pot', both]],
  taught: [['sea-gift', named], ['shadow-price', named], ['talking-fish', named]],
  'raised-stone': [['stone-grew', named], ['stone-turns', named]],
  warred: [['giants']],
  betrayed: [['spell', named], ['two-shadows', both]],
  seized: [['field-walked', both]],
  banished: [['crow', both]],
  'put-to-death': [['would-not-die', both]],
  martyred: [['would-not-die', both]],
  left: [['sleeper', named]],
  arrived: [['sealskin', named]],
  'made-peace': [['song', named]],
  blamed: [['turned-stone', named]],
  sign: [['watching-eye', (_, c) => ['comet', 'eclipse', 'red-moon'].includes(c.thing ?? '')], ['sea-heart', (_, c) => ['glow', 'red-sea'].includes(c.thing ?? '')], ['first-man', (_, c) => c.thing === 'old-bones'], ['fire-bird', (_, c) => c.thing === 'fire']],
  ashore: [['giant', (_, c) => c.thing === 'whale'], ['dead-crew', (_, c) => c.thing === 'ship']],
  feat: [['helped-by-sea', (w, c) => named(w, c) && /^(swim|row)/.test(c.thing ?? '')], ['never-tired', named]],
  found: [
    ['fell-from-moon', is((o) => !!o.shines)], ['walks', named], ['grows'], ['three-times', is((o) => !!o.floats)], ['chose', named], ['warm', is((o) => !!o.shines || !!o.heavy)],
    ['keeps-young', named], ['older-than-island'], ['weeps', is((o) => !o.burns)], ['knows-names'], ['hums', is((o) => !!o.loud)], ['twin'], ['heavier', is((o) => !!o.heavy)], ['dreamed-first', named], ['no-shadow'],
  ],
};
export const marvelsFor = (w: WorldState, c: Claim): string[] => (MARVELS[c.act] ?? []).filter(([, ok]) => !ok || ok(w, c)).map(([id]) => id);
