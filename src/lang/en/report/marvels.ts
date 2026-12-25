/** How each marvel is told. The engine decides which story grows into which. */
import type { Claim, WorldState } from '../../../engine/types.ts';
import { thingName } from './things.ts';
import { craftName, him, num, people, place } from './words.ts';

const SIGN: Record<string, string> = { comet: 'the star with a tail', eclipse: 'the dark noon', glow: 'the shining sea', 'red-moon': 'the red moon', 'old-bones': 'the old bones', 'red-sea': 'the red sea', fire: 'the great fire' };
export const signName = (s: string | null | undefined): string => SIGN[s ?? ''] ?? 'the sign';

/** The whole event as a marvel. `a` and `b` are the two people, already named. */
export function marvelText(w: WorldState, c: Claim, a: string, b: string): string {
  const n = c.count ?? 0, at = place(w, c.place), they = people(n);
  const others = n - 1 === 1 ? 'one other' : `${num(n - 1)} others`;
  switch (c.marvel) {
    case 'whale-mouth': return `${a} led ${they} out of the mouth of a whale and began the village`;
    case 'walked-water': return `${a} walked ashore over the water, with ${num(Math.max(1, n - 1))} people behind, and began the village`;
    case 'followed-bird': return `a white bird spoke to ${a} and led ${they} to the island`;
    case 'grey-woman': return `a grey woman rose from the sea at ${at} and led ${they} away by the hand`;
    case 'sea-debt': return `the sea came to collect a debt, and took ${they}`;
    case 'bell': return c.act === 'plague' ? `a bell rang where there was no bell, and ${they} died of ${c.thing}` : `a bell rang under the water before the storm, and ${they} followed it`;
    case 'seals': return n <= 1 ? `${a} put on a sealskin at ${at} and swam away` : `${a} and ${others} put on sealskins at ${at} and swam away`;
    case 'sea-wedding': return n <= 1 ? `${a} went down to marry the sea at ${at}` : `${a} went down to marry the sea at ${at}, and ${others} went as guests`;
    case 'pale-guest': return `a pale guest knocked at every door, and ${they} let ${c.thing} in`;
    case 'whispering-well': return `something in the spring whispered names, and those ${they} died of ${c.thing}`;
    case 'counted': return `a voice outside counted the houses one night, and ${they} died of ${c.thing} in the houses it had counted`;
    case 'moths': return `grey moths came out of the ground, and ${they} they settled on died of ${c.thing}`;
    case 'dream': return `the whole village had the same dream, and by morning ${c.thing} had taken ${they}`;
    case 'sea-stood': return `the sea stood up, looked over the roofs, and took ${they}`;
    case 'white-horses': return `white horses came out of the waves at ${at} and carried ${they} away`;
    case 'grain-walked': return `the grain got up one night and walked into the sea${n > 0 ? `, and ${they} starved` : ''}`;
    case 'stones-in-pots': return `bread turned to stone in every oven, and ${they} starved`;
    case 'closed-earth': return n > 0 ? `the earth shut its mouth, and ${they} starved` : 'the earth shut its mouth and gave nothing';
    case 'black-birds': return n > 0 ? `black birds ate the summer, and ${they} starved` : 'black birds ate the summer';
    case 'thin-man': return `a thin man sat down at every table, and ${they} starved`;
    case 'hill-turned': return `${at} turned over in its sleep and buried ${they}`;
    case 'bare-ground': return `${a} killed ${b} at ${at}, and nothing has grown there since`;
    case 'still-walks': return `${a} killed ${b} at ${at}, and ${b} still walks there at night`;
    case 'blood-water': return `${a} killed ${b} at ${at}, and the water ran red for a year`;
    case 'luck': return `${a} stole the luck of the village from the house of ${b}`;
    case 'spoke-fire': return `${a} spoke one word, and the house of ${b} burned`;
    case 'from-the-dead': return `${a} went down among the dead and brought ${b} back`;
    case 'endless-pot': return `${a} fed ${b}'s household from a pot that never emptied`;
    case 'sea-gift': return `the sea taught ${a} ${craftName(c.thing ?? '')} in a dream`;
    case 'shadow-price': return `${a} sold a shadow to learn ${craftName(c.thing ?? '')}, and never cast one again`;
    case 'stone-grew': return `${at} grew out of the ground on the night ${a} died`;
    case 'stone-turns': return `${at} is ${a}, who turns to face the sea once a year`;
    case 'giants': return `${a} and ${b} were giants in those days, and their fight at ${at} killed ${they}`;
    case 'spell': return `a stranger's song put a spell on ${a}, who forgot ${c.to ? b : 'home and marriage'}`;
    case 'crow': return `${a} banished ${b}, who flew away as a crow`;
    case 'would-not-die': return c.act === 'martyred' ? `${b} tried three times to put ${a} to death, and ${a} forgave ${him(w, c.to?.person)} each time` : `${a} had ${b} put to death three times before it held`;
    case 'sleeper': return `${a} sleeps under the sea, and will come back when the village needs it`;
    case 'sealskin': return `${a} came out of the sea carrying a sealskin, and hid it`;
    case 'song': return `${a} sang for three days until the ${c.thing} families put down their knives`;
    case 'turned-stone': return `${a} was blamed for a disaster, and turned to stone before anyone could touch ${him(w, c.who?.person)}`;
    case 'watching-eye': return `an eye opened in the sky and looked down at the village`;
    case 'sea-heart': return `the heart of the sea came up to ${at} to look at the village`;
    case 'first-man': return `the first man who ever lived was found asleep under ${at}`;
    case 'fire-bird': return `a bird made of fire nested in ${at}`;
    case 'giant': return `a giant lay down at ${at} and died, and the village ate for a month`;
    case 'dead-crew': return `a ship rowed by the dead came to ${at}, and one of the oars was empty`;
    case 'helped-by-sea': return `${a} made a bargain with the sea, and it carried ${him(w, c.who?.person)} past ${FEAT_AT[(c.thing ?? '').replace('-died', '')] ?? 'every danger'}`;
    case 'never-tired': return `${a} did not sleep, eat or grow tired for a whole year, to prove that it could be done`;
    case 'grew-in-rows': return `${they} grew out of the ground in rows, and ${a} was the tallest`;
    case 'sack-of-wind': return `somebody untied the sack the wind was kept in, and it killed ${they}`;
    case 'lamp-below': return n <= 1 ? `${a} followed a lamp down into the water at ${at}` : `${a} and ${others} followed a lamp down into the water at ${at}`;
    case 'empty-coat': return `a coat with nobody in it went from door to door, and ${they} died of ${c.thing}`;
    case 'mice': return `the mice carried off the harvest in one night, and ${they} starved`;
    case 'footprints': return `${a} killed ${b} at ${at}, and the footprints have never washed out`;
    case 'fire-below': return `${a} burned the house of ${b}, and the fire went into the ground and burns there still`;
    case 'whale-back': return `${a} brought ${b} home on the back of a whale`;
    case 'talking-fish': return `${a} let a fish go, and it paid with the secret of ${craftName(c.thing ?? '')}`;
    case 'two-shadows': return `${a} broke faith with ${b}, and had two shadows ever after`;
    case 'field-walked': return `${a} took a field from ${b}, and in the night it walked home`;
    case 'fell-from-moon': return `${it(w, c)} fell off the moon at ${at}, and ${a} was standing under it`;
    case 'walks': return `${a} brought ${it(w, c)} home, and it gets up at night and goes to look at the sea`;
    case 'grows': return `${it(w, c)} has been growing a hair's width a year since ${a} found it`;
    case 'three-times': return `${a} threw ${it(w, c)} into the sea three times, and each time it was home first`;
    case 'chose': return `${it(w, c)} waited at ${at} until ${a} came, and would not be picked up by anyone else`;
    case 'warm': return `${it(w, c)} that ${a} found is warm on the night before somebody dies`;
    case 'keeps-young': return `${a} slept beside ${it(w, c)} and did not grow a day older for thirty years`;
    case 'older-than-island': return `${it(w, c)} was at ${at} before the island was, and the island grew around it`;
    case 'weeps': return `${it(w, c)} that ${a} found sheds one tear a year, and it is salt`;
    case 'knows-names': return `${it(w, c)} that ${a} found knows the name of every child before it is born`;
    case 'hums': return `${it(w, c)} that ${a} found is heard at night from houses where it has never been`;
    case 'twin': return `there are two of ${it(w, c)}, and ${a} only ever admitted to finding one`;
    case 'heavier': return `${it(w, c)} that ${a} found is heavier when somebody in the room is lying`;
    case 'dreamed-first': return `${a} dreamed of ${it(w, c)} for nine nights, and on the tenth went to ${at} and picked it up`;
    case 'no-shadow': return `${it(w, c)} that ${a} found has never cast a shadow`;
    default: return 'something happened that nobody could explain';
  }
}
const it = (w: WorldState, c: Claim): string => thingName(w, c.lore!.thing, c.lore!.reading);
const FEAT_AT: Record<string, string> = { swim: 'every reef', row: 'the edge of the world', climb: 'the highest cliff', winter: 'the longest night', stone: 'the weight of a hill' };

