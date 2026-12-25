/** The villagers' voice: stories as they are told, and the customs that grew from them. */
import { BAD_DEEDS, GOOD_DEEDS } from '../engine/memory/claims.ts';
import { KIND_OF } from '../engine/memory/customs.ts';
import type { Because, Claim, Custom, Deed, Figure, Moral, TrueEvent, Version, Why, WorldState } from '../engine/types.ts';
import { MARVEL_FAITH, marvelText, signName } from './marvels.ts';
import { blowName, tellFound, thingName, turnText } from './things.ts';
import { brief, capital, craftName, full, him, num, people, place, span, role, traitText } from './words.ts';

export const who = (w: WorldState, f: Figure | null, unknown = 'someone unknown'): string =>
  f?.person !== undefined ? full(w, f.person) : f?.family !== undefined ? `the ${w.families[f.family]!.name} family` : unknown;

const HAD: Record<Deed, string> = {
  'stole-food': 'had stolen from a neighbor', 'shed-blood': 'had killed a neighbor', 'broke-oath': 'had broken an oath', 'turned-away-guest': 'had turned a stranger from the door',
  'fouled-spring': 'had fouled the spring', cursed: 'had cursed the village', 'hid-food': 'had hidden food', 'crossed-taboo': 'had broken a taboo', 'burned-house': 'had burned a neighbor\'s house',
  'left-to-drown': 'had left a friend to drown', 'took-land': 'had taken a poor neighbor\'s land', 'shared-food': 'shared the last food', 'made-peace': 'made peace', 'saved-life': 'risked everything to save another', 'gave-craft': 'taught the village a new craft', omen: 'had foretold it', nursed: 'sat with the sick when nobody else would', 'gave-self': 'walked into the sea in exchange for the others', 'stood-watch': 'stood on the shore for nine nights without sleep',
  'woke-thing': 'had brought a strange thing into the village', 'raised-thing': 'brought a strange thing into the village',
};
const had = (w: WorldState, b: Because): string => (b.thing === undefined ? HAD[b.deed] : `${b.deed === 'woke-thing' ? 'had ' : ''}brought ${thingName(w, b.thing, b.reading!)} into the village`);
const good = (w: WorldState, b: Because): string => (b.craft ? `taught the village ${craftName(b.craft)}` : had(w, b));
const FOR: Record<string, string> = { murder: 'murder', theft: 'theft', arson: 'burning a house', 'deadly-arson': 'a deadly fire', beating: 'a beating' };
const ORIGIN: Record<string, string> = { wreck: 'out of a wrecked ship', war: 'away from a war', banished: 'after they were banished', hunger: 'out of a starving land', drifted: 'after days adrift', debt: 'away from their debts' };
const FAILED: Record<string, string> = { frost: 'Frost', drought: 'Drought', rain: 'Rain', blight: 'Blight' };
const byWater = (w: WorldState, m: Moral): boolean => ['cove', 'reef', 'spring', 'marsh'].includes(w.places[m.place!]!.kind);
const SIGNS: Record<string, string> = {
  comet: 'a star with a tail stood over the village', eclipse: 'the sun went dark at noon', glow: 'the sea shone at night', 'red-moon': 'the moon rose red', 'old-bones': 'bones older than the village were dug up',
  'red-sea': 'the sea turned red', fire: 'the woods burned',
};
const FEATS: Record<string, string> = { swim: 'swam right around the island', row: 'rowed alone out of sight of land and came back', climb: 'climbed', winter: 'lived alone all winter', stone: 'carried a boulder up' };
const FEATS_DIED: Record<string, string> = { swim: 'died swimming around the island', row: 'rowed out of sight of land and never came back', climb: 'died climbing', winter: 'died alone in winter', stone: 'died carrying a boulder up' };
const BLOW: Record<string, string> = { plague: 'a sickness', storm: 'a storm', famine: 'a famine', 'boat-lost': 'a lost boat' };

