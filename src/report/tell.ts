/** The villagers' voice: stories as they are told, and the customs that grew from them. */
import { BAD_DEEDS } from '../engine/memory/claims.ts';
import { KIND_OF } from '../engine/memory/customs.ts';
import type { Because, Claim, Custom, Deed, Figure, Moral, TrueEvent, Version, Why, WorldState } from '../engine/types.ts';
import { brief, capital, craftName, full, num, people, place, span, role, traitText } from './words.ts';

export const who = (w: WorldState, f: Figure | null, unknown = 'someone unknown'): string =>
  !f ? unknown : f.person !== undefined ? full(w, f.person) : `the ${w.families[f.family!]!.name} family`;

const HAD: Record<Deed, string> = {
  'stole-food': 'had stolen from a neighbor', 'shed-blood': 'had killed a neighbor', 'broke-oath': 'had broken an oath', 'turned-away-guest': 'had turned a stranger from the door',
  'fouled-spring': 'had fouled the spring', cursed: 'had cursed the village', 'hid-food': 'had hidden food', 'crossed-taboo': 'had broken a taboo', 'burned-house': 'had burned a neighbor\'s house',
  'left-to-drown': 'had left a friend to drown', 'took-land': 'had taken a poor neighbor\'s land', 'shared-food': 'shared the last food', 'made-peace': 'made peace', 'saved-life': 'risked everything to save another', 'gave-craft': 'taught the village a new craft',
};
const GOOD_DEEDS: Deed[] = ['shared-food', 'made-peace', 'saved-life', 'gave-craft'];
const good = (b: Because): string => (b.craft ? `taught the village ${craftName(b.craft)}` : HAD[b.deed]);
const FOR: Record<string, string> = { murder: 'murder', theft: 'theft', arson: 'burning a house', 'deadly-arson': 'a deadly fire', beating: 'a beating' };
const ORIGIN: Record<string, string> = { wreck: 'out of a wrecked ship', war: 'away from a war', banished: 'after they were banished', hunger: 'out of a starving land', drifted: 'after days adrift', debt: 'away from their debts' };
const FAILED: Record<string, string> = { frost: 'Frost', drought: 'Drought', rain: 'Rain', blight: 'Blight' };
const BLOW: Record<string, string> = { plague: 'a sickness', storm: 'a storm', famine: 'a famine', 'boat-lost': 'a lost boat' };

/** The story in one to three sentences, exactly as the version claims it. */
export function tell(w: WorldState, c: Claim): string {
  const a = who(w, c.who), b = who(w, c.to);
  const at = c.place === null ? '' : ` at ${place(w, c.place)}`;
  const n = c.count ?? 0;
  const goods = c.thing === 'food' ? 'food' : c.thing === 'land' ? 'land' : `the ${c.thing}`;
  let s: string;
  switch (c.act) {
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
    case 'betrayed': s = `${a} betrayed ${c.to ? b : 'a husband or wife'} with a lover`; break;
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
    case 'seized': s = `${a} took ${goods} from ${b}, who could not pay a debt`; break;
    case 'hoarded': s = `${a} hid food while others starved`; break;
    case 'abandoned': s = `${a} left ${b} to drown${at}`; break;
    case 'broke-taboo': s = `${a} broke a taboo${at}`; break;
    case 'blamed': s = `${a} was blamed for ${BLOW[c.thing ?? ''] ?? 'a disaster'}`; break;
  }
  s = `${capital(s)}.`;
  if (c.because) {
    const f = who(w, c.because.who);
    s += GOOD_DEEDS.includes(c.because.deed) ? ` It ended only when ${f} ${good(c.because)}.`
      : ['banished', 'put-to-death', 'blamed'].includes(c.act) ? ` It was deserved: ${f} ${HAD[c.because.deed]}.` : ` It happened because ${f} ${HAD[c.because.deed]}.`;
  }
  if (c.moral) s += ` ${capital(moralText(w, c.moral))}.`;
  return s;
}

/** The story as a clause, for "because of the story that ...". Keeps the accusation, drops the moral. */
export function storyClause(w: WorldState, c: Claim): string {
  const clean = (s: string): string => s.trim().replace(/\.$/, '').replace(/^(An?|The|Someone|It) /, (x) => x.toLowerCase());
  const main = clean(tell(w, { ...c, because: null, moral: null }));
  if (!c.because) return main;
  const f = who(w, c.because.who);
  return GOOD_DEEDS.includes(c.because.deed) ? `${main} until ${f} ${good(c.because)}` : `${main} because ${f} ${HAD[c.because.deed]}`;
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
  }
}