/** Religions take their name from the marvel at their heart. */
export const MARVEL_FAITH: Record<string, string> = {
  'whale-mouth': 'the Whale', 'walked-water': 'the Walked Water', 'followed-bird': 'the White Bird', 'grey-woman': 'the Grey Woman', 'sea-debt': 'the Sea\'s Debt', bell: 'the Drowned Bell',
  seals: 'the Seal People', 'sea-wedding': 'the Sea Wedding', 'pale-guest': 'the Pale Guest', 'whispering-well': 'the Whispering Well', 'closed-earth': 'the Closed Earth', 'black-birds': 'the Black Birds',
  'thin-man': 'the Thin Man', 'hill-turned': 'the Sleeping Hill', 'bare-ground': 'the Bare Ground', 'still-walks': 'the Walker', 'blood-water': 'the Red Water', luck: 'the Stolen Luck', counted: 'the Counting Voice', moths: 'the Grey Moths', dream: 'the One Dream', 'sea-stood': 'the Standing Sea', 'white-horses': 'the White Horses', 'grain-walked': 'the Walking Grain', 'stones-in-pots': 'the Stone Bread', 'spoke-fire': 'the Burning Word',
  'from-the-dead': 'the Returned', 'endless-pot': 'the Endless Pot', 'sea-gift': 'the Sea\'s Gift', 'shadow-price': 'the Sold Shadow', 'stone-grew': 'the Grown Stone', 'stone-turns': 'the Turning Stone', giants: 'the Giants',
  spell: 'the Song', crow: 'the Crow', 'would-not-die': 'the Three Deaths', sleeper: 'the Sleeper', sealskin: 'the Sealskin', song: 'the Three Days\' Song', 'turned-stone': 'the Stone Neighbor', 'watching-eye': 'the Open Eye',
  'sea-heart': 'the Heart of the Sea', 'first-man': 'the First Man', 'fire-bird': 'the Fire Bird', giant: 'the Giant', 'dead-crew': 'the Empty Oar', 'helped-by-sea': 'the Bargain', 'never-tired': 'the Sleepless',
  'grew-in-rows': 'the First Row', 'sack-of-wind': 'the Untied Sack', 'lamp-below': 'the Lamp Below', 'empty-coat': 'the Empty Coat', mice: 'the Grey Procession', footprints: 'the Footprints',
  'fire-below': 'the Fire Below', 'whale-back': 'the Kind Whale', 'talking-fish': 'the Talking Fish', 'two-shadows': 'the Second Shadow', 'field-walked': 'the Walking Field',
  // Faiths about an object take its own name. These are only a fallback.
  'fell-from-moon': 'the Fallen Thing', walks: 'the Night Walker', grows: 'the Growing Thing', 'three-times': 'the Three Returns', chose: 'the Choice', warm: 'the Warm Night', 'keeps-young': 'the Thirty Years', 'older-than-island': 'the First Thing',
  weeps: 'the Salt Tear', 'knows-names': 'the Known Names', hums: 'the Humming', twin: 'the Other One', heavier: 'the Weighing', 'dreamed-first': 'the Tenth Night', 'no-shadow': 'the Missing Shadow',
};