/** The story in one to three sentences, exactly as the version claims it. */
export function tell(w: WorldState, c: Claim): string {
  const a = who(w, c.who), b = who(w, c.to);
  const at = c.place === null ? '' : ` at ${place(w, c.place)}`;
  const n = c.count ?? 0;
  const goods = c.thing === 'food' ? 'food' : c.thing === 'land' ? 'land' : `the ${c.thing}`;
  let s = '';
  if (c.marvel) s = marvelText(w, c, a, b);
  else switch (c.act) {
    case 'founded': s = `${a} led ${people(n)} ashore${at}, ${ORIGIN[c.thing ?? ''] ?? 'from far away'}, and began the village`; break;
    case 'starved': s = `A famine took ${people(n)}`; break;
    case 'storm': s = `A storm broke${c.place === null ? '' : ` over ${place(w, c.place)}`} and took ${people(n)}`; break;
    case 'drowned': s = n <= 1 ? `${a} drowned${at}` : `${a} and ${n === 2 ? 'one other' : `${num(n - 1)} others`} drowned${at}`; break;
    case 'plague': s = `${capital(c.thing ?? 'a sickness')} killed ${people(n)}${c.to ? `, and ${b} had brought it` : ''}`; break;
    case 'failed-harvest': s = `${FAILED[c.thing ?? ''] ?? 'Bad weather'} took the whole harvest`; break;
    case 'stole': s = `${capital(c.who ? a : 'an unknown thief')} stole ${goods} from ${b}`; break;
    case 'killed': s = `${a} killed ${b}${at}`; break;
    case 'burned': s = `${a} burned down the house of ${b}`; break;
    case 'fed': s = `${a} fed ${b}'s starving household and asked for nothing`; break;
    case 'saved': s = `${a} pulled ${b} back from death${at}`; break;
    case 'wed': s = `${a} and ${b} married against everyone's wishes`; break;
    case 'betrayed': s = c.to ? `${a} betrayed ${b} with a lover` : `${a} had a lover and a marriage at the same time`; break;
    case 'banished': s = `${a} banished ${b} for ${FOR[c.thing ?? ''] ?? 'a crime'}`; break;
    case 'put-to-death': s = `${a} had ${b} put to death for ${FOR[c.thing ?? ''] ?? 'a crime'}`; break;
    case 'spared': s = `${a} let a guilty kinsman, ${b}, go free`; break;
    case 'warred': s = `${capital(a)} and ${b} fought${at}, and ${people(n)} died`; break;
    case 'made-peace': s = `${a} made peace between the ${c.thing} families`; break;
    case 'taught': s = `${a} gave the village ${craftName(c.thing ?? '')}`; break;
    case 'raised-stone': s = `${a} raised ${place(w, c.place)}`; break;
    case 'arrived': s = c.to ? `${a}, child of the lost ${b}, came back over the sea` : `${a} came out of the sea${at}`; break;
    case 'left': s = `${a} sailed away${c.place === null ? '' : ` from ${place(w, c.place)}`} and never came back`; break;
    case 'overthrew': s = `${a} threw down the elder ${b}`; break;
    case 'split': s = `${a} walked out of the ${c.thing} family and began a new one`; break;
    case 'sign': s = `${capital(SIGNS[c.thing ?? ''] ?? 'a sign was seen')}${['glow', 'old-bones', 'red-sea', 'fire'].includes(c.thing ?? '') ? at : ''}`; break;
    case 'ashore': s = c.thing === 'whale' ? `A whale came ashore${at}` : `A ship came ashore${at} with nobody aboard`; break;
    case 'feat': {
      const died = (c.thing ?? '').endsWith('-died'), k = (c.thing ?? '').replace('-died', '');
      s = `${a} ${(died ? FEATS_DIED : FEATS)[k]}${k === 'climb' || k === 'stone' ? ` ${place(w, c.place)}` : k === 'winter' ? at : ''}${c.to ? `, for love of ${b}` : ''}`; break;
    }
    case 'buried': s = `The hill came down${at} and buried ${people(n)}`; break;
    case 'sacrificed': s = `${a} gave ${b} to the island${at}, so that the village might live`; break;
    case 'martyred': s = `${a} died for telling the truth, at the word of ${b}`; break;
    case 'guarded': s = `${a} hid the last seed so that there would be another harvest`; break;
    case 'took-for-poor': s = `${a} took food from the full house of ${b} and gave it to the hungry`; break;
    case 'seized': s = c.thing === 'stones' ? `${a} moved the boundary stones of ${b} at night` : `${a} took ${goods} from ${b}, who could not pay a debt`; break;
    case 'hoarded': s = `${a} hid food while others starved`; break;
    case 'abandoned': s = `${a} left ${b} to drown${at}`; break;
    case 'broke-taboo': s = `${a} broke a taboo${at}`; break;
    case 'blamed': s = `${a} was blamed for ${BLOW[c.thing ?? ''] ?? 'a disaster'}`; break;
    case 'found': break;
  }
  if (c.lore) { const more = tellFound(w, c, (f, u) => who(w, f, u)); s = s && more ? `${s}. ${more}` : s || more; }
  s = `${capital(s)}.`;
  if (c.because) {
    const f = who(w, c.because.who);
    s += c.because.deed === 'omen' ? ` ${capital(signName(c.because.sign))} had foretold it.` : GOOD_DEEDS.has(c.because.deed) ? ` It ended only when ${f} ${good(w, c.because)}.`
      : ['banished', 'put-to-death', 'blamed'].includes(c.act) ? ` It was deserved: ${f} ${had(w, c.because)}.` : ` It happened because ${f} ${had(w, c.because)}.`;
  }
  if (c.moral) s += ` ${capital(moralText(w, c.moral))}.`;
  return s;
}

