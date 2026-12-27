/** Turning true events into plain sentences. Pure: never uses the generator. */
import { CRAFTS } from '../../../engine/crafts.ts';
import { names } from '../names.ts';
import { customName, describeCustomEvent, storyClause } from './tell.ts';
import { briefThing, describeThing, trueName } from './things.ts';
import { role, roles } from '../../../report/look.ts';
import type { Cause, Id, Person, Trait, TrueEvent, WorldState } from '../../../engine/types.ts';

export const SEASONS = ['spring', 'summer', 'autumn', 'winter'] as const;
const ORDINALS = ['', '', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth'];

export const p = (w: WorldState, id: Id): Person => w.people[id]!;
export const first = (w: WorldState, id: Id): string => names.given(p(w, id).name);
/** Full name. Before `at`, the founder of a branch still carries the old family name. */
export function full(w: WorldState, id: Id, at?: TrueEvent): string {
  const x = p(w, id);
  let f = w.families[x.family]!;
  if (at && f.founder === id && f.parent !== null && at.type !== 'house-split' && (at.year < f.founded || at.type.startsWith('inheritance'))) f = w.families[f.parent]!;
  return `${names.given(x.name)} ${f.name}${x.ord > 1 ? ` the ${ORDINALS[x.ord] ?? `${x.ord}${x.ord % 100 > 10 && x.ord % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][x.ord % 10] ?? 'th'}`}` : ''}`;
}
export const family = (w: WorldState, id: Id): string => `the ${w.families[id]!.name} family`;
export const place = (w: WorldState, id: Id | null): string => (id === null ? 'the village' : w.places[id]!.name);
export const list = (xs: string[]): string =>
  xs.length <= 1 ? (xs[0] ?? '') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
export const capital = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const SMALL = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
export const num = (n: number): string => SMALL[n] ?? String(n);
export const people = (n: number): string => (n === 1 ? 'one person' : `${num(n)} people`);
export const span = (n: number): string => (n < 1 ? 'less than a year' : n === 1 ? 'one year' : `${num(n)} years`);
export const craftName = (id: string): string => CRAFTS.find((c) => c.id === id)?.name ?? id;
/** Names of strange objects are written with a capital, and there is only one of each. */
export const article = (s: string): string => (/^[A-Z]/.test(s) ? `the ${s}` : /^[aeiou]/i.test(s) ? `an ${s}` : `a ${s}`);

/** Same event, same wording, but different events vary. */
const vary = (e: TrueEvent, ...options: string[]): string => options[((e.id * 7919 + e.year * 31) >>> 3) % options.length]!;
/** "him" or "her", for one person who has just been named. */
export const him = (w: WorldState, id: Id | null | undefined): string => (id === null || id === undefined ? 'them' : w.people[id]!.sex === 'f' ? 'her' : 'him');
export const his = (w: WorldState, id: Id | null | undefined): string => (id === null || id === undefined ? 'their' : w.people[id]!.sex === 'f' ? 'her' : 'his');

const ORIGIN_TEXT: Record<string, string> = {
  wreck: 'after their ship broke on the rocks', war: 'fleeing a war on the mainland', banished: 'banished from their old home',
  hunger: 'leaving a starving country behind', drifted: 'after drifting for eleven days without a sail', debt: 'running from debts they could not pay',
};
const FAILED: Record<string, string> = {
  frost: 'Late frost killed', drought: 'Drought burned', rain: 'Endless rain rotted', blight: 'A blight spoiled',
};
const TRAIT_TEXT: Record<Trait, string> = {
  bold: 'bold', fearful: 'fearful', greedy: 'greedy', generous: 'generous', proud: 'proud', humble: 'humble', wrathful: 'quick to anger',
  patient: 'patient', honest: 'honest', sly: 'sly', curious: 'curious', pious: 'pious', stern: 'stern', boastful: 'boastful',
  forgetful: 'forgetful', loyal: 'loyal', restless: 'restless',
};
export const traitText = (t: Trait): string => TRAIT_TEXT[t];
const crimeText = (c: unknown): string => ({ murder: 'murder', theft: 'theft', arson: 'burning a house', 'deadly-arson': 'a deadly fire', beating: 'a beating' })[String(c)] ?? 'the crime';

function lostFor(w: WorldState, e: TrueEvent): string {
  const c = e.causes.find((x) => x.kind === 'event' && w.events[x.event]!.type === 'lost-craft');
  const years = c && c.kind === 'event' ? e.year - w.events[c.event]!.year : 0;
  return years < 1 ? ', the same year it was lost' : years === 1 ? ', a year after it was lost' : `, ${num(years)} years after it was lost`;
}

/** One full sentence about a true event. */
export function describe(w: WorldState, e: TrueEvent): string {
  const n = (r: string): string => { const id = role(e, r); return id === null ? 'someone' : full(w, id, e); };
  const d = e.data;
  const dead = Number(d['deaths'] ?? 0);
  const at = place(w, e.place);
  switch (e.type) {
    case 'founding': return `${capital(num(Number(d['count'])))} people led by ${n('leader')} landed at ${at}, ${ORIGIN_TEXT[String(d['origin'])]}, and founded ${w.village}.`;
    case 'harvest-failure': return `${FAILED[String(d['how'])]} the crops${Number(d['share']) < 45 ? '. Most fields gave nothing' : ' and the harvest was poor'}.`;
    case 'bounty': return vary(e, 'The harvest was the best in years.', 'The storehouses overflowed.');
    case 'famine': {
      const years = Number(d['years'] ?? 1);
      if (dead === 0) return years > 1 ? `The village went hungry for ${num(years)} years, but nobody died.` : 'The village went hungry, but nobody died.';
      return `Famine killed ${people(dead)}${years > 1 ? ` over ${num(years)} years` : ''}.`;
    }
    case 'famine-end': return 'The famine ended.';
    case 'storm': return dead > 0 ? `A great storm struck ${at} and killed ${people(dead)}${dead <= 2 ? ` (${list(roles(e, 'dead').map((x) => full(w, x)))})` : ''}.` : `A storm tore through ${at} and spoiled the food stores.`;
    case 'boat-lost': {
      const lost = roles(e, 'dead');
      return lost.length === 0 ? `A boat sank off ${at}, but all ${num(Number(d['crew']))} aboard reached the shore.`
        : `A boat sank off ${at}. ${list(lost.map((x) => full(w, x)))} drowned${roles(e, 'survivor').length > 0 ? `; ${list(roles(e, 'survivor').map((x) => full(w, x)))} lived` : ''}.`;
    }
    case 'fish-gone': return `The nets came up empty at ${at}. It had been fished too hard.`;
    case 'woods-bare': return `${at} was stripped almost bare.`;
    case 'cold-turn': return 'The summers turned cold and stayed cold.';
    case 'warm-turn': return 'A run of long, warm years began.';
    case 'plague': return `${capital(String(d['name']))}${d['again'] ? ' returned' : ' broke out'}${e.who.length > 0 ? `, brought by ${n('carrier')}` : ''}${dead > 0 ? `, and killed ${people(dead)}` : ', but nobody died'}.`;
    case 'stores-spoiled': return d['what'] === 'rats' ? 'Rats got into the storehouses and ruined much of the food.' : 'Mould got into the storehouses and ruined much of the food.';
    case 'sign': return ({
      comet: `A star with a tail stood in the sky for ${d['nights']} nights.`, eclipse: 'The sun went dark at noon, and the birds fell silent.', glow: `The sea at ${at} glowed blue for ${d['nights']} nights.`,
      'red-moon': 'The moon rose dark red.', 'old-bones': `${n('finder')} dug up human bones at ${at}, far older than the village.`,
    })[String(d['what'])]!;
    case 'red-tide': return `The sea at ${at} turned red, and the shellfish there were poison.`;
    case 'stranding': return d['what'] === 'whale' ? `A whale stranded at ${at}, and the village ate well.` : `A ship drifted ashore at ${at} with nobody aboard.`;
    case 'wildfire': return `Fire burned most of ${at}.`;
    case 'landslide': return `Part of ${at} came down and buried good soil at ${d['field']}${dead > 0 ? `. It killed ${people(dead)}` : ''}.`;
    case 'feat': return `${n('hero')} ${({
      swim: d['died'] ? 'tried to swim around the island and drowned' : 'swam right around the island', row: d['died'] ? `rowed out alone from ${at} to find what lay beyond, and was never seen again` : `rowed out alone from ${at} and came back nine days later`,
      climb: d['died'] ? `fell to ${his(w, role(e, 'hero'))} death climbing ${at}` : `climbed ${at}, which nobody had done`, winter: d['died'] ? `tried to live alone at ${at} all winter and froze` : `lived alone at ${at} for a whole winter`,
      stone: d['died'] ? `was crushed carrying a boulder up ${at}` : `carried a boulder to the top of ${at}`,
    })[String(d['what'])]}${role(e, 'loved') !== null ? `, to impress ${n('loved')}` : ''}.`;
    case 'blackmail': return `${n('blackmailer')} knew that ${n('squeezed')} ${overText(w, e)}, and took ${d['what'] === 'land' || d['what'] === 'food' ? d['what'] : `the ${d['what']}`} to stay silent.`;
    case 'moved-stones': return `${n('thief')} moved the boundary stones at ${at} by night and took a strip of ${n('victim')}'s land${d['noticed'] ? '' : '. Nobody noticed'}.`;
    case 'plot': return `${n('schemer')} spread a lie that the elder, ${n('elder')}, ${({ hoard: 'was hiding food', bribe: 'took gifts for favors', kin: `only ever judged for ${his(w, role(e, 'elder'))} own kin`, mad: 'was losing their mind', well: 'had fouled the spring' })[String(d['lie'])]}.`;
    case 'turned-away': return `${capital(people(Number(d['count'])))} came in from the sea in a broken boat. The village would not let them land. ${n('gatekeeper')} spoke loudest.`;
    case 'birth': if (d['unwed']) return `${n('child')} was born to ${n('mother')} and ${n('father')}, who was married to someone else. Nobody hid it.`;
      return d['hidden'] ? `${n('mother')} bore ${n('child')} and never said that ${n('father')} was not the father.` : `${n('child')} was born.`;
    case 'death': return `${n('dead')} died, aged ${d['age']}.`;
    case 'marriage': return `${list(roles(e, 'spouse').map((x) => full(w, x)))} married.`;
    case 'elopement': {
      const ban = e.causes.some((c) => c.kind === 'custom');
      return `${list(roles(e, 'spouse').map((x) => full(w, x)))} married ${ban ? 'against the taboo' : 'although their families were at feud'}.`;
    }
    case 'adoption': return `${n('guardian')} took in ${list(roles(e, 'orphan').map((x) => first(w, x)))}.`;
    case 'jilted': return `${n('jilted')} had loved ${n('loved')} and never forgave ${n('rival')}.`;
    case 'inheritance': return `${n('heir')} inherited from ${n('dead')}.`;
    case 'inheritance-quarrel': return `${n('claimant')} and ${n('heir')} fought over what ${n('dead')} left behind${d['item'] ? `, above all ${article(String(d['item']))}` : ''}.`;
    case 'house-split': return d['calm'] ? `${n('founder')} left the crowded ${d['from']} family and founded the ${d['name']} family.` : `${n('founder')} walked out of the ${d['from']} family and founded the ${d['name']} family.`;
    case 'family-end': return `With ${n('last')}, the ${d['name']} family died out after ${span(Number(d['years']))}.`;
    case 'gift': return `${n('giver')} fed ${n('receiver')}'s household and asked for nothing back.`;
    case 'loan': return `${n('borrower')} borrowed food from ${n('lender')}.`;
    case 'seizure': return `${n('lender')} took ${d['what'] === 'land' ? 'land' : `the ${d['what']}`} from ${n('debtor')} over a debt ${span(Number(d['years']))} old.`;
    case 'theft': return `${n('thief')} stole ${d['what'] === 'food' ? 'food' : `the ${d['what']}`} from ${n('victim')}${d['caught'] ? ' and was caught' : ' and was never suspected'}.`;
    case 'false-accusation': return `${n('accuser')} accused ${n('accused')} of stealing ${d['what'] === 'food' ? 'food' : `the ${d['what']}`}. The thief was really ${n('thief')}.`;
    case 'affair': return `${list(roles(e, 'lover').map((x) => full(w, x)))} became lovers in secret.`;
    case 'secret-out': return secretText(w, e);
    case 'quarrel': return `${n('aggressor')} ${taunt(w, e, 'past')}.`;
    case 'beating': return `${n('aggressor')} beat ${n('target')} badly.`;
    case 'arson': return `${n('aggressor')} set fire to ${n('target')}'s house${d['dead'] !== undefined ? `, and ${full(w, Number(d['dead']))} died in it` : ''}.`;
    case 'murder': return `${n('killer')} killed ${n('victim')} at ${at}${d['hidden'] ? '. Nobody knew who had done it' : ''}.`;
    case 'feud': return `The ${d['a']} and ${d['b']} families were now openly at feud.`;
    case 'feud-end': {
      const how = { gone: 'ended because one side was gone', marriage: `ended for the sake of the marriage of ${list(roles(e, 'spouse').map((x) => full(w, x)))}`, peacemaker: `was talked to an end by ${n('peacemaker')}`, weariness: 'faded because everyone was tired of it' }[String(d['how'])];
      return `The ${d['a']}-${d['b']} feud ${how}, after ${span(Number(d['years']))} and ${dead === 0 ? 'no deaths' : dead === 1 ? 'one death' : `${num(dead)} deaths`}.`;
    }
    case 'war': return `The ${d['a']} and ${d['b']} families fought openly at ${at}. ${dead === 0 ? 'Somehow nobody died' : `${capital(people(dead))} died`}.`;
    case 'reconciled': return `${n('peacemaker')} made peace with ${n('foe')}.`;
    case 'rescue': return `${n('hero')} pulled ${n('saved')} from the ${e.place !== null && ['cove', 'reef'].includes(w.places[e.place]!.kind) ? 'water' : 'wreckage'}${d['enemies'] ? ', though the two were enemies' : ''}.`;
    case 'fine': return `${n('elder')} made ${n('guilty')} pay for ${crimeText(d['crime'])}.`;
    case 'exile': return `${n('elder')} banished ${n('guilty')} for ${crimeText(d['crime'])}.`;
    case 'execution': return `${n('elder')} had ${n('guilty')} put to death for ${crimeText(d['crime'])}.`;
    case 'pardon': return `${n('elder')} let ${n('guilty')}, ${his(w, role(e, 'elder'))} own kin, go free after ${crimeText(d['crime'])}.`;
    case 'elder': return `${n('elder')} became elder.`;
    case 'elder-contest': return `${n('elder')} became elder over the loud objections of ${n('rival')}.`;
    case 'elder-fall': return `${n('rebel')} led the village in throwing out the elder, ${n('elder')}.`;
    case 'discovery': return `${n('finder')} ${d['again'] ? `worked out ${craftName(String(d['craft']))} again${lostFor(w, e)}` : CRAFTS.find((c) => c.id === d['craft'])?.first}.`;
    case 'lost-craft': return `${n('last-knower')} was the last who knew ${craftName(String(d['craft']))}. The craft was lost.`;
    case 'heirloom': return `${n('maker')} made ${article(String(d['item']))} of rare beauty.`;
    case 'monument': return d['why'] === 'dead' ? `${n('raiser')} raised a stone at ${place(w, w.places[e.place!]!.size)} for the dead.` : `${n('raiser')} raised a stone at ${place(w, w.places[e.place!]!.size)}, hoping never to be forgotten.`;
    case 'castaway': return `${list(e.who.map((x) => full(w, x.person)))} washed ashore at ${at} and stayed.`;
    case 'return': return `${n('returner')}, child of the ${d['exile'] === 2 ? 'driven-out' : d['exile'] ? 'banished' : 'long-departed'} ${n('parent')}, came back to ${w.village}.`;
    case 'departure': return `${n('leaver')} sailed away from ${at} and was never seen again.`;
    case 'input': return d['thing'] === undefined ? `Something was left on the island: ${d['object']}.` : `Somebody left ${trueName(w, Number(d['thing']))} at ${at}.`;
    case 'find': case 'thing-woke': case 'thing-quarrel': case 'thing-given': case 'thing-copied': case 'thing-end': return describeThing(w, e);
    default: return describeCustomEvent(w, e);
  }
}

const overText = (w: WorldState, e: TrueEvent): string => {
  const o = role(e, 'other') === null ? 'someone' : full(w, role(e, 'other')!);
  return { affair: `was the secret lover of ${o}`, murder: `had killed ${o}`, theft: `had stolen from ${o}`, child: `had hidden a child's true father` }[String(e.data['over'])] ?? 'had something to hide';
};

/** What an insult was about, as "mocked X for..." or "mocking X for...". */
function taunt(w: WorldState, e: TrueEvent, form: 'past' | 'ing'): string {
  const x = full(w, role(e, 'target')!), past = form === 'past';
  const mocked = past ? 'mocked' : 'mocking', called = past ? 'called' : 'calling', told = past ? 'told' : 'telling';
  switch (e.data['about']) {
    case 'old-shame': {
      const c = e.causes.find((y) => y.kind === 'belief');
      // The finale has only the stories that were in print.
      const old = c && c.kind === 'belief' ? w.versions[c.version]?.claim : null;
      const who = old ? (old.who?.person !== undefined ? full(w, old.who.person) : null) : null;
      if (old?.who?.person === role(e, 'target')) return `${mocked} ${x} over ${his(w, role(e, 'target'))} own old disgrace`;
      return who ? `${mocked} ${x} over the old story of ${who}` : `${mocked} ${x} over an old story`;
    }
    case 'begging': return `${called} ${x} a beggar`;
    case 'debt': return `${mocked} ${x} over an unpaid debt`;
    case 'father': return `${told} ${x} to go and look for ${his(w, role(e, 'target'))} real father`;
    case 'childless': return `${mocked} ${x} for having no children`;
    case 'stranger': return `${told} ${x} to swim back to where ${w.people[role(e, 'target')!]!.sex === 'f' ? 'she' : 'he'} came from`;
    case 'thief': return `${called} ${x} a thief`;
    case 'marriage': return `${mocked} ${x} over a marriage`;
    case 'inheritance': return `${called} ${x} a grave robber over an inheritance`;
    case 'coward': return `${called} ${x} a coward`;
    case 'boasts': return `${past ? 'laughed' : 'laughing'} at ${x}'s boasting`;
    case 'wits': return `${called} ${x} a fool`;
    default: return `${called} ${x}'s fields a disgrace`;
  }
}

function secretText(w: WorldState, e: TrueEvent): string {
  const keeper = full(w, role(e, 'keeper')!);
  const other = role(e, 'other');
  const o = other === null ? 'someone' : full(w, other);
  const years = Number(e.data['years']);
  const ago = years <= 1 ? '' : ` ${span(years)} before`;
  const witness = role(e, 'gossip');
  const opener = { witness: `${witness === null ? 'A witness' : full(w, witness)} told everyone that ${keeper} had`, deathbed: `Dying, ${keeper} confessed`, confessed: `${keeper} confessed`, gossip: `It came out that ${keeper} had` }[String(e.data['how'])]!;
  const g = e.data['how'] === 'gossip' || e.data['how'] === 'witness';
  switch (e.data['secret']) {
    case 'theft': return `${opener}${g ? ' stolen' : ' to stealing'} from ${o}${ago}.`;
    case 'affair': return `${opener}${g ? ' been the lover of' : ' to having been the lover of'} ${o}.`;
    case 'child': { const f = role(e, 'father'); return g ? `It came out that ${o} was really the child of ${f === null ? 'another man' : full(w, f)}.` : `${opener} that ${o} was really the child of ${f === null ? 'another man' : full(w, f)}.`; }
    case 'murder': return `${opener}${g ? ' killed' : ' to killing'} ${o}${ago}.`;
    case 'hoard': return `${opener}${g ? ' hidden food' : ' to hiding food'} while others starved in the famine of ${e.year - years}.`;
    case 'coward': return `${opener}${g ? ' left' : ' to leaving'} ${o} to drown${ago}.`;
    default: return `${opener} a secret.`;
  }
}

/** A short noun phrase for use after "because of". Nothing for a few small events that have none. */
export function short(w: WorldState, e: TrueEvent): string | null {
  const n = (r: string): string => { const id = role(e, r); return id === null ? 'someone' : full(w, id, e); };
  const y = `in year ${e.year}`;
  switch (e.type) {
    case 'founding': return 'the founding';
    case 'harvest-failure': return `the failed harvest of year ${e.year}`;
    case 'famine': return `the famine of year ${e.year}`;
    case 'storm': return `the storm of year ${e.year}`;
    case 'boat-lost': return `the boat lost ${y}`;
    case 'plague': return `the outbreak of ${e.data['name']} ${y}`;
    case 'cold-turn': return `the cold that began ${y}`;
    case 'warm-turn': return `the warm years that began ${y}`;
    case 'death': return `the death of ${n('dead')} ${y}`;
    case 'marriage': case 'elopement': return `the marriage of ${list(roles(e, 'spouse').map((x) => full(w, x)))} ${y}`;
    case 'jilted': return `${n('jilted')} losing ${n('loved')} to ${n('rival')} ${y}`;
    case 'inheritance': return `the inheritance ${n('heir')} received ${y}`;
    case 'inheritance-quarrel': return `the inheritance quarrel between ${n('claimant')} and ${n('heir')} ${y}`;
    case 'loan': return `the food ${n('borrower')} borrowed ${y}`;
    case 'seizure': return `${n('lender')} seizing ${n('debtor')}'s ${e.data['what']} ${y}`;
    case 'theft': return `${n('thief')} stealing from ${n('victim')} ${y}`;
    case 'false-accusation': return `${n('accuser')} falsely accusing ${n('accused')} ${y}`;
    case 'affair': return `the affair of ${list(roles(e, 'lover').map((x) => full(w, x)))}`;
    case 'secret-out': {
      const k = n('keeper'), o = n('other');
      switch (e.data['secret']) {
        case 'affair': return `news of the affair between ${k} and ${o} ${y}`;
        case 'child': return `the truth about ${o}'s father coming out ${y}`;
        case 'murder': return `${k} being exposed as the killer of ${o} ${y}`;
        case 'theft': return `${k} being exposed as a thief ${y}`;
        case 'hoard': return `${k} being exposed for hiding food ${y}`;
        default: return `${k} being exposed for leaving ${o} to drown ${y}`;
      }
    }
    case 'quarrel': return `${n('aggressor')} ${taunt(w, e, 'ing')} ${y}`;
    case 'stores-spoiled': return `the ${e.data['what'] === 'rats' ? 'rats' : 'mould'} in the stores ${y}`;
    case 'sign': return `${{ comet: 'the star with a tail', eclipse: 'the dark noon', glow: 'the glowing sea', 'red-moon': 'the red moon', 'old-bones': 'the old bones dug up' }[String(e.data['what'])]} ${y}`;
    case 'red-tide': return `the red, poisoned sea of year ${e.year}`;
    case 'stranding': return `the ${e.data['what'] === 'whale' ? 'whale' : 'empty ship'} that came ashore ${y}`;
    case 'wildfire': return `the fire at ${place(w, e.place)} ${y}`;
    case 'landslide': return `the landslide at ${place(w, e.place)} ${y}`;
    case 'feat': return `${n('hero')}'s ${e.data['died'] ? 'fatal ' : ''}feat ${y}`;
    case 'blackmail': return `${n('blackmailer')} blackmailing ${n('squeezed')} ${y}`;
    case 'moved-stones': return `${n('thief')} moving ${n('victim')}'s boundary stones ${y}`;
    case 'plot': return `the lies ${n('schemer')} spread about ${n('elder')} ${y}`;
    case 'turned-away': return `the strangers sent back to sea ${y}`;
    case 'woods-bare': return `the stripping of ${place(w, e.place)} ${y}`;
    case 'fish-gone': return `the empty nets at ${place(w, e.place)} ${y}`;
    case 'beating': return `${n('aggressor')} beating ${n('target')} ${y}`;
    case 'arson': return `${n('aggressor')} burning ${n('target')}'s house ${y}`;
    case 'murder': return `the killing of ${n('victim')} by ${n('killer')} ${y}`;
    case 'feud': return `the ${e.data['a']}-${e.data['b']} feud`;
    case 'war': return `the ${e.data['a']}-${e.data['b']} fighting of year ${e.year}`;
    case 'pardon': return `${n('elder')} pardoning ${n('guilty')} ${y}`;
    case 'exile': return `the exile of ${n('guilty')} ${y}`;
    case 'execution': return `the execution of ${n('guilty')} ${y}`;
    case 'fine': return `the fine ${n('elder')} set for ${n('guilty')} ${y}`;
    case 'elder-contest': return `the contest for elder ${y}`;
    case 'elder-fall': return `the fall of the elder ${n('elder')} ${y}`;
    case 'discovery': return `${n('finder')}'s discovery of ${craftName(String(e.data['craft']))} ${y}`;
    case 'lost-craft': return `the loss of ${craftName(String(e.data['craft']))} ${y}`;
    case 'castaway': return `the arrival of ${full(w, e.who[0]!.person)} ${y}`;
    case 'return': return `the return of ${n('returner')} ${y}`;
    case 'departure': return `${n('leaver')} leaving ${y}`;
    case 'monument': return `the raising of ${place(w, e.place)} ${y}`;
    case 'birth': return `the birth of ${n('child')} ${y}`;
    case 'custom': case 'religion': return `the start of ${customName(w, w.customs[Number(e.data['custom'])]!, e.year)} ${y}`;
    case 'custom-changed': return `the renaming of ${customName(w, w.customs[Number(e.data['custom'])]!, e.year)} ${y}`;
    case 'custom-end': return `the end of ${customName(w, w.customs[Number(e.data['custom'])]!, e.year)} ${y}`;
    case 'taboo-broken': return `${n('breaker')} breaking ${customName(w, w.customs[Number(e.data['custom'])]!, e.year)} ${y}`;
    case 'feast-blood': return `the killing of ${n('victim')} at the feast ${y}`;
    case 'schism': return `the split among believers ${y}`;
    case 'slander': return `an insulting story ${n('teller')} told ${y}`;
    case 'scapegoat': return `the village turning on ${n('blamed')} ${y}`;
    case 'defended': return `${n('hero')} facing down the crowd ${y}`;
    case 'gift': return `${n('giver')} feeding ${n('receiver')}'s household ${y}`;
    case 'rescue': return `${n('hero')} saving ${n('saved')} ${y}`;
    case 'house-split': return `the founding of the ${e.data['name']} family ${y}`;
    case 'input': return `what was left at ${place(w, e.place)} ${y}`;
    case 'find': case 'thing-woke': case 'thing-quarrel': case 'thing-given': case 'thing-copied': case 'thing-end': return briefThing(w, e);
    case 'feud-end': return `the end of the ${e.data['a']}-${e.data['b']} feud ${y}`;
    default: return null;
  }
}
/** The same for the reports, which would rather be vague than leave a hole. */
export const brief = (w: WorldState, e: TrueEvent): string => short(w, e) ?? `what happened in year ${e.year}`;

const CONDITIONS: Record<string, string> = {
  hunger: 'hunger', plenty: 'a good store of food', crowding: 'too many people for the land', 'cold-years': 'cold years', 'warm-years': 'warm years',
  'land-shortage': 'a shortage of land', overfishing: 'overfishing', 'bare-woods': 'bare woods', 'chance-weather': 'the weather', kinship: 'blood ties',
  poverty: 'poverty', accident: 'a lucky accident', envy: 'envy', desire: 'love', age: 'old age',
  'foul-water': 'warm weather and bad water', 'hard-winter': 'a hard winter, with everyone shut indoors', 'worn-soil': 'tired soil', 'few-hands': 'a shortage of men to marry', 'crowded-houses': 'too many people under one roof',
};
const WANT_TEXT: Record<string, string> = {
  land: 'wanted land', wealth: 'wanted to be rich', love: 'was in love', revenge: 'wanted revenge', lead: 'wanted to lead', children: 'wanted children',
  knowledge: 'wanted to understand things', leave: 'longed to leave', remembered: 'wanted to be remembered', peace: 'wanted peace',
};
export function causeText(w: WorldState, c: Cause, year: number): string {
  switch (c.kind) {
    case 'event': return brief(w, w.events[c.event]!);
    case 'condition':
      if (c.is === 'trait') return `${first(w, c.person!)} was ${TRAIT_TEXT[c.trait!]}`;
      if (c.is === 'want') return `${first(w, c.person!)} ${WANT_TEXT[c.want!]}`;
      if (c.is === 'crowding' && (w.census[year - 2] ?? 0) > 60) return `${w.census[year - 2]} people were too many for the land`;
      return CONDITIONS[c.is] ?? c.is;
    case 'belief': return `the story that ${storyClause(w, w.versions[c.version]!.claim)}`;
    case 'custom': return customName(w, w.customs[c.custom]!, year);
    case 'input': return 'nobody on the island knows';
  }
}
/** Causes worth printing. Weather by itself explains nothing. */
export const causesText = (w: WorldState, e: TrueEvent): string[] =>
  e.causes.filter((c) => !(c.kind === 'custom' && c.custom === e.data['custom']) && !(c.kind === 'condition' && ['chance-weather', 'plenty', 'age', 'old-disease'].includes(c.is))).map((c) => causeText(w, c, e.year));