/** The custom's name in a given year, since a feast can change whom it honors. */
export function customName(w: WorldState, c: Custom, year = c.begun): string {
  const m = c.was.find((x) => year <= x.until)?.moral ?? c.moral;
  const act = w.versions[c.founding]!.claim.act;
  if (c.kind === 'religion') {
    const claim = w.versions[c.founding]!.claim;
    const f = m.kind === 'honor' ? m.figure! : claim.because?.who ?? claim.who;
    return m.kind === 'honor' ? `the Faith of ${who(w, f)}` : m.kind === 'shun-place' ? `the Faith of ${place(w, m.place!)}` : `the Faith of the ${{ plague: 'Sickness', storm: 'Storm', starved: 'Hungry Years', drowned: 'Drowned' }[act as string] ?? 'Old Story'}`;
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
    case 'remember': return `the Day of the ${{ storm: 'Storm', drowned: 'Drowned', starved: 'Hungry', 'failed-harvest': 'Empty Fields', plague: 'Sick' }[act as string] ?? 'Dead'}`;
    case 'keep-peace': return 'the Day of Peace';
  }
}
export const customKind = (c: Custom): string => (c.kind === 'religion' ? 'religion' : KIND_OF[c.moral.kind]);

/** Plain words for what a custom makes people do. */
export function customEffect(c: Custom): string {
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
    case 'taboo-broken': return `${n('breaker')} broke ${customName(w, c!, e.year)}${e.data['hungry'] ? ' out of hunger' : ''}.`;
    case 'feast-blood': return `At ${customName(w, c!, e.year)}, ${n('killer')} killed ${n('victim')} in front of everyone.`;
    case 'religion': return `${n('prophet')} gathered the old customs into one religion, ${customName(w, c!, e.year)}.`;
    case 'schism': return `Believers in ${customName(w, c!, e.year)} split into two camps, led by ${n('side-a')} and ${n('side-b')}, over whose version of the story was true.`;
    case 'slander': return `${n('offended')} heard ${n('teller')} tell an old story that shamed the ${e.data['family']} family, and took it as an insult.`;
    case 'scapegoat': return `The village blamed ${n('blamed')} for ${blow(e)} and ${e.data['deadly'] ? 'killed them' : 'drove them out'}. ${n('accuser')} spoke loudest.`;
    case 'defended': return `A crowd led by ${n('accuser')} came for ${n('saved')} over ${blow(e)}, but ${n('hero')} stood in the way and turned them back.`;
    default: return e.type;
  }
}

/** What one retelling changed, compared with the version before it. */
export function changeText(w: WorldState, v: Version): string {
  const old = w.versions[v.parents[0]!]!.claim, c = v.claim;
  switch (v.change!.op) {
    case 'exaggerate': return `${num(old.count!)} became ${num(c.count!)}`;
    case 'swap-name':
      if (old.to && c.to && c.who?.person === old.to.person && c.to.person === old.who?.person) return `${who(w, old.who)} and ${who(w, old.to)} traded places`;
      return `${who(w, old.who)} became ${who(w, c.who)}`;
    case 'moral': return `a lesson was added: "${moralText(w, c.moral!)}"`;
    case 'merge': {
      const other = w.versions[v.parents[1]!]!;
      return `mixed with a second story, from ${brief(w, w.events[other.roots[0]!]!)}${old.count !== null && c.count !== null && c.count > old.count ? `, and the dead of both were counted together: ${num(old.count)} became ${num(c.count)}` : ''}`;
    }
    case 'blame':
      if (c.because && !old.because) return `guilt appeared: ${who(w, c.because.who)} ${HAD[c.because.deed]}`;
      if (c.because && old.because && who(w, c.because.who) !== who(w, old.because.who)) return `guilt moved from ${who(w, old.because.who)} to ${who(w, c.because.who)}`;
      if (c.act === 'plague') return `the carrier changed from ${who(w, old.to)} to ${who(w, c.to)}`;
      return `guilt moved from ${who(w, old.who)} to ${who(w, c.who)}`;
  }
}

export function whyText(w: WorldState, v: Version, why: Why): string {
  const t = w.people[v.teller]!.name;
  switch (why.kind) {
    case 'trait': return `${t} was ${traitText(why.trait)}`;
    case 'grudge': return `${t} held a grudge against ${full(w, why.against)} over ${brief(w, w.events[why.event]!)}`;
    case 'same-name': return `the two shared the name ${w.people[why.other]!.name}`;
    case 'ancestor': return `${full(w, why.ancestor)} was ${t}'s own forebear`;
    case 'fame': return `${full(w, why.person)} was already famous from another story`;
    case 'age': return `the event was ${num(why.years)} years in the past`;
    case 'shared-place': return `both happened at ${place(w, why.place)}`;
    case 'shared-person': return `${full(w, why.person)} was in both`;
    case 'same-kind': return 'the two disasters were alike';
    case 'deserved': return v.claim.because && !BAD_DEEDS.has(v.claim.because.deed)
      ? 'a disaster is easier to remember when it has a hero' : 'a disaster is easier to accept when someone deserved it';
    case 'present-trouble': return `it seemed to explain ${brief(w, w.events[why.event]!)}`;
  }
}