/** The story as a clause, for "because of the story that ...". Keeps the accusation, drops the moral. */
export function storyClause(w: WorldState, c: Claim): string {
  const clean = (s: string): string => s.trim().replace(/\.$/, '').replace(/^(An?|The|Someone|Something|It) /, (x) => x.toLowerCase());
  if (c.lore) return `${who(w, c.who, 'somebody')} found ${thingName(w, c.lore.thing, c.lore.reading)}`;
  const main = clean(tell(w, { ...c, because: null, moral: null }));
  if (!c.because) return main;
  const f = who(w, c.because.who);
  if (c.because.deed === 'omen') return `${main}, as ${signName(c.because.sign)} had foretold`;
  return GOOD_DEEDS.has(c.because.deed) ? `${main} until ${f} ${good(w, c.because)}` : `${main} because ${f} ${had(w, c.because)}`;
}

export function moralText(w: WorldState, m: Moral): string {
  switch (m.kind) {
    case 'shun-place': return ['cove', 'reef'].includes(w.places[m.place!]!.kind) ? `no one should take a boat to ${place(w, m.place!)}` : `no one should set foot at ${place(w, m.place!)}`;
    case 'shun-food': return `no one should eat ${m.food}`;
    case 'shun-family': return `no one should marry into ${who(w, m.figure!)}`;
    case 'bar-from-rule': return `no one from ${who(w, m.figure!)} should ever be elder`;
    case 'share-food': return 'whoever has food must share it';
    case 'punish-theft': return 'a thief must never be forgiven';
    case 'punish-blood': return 'blood must be paid for';
    case 'forgive-debts': return 'an old debt should be forgiven';
    case 'welcome-strangers': return 'a stranger from the sea must be taken in';
    case 'honor': return `${who(w, m.figure!)} must be honored`;
    case 'remember': return 'the dead must be remembered every year';
    case 'keep-peace': return 'no one should raise a hand against a neighbor';
    case 'offering': return byWater(w, m) ? `the best of the first catch must be given back at ${place(w, m.place!)}` : `the best of the harvest must be left at ${place(w, m.place!)}`;
    case 'keep-fire': return `a fire must burn all night at ${place(w, m.place!)}`;
    case 'close-doors': return 'no one who comes from the sea may land';
    case 'wash': return 'hands must be washed before touching bread or the sick';
    case 'unname': return `the name of ${who(w, m.figure!)} must never be spoken`;
    case 'shun-act': return `no one may ${m.act}`;
    case 'empty-seat': return 'one place at every table must be left empty';
    case 'must-act': return `everyone must ${m.act}`;
    case 'thing-feast': return `once a year the village ${m.act}`;
  }
}

/** The custom's name in a given year, since a feast can change whom it honors. */
export function customName(w: WorldState, c: Custom, year = c.begun): string {
  const m = c.was.find((x) => year <= x.until)?.moral ?? c.moral;
  const act = w.versions[c.founding]!.claim.act;
  if (c.kind === 'religion') {
    const claim = w.versions[c.founding]!.claim;
    const f = m.kind === 'honor' ? m.figure! : claim.because?.who ?? claim.who;
    if (claim.lore) return `the Faith of ${thingName(w, claim.lore.thing, claim.lore.reading)}`;
    if (claim.marvel) return `the Faith of ${MARVEL_FAITH[claim.marvel] ?? 'the Old Story'}`;
    if (m.kind === 'offering') return `the Faith of ${place(w, m.place!)}`;
    return m.kind === 'honor' ? `the Faith of ${who(w, f)}` : m.kind === 'shun-place' ? `the Faith of ${place(w, m.place!)}` : `the Faith of the ${{ plague: 'Sickness', storm: 'Storm', starved: 'Hungry Years', drowned: 'Drowned', sign: 'Sign', buried: 'Buried' }[act as string] ?? 'Old Story'}`;
  }
  switch (m.kind) {
    case 'shun-place': return `the ban on ${place(w, m.place!)}`;
    case 'shun-food': return `the ban on eating ${m.food}`;
    case 'shun-family': return `the ban on marrying into ${who(w, m.figure!)}`;
    case 'bar-from-rule': return `the law that no ${w.families[m.figure!.family!]!.name} may be elder`;
    case 'share-food': return 'the law of the open storehouse';
    case 'punish-theft': return 'the law against thieves';
    case 'punish-blood': return 'the blood law';
    case 'forgive-debts': return 'the law of forgotten debts';
    case 'welcome-strangers': return 'the law of the open door';
    case 'honor': return `the Feast of ${who(w, m.figure!)}`;
    case 'remember': return `the Day of the ${{ storm: 'Storm', drowned: 'Drowned', starved: 'Hungry', 'failed-harvest': 'Empty Fields', plague: 'Sick', sign: 'Sign', buried: 'Buried' }[act as string] ?? 'Dead'}`;
    case 'keep-peace': return 'the Day of Peace';
    case 'offering': return `the Giving Back at ${place(w, m.place!)}`;
    case 'keep-fire': return `the law of the night fire at ${place(w, m.place!)}`;
    case 'close-doors': return 'the law of the closed shore';
    case 'wash': return 'the law of clean hands';
    case 'unname': return `the silence about ${who(w, m.figure!)}`;
    case 'shun-act': return `the rule that no one may ${m.act}`;
    case 'empty-seat': return 'the Night of the Empty Place';
    case 'must-act': return `the rule that everyone must ${m.act}`;
    case 'thing-feast': return m.name!;
  }
}
export const customKind = (c: Custom): string => (c.kind === 'religion' ? 'religion' : KIND_OF[c.moral.kind]);

/** Plain words for what a custom makes people do. */
export function customEffect(w: WorldState, c: Custom): string {
  if (c.kind === 'religion') return 'It binds the older customs together and has a keeper.';
  switch (c.moral.kind) {
    case 'shun-place': return 'Nobody works or fishes there.';
    case 'shun-food': return 'The village catches less food.';
    case 'shun-family': return 'Few dare to marry them.';
    case 'bar-from-rule': return 'They are passed over for elder.';
    case 'share-food': return 'Full stores are opened to hungry neighbors.';
    case 'punish-theft': return 'Fewer steal, and thieves are judged harshly.';
    case 'punish-blood': return 'Killers are judged harshly.';
    case 'forgive-debts': return 'Debts end after seven years, which lenders resent.';
    case 'welcome-strangers': return 'Newcomers are given food.';
    case 'honor': case 'remember': return 'A yearly feast uses food and softens grudges.';
    case 'keep-peace': return 'A yearly feast softens grudges and holds back violence.';
    case 'offering': return byWater(w, c.moral) ? 'Good food is thrown into the water each year, and the fish grow a little fatter.' : 'Good food is left out each year for nobody.';
    case 'keep-fire': return 'It burns wood every night, and fewer boats are lost.';
    case 'close-doors': return 'Most strangers are sent back to sea.';
    case 'wash': return 'Fewer people fall sick, though nobody knows why.';
    case 'unname': return 'Children are not given the name, and the story loses it.';
    case 'shun-act': return 'It protects nobody, but those who forget it are blamed.';
    case 'empty-seat': return 'A yearly meal is shared with someone who is not there.';
    case 'must-act': return 'It takes a moment of every day, and nobody can say what for.';
    case 'thing-feast': return 'A yearly feast uses food and softens grudges.';
  }
}

const blow = (e: TrueEvent): string => String(e.data['name'] ?? `the ${{ plague: 'sickness', storm: 'storm', famine: 'famine', 'boat-lost': 'lost boat' }[String(e.data['for'])]}`);

export function describeCustomEvent(w: WorldState, e: TrueEvent): string {
  const n = (r: string): string => full(w, role(e, r)!);
  const c = e.data['custom'] !== undefined ? w.customs[Number(e.data['custom'])]! : null;
  switch (e.type) {
    case 'custom': return `${capital(customName(w, c!, e.year))} became ${{ holiday: 'a yearly holiday', taboo: 'a taboo', law: 'law', religion: 'a religion' }[c!.kind]}, urged on by ${n('champion')}.`;
    case 'custom-end': return `${capital(customName(w, c!, e.year))} ${{ forgotten: 'was forgotten', hunger: 'was abandoned by hungry people', pointless: 'lost its meaning, since nobody it named was left', split: 'broke apart in quarrels among its believers' }[String(e.data['how'])]}, after ${span(Number(e.data['years']))}.`;
    case 'custom-changed': {
      const old = customName(w, c!, e.year), next = c!.was.findIndex((x) => x.until === e.year);
      const now = customName(w, c!, c!.was[next + 1]?.until ?? 9999999);
      return `${capital(old)} became ${now}, because the story behind it had changed.`;
    }
    case 'taboo-broken': return c!.moral.kind === 'shun-act' ? `${n('breaker')} was seen to ${c!.moral.act}, which no one may do.` : `${n('breaker')} broke ${customName(w, c!, e.year)}${e.data['hungry'] ? ' out of hunger' : ''}.`;
    case 'feast-blood': return `At ${customName(w, c!, e.year)}, ${n('killer')} killed ${n('victim')} in front of everyone.`;
    case 'religion': return `${n('prophet')} gathered the old customs into one religion, ${customName(w, c!, e.year)}.`;
    case 'schism': return `Believers in ${customName(w, c!, e.year)} split into two camps, led by ${n('side-a')} and ${n('side-b')}, over whose version of the story was true.`;
    case 'slander': return `${n('offended')} heard ${n('teller')} tell an old story that shamed the ${e.data['family']} family, and took it as an insult.`;
    case 'scapegoat': return `The village blamed ${n('blamed')} for ${blow(e)} and ${e.data['deadly'] ? `killed ${him(w, role(e, 'blamed'))}` : `drove ${him(w, role(e, 'blamed'))} out`}. ${n('accuser')} spoke loudest.`;
    case 'defended': return `A crowd led by ${n('accuser')} came for ${n('saved')} over ${blow(e)}, but ${n('hero')} stood in the way and turned them back.`;
    default: return e.type;
  }
}

/** What one retelling changed, compared with the version before it. */
export function changeText(w: WorldState, v: Version): string {
  const old = w.versions[v.parents[0]!]!.claim, c = v.claim;
  const lesson = c.moral && old.moral && moralText(w, c.moral) !== moralText(w, old.moral) ? `, and the lesson became "${moralText(w, c.moral)}"` : old.moral && !c.moral ? ', and the lesson was dropped' : '';
  switch (v.change!.op) {
    case 'exaggerate': return `${num(old.count!)} became ${num(c.count!)}`;
    case 'swap-name':
      if (!c.who) return `the name of ${who(w, old.who)} was left out`;
      if (old.to && c.to && c.who?.person === old.to.person && c.to.person === old.who?.person) return `${who(w, old.who)} and ${who(w, old.to)} traded places`;
      return `${who(w, old.who)} became ${who(w, c.who)}`;
    case 'moral': return `a lesson was added: "${moralText(w, c.moral!)}"`;
    case 'merge': {
      const other = w.versions[v.parents[1]!]!;
      if (c.lore?.mate && !old.lore?.mate) return `joined to a second object, ${thingName(w, c.lore.mate.thing, c.lore.mate.reading)}`;
      if (c.lore?.brought && !old.lore?.brought) return `tied to ${blowName(c.lore.brought.act)} of about the same time`;
      return `mixed with a second story, from ${brief(w, w.events[other.roots[0]!]!)}${old.count !== null && c.count !== null && c.count > old.count ? `, and the dead of both were counted together: ${num(old.count)} became ${num(c.count)}` : ''}`;
    }
    case 'marvel': return 'something uncanny entered the story';
    case 'sequel': return `more had happened: ${turnText((f, u) => who(w, f, u), c.lore!.turn!.how, c.lore!.turn!.who)}`;
    case 'turnabout': if (c.lore) return `${thingName(w, c.lore.thing, old.lore!.reading)} became ${thingName(w, c.lore.thing, c.lore.reading)}${lesson}`;
      return `${TURNS[c.act] ?? 'the deed changed sides'}${lesson}`;
    case 'blame':
      if (c.lore) return `guilt moved from ${who(w, old.lore!.turn!.who, 'an unknown hand')} to ${who(w, c.lore.turn!.who)}`;
      if (c.because && (!old.because || old.because.deed === 'omen')) return `guilt appeared: ${who(w, c.because.who)} ${had(w, c.because)}`;
      if (c.because && old.because && who(w, c.because.who) !== who(w, old.because.who)) return `guilt moved from ${who(w, old.because.who)} to ${who(w, c.because.who)}`;
      if (c.act === 'plague') return `the carrier changed from ${who(w, old.to)} to ${who(w, c.to)}`;
      return `guilt moved from ${who(w, old.who)} to ${who(w, c.who)}`;
  }
}

const TURNS: Partial<Record<Claim['act'], string>> = {
  starved: 'the culprit became the one who ended it', plague: 'the culprit became the one who ended it', storm: 'the culprit became the one who ended it', drowned: 'the culprit became the one who ended it',
  'failed-harvest': 'the culprit became the one who ended it', buried: 'the culprit became the one who ended it', sacrificed: 'the murder became a sacrifice', martyred: 'the criminal became a martyr', left: 'the banishment became a voyage', guarded: 'the hoarder became the keeper of the seed',
  'took-for-poor': 'the thief became a friend of the poor', saved: 'the coward became a rescuer', abandoned: 'the rescuer became a coward', hoarded: 'the giver became a miser',
};
export function whyText(w: WorldState, v: Version, why: Why): string {
  const t = w.people[v.teller]!.name;
  switch (why.kind) {
    case 'trait': return `${t} was ${traitText(why.trait)}`;
    case 'grudge': return `${t} held a grudge against ${full(w, why.against)} over ${brief(w, w.events[why.event]!)}`;
    case 'same-name': return `the two shared the name ${w.people[why.other]!.name}`;
    case 'family': return `${full(w, why.person)} was of ${t}'s own family`;
    case 'omen': return 'people wanted to believe there had been a warning';
    case 'forbidden-name': return `${customName(w, w.customs[why.custom]!, v.year)} forbade speaking it`;
    case 'ancestor': return `${full(w, why.ancestor)} was ${t}'s own forebear`;
    case 'fame': return `${full(w, why.person)} was already famous from another story`;
    case 'age': return v.change?.op === 'moral' ? `after ${span(why.years)}, people wanted it to mean something`
      : v.change?.op === 'marvel' ? `after ${span(why.years)}, nobody was left to say otherwise` : `the event was ${span(why.years)} in the past`;
    case 'shared-place': return `both happened at ${place(w, why.place)}`;
    case 'shared-person': return `${full(w, why.person)} was in both`;
    case 'same-kind': return v.claim.lore ? 'nobody knew what either of them was' : 'the two disasters were alike';
    case 'deserved': return v.claim.because && !BAD_DEEDS.has(v.claim.because.deed)
      ? 'a disaster is easier to remember when it has a hero' : 'a disaster is easier to accept when someone deserved it';
    case 'happened': return `everyone was talking about ${brief(w, w.events[why.event]!)}`;
    case 'same-years': return why.years === 0 ? 'both happened in the same year' : `the two were only ${span(why.years)} apart`;
    case 'present-trouble': return `it seemed to explain ${brief(w, w.events[why.event]!)}`;
  }
}
