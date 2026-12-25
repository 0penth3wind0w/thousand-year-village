/** Finding the stories of a century. Each angle knows how good it is and how to write itself. */
import type { Claim, Custom, Id, Person, TrueEvent, Version } from '../engine/types.ts';
import { MARVEL_FAITH } from '../report/marvels.ts';
import { chainOf, fewNames, sayAfter, sayBefore, sayEvent, speakerVars, type Speakers } from './chain.ts';
import { sayKilling, sayToll } from './facts.ts';
import { activeCustoms, type Belief, familiesOf, slur, standing, type Village } from './known.ts';
import type { Archive, PrintedLore, Story, Voice } from './types.ts';
import { claimVars, customCalled, customVars, eventVars, moralVars, moralWords, num, storyOf, when } from './vars.ts';
import { thingAngles } from './things.ts';
import { type Desk, Draft, familyName, figure, hash, mark, nameAll, type Vars } from './write.ts';

export interface Angle {
  id: string; kind: string; topic: string; score: number;
  /** Events and threads this story uses up, so no other story in the issue repeats them. */
  roots: Id[]; thread: Id | null; version: Id | null;
  families: Id[]; people: Id[];
  /** Two stories of the same wonder in one issue would spoil both. */
  marvel?: string | null;
  /** The object it is about, if any. */
  thing?: Id; lore?: PrintedLore;
  /** Left on the island since the last issue. */
  waited?: boolean;
  write: (d: Draft, ctx: Context) => { head: string; deck: string | null } | null;
}
export interface Context { desk: Desk; lead: boolean; speakers: Speakers; taken: Set<Id>; /** Lets a story take over events it mentions. */ use: (e: TrueEvent) => void }

const KIND: Record<string, [kind: string, topic: string]> = {
  killed: ['killing', 'blood'], sacrificed: ['killing', 'blood'], stole: ['theft', 'crime'], 'took-for-poor': ['theft', 'crime'], burned: ['fire', 'crime'], fed: ['kindness', 'kindness'], saved: ['kindness', 'kindness'],
  wed: ['love', 'family'], betrayed: ['love', 'crime'], banished: ['judgment', 'politics'], 'put-to-death': ['judgment', 'politics'], spared: ['judgment', 'politics'], martyred: ['judgment', 'politics'],
  warred: ['war', 'blood'], 'made-peace': ['peace', 'kindness'], taught: ['craft', 'craft'], 'raised-stone': ['stone', 'feat'], arrived: ['sea', 'sea'], left: ['sea', 'sea'], overthrew: ['politics', 'politics'], split: ['family', 'family'],
  seized: ['debt', 'crime'], hoarded: ['theft', 'crime'], guarded: ['hunger', 'kindness'], abandoned: ['sea', 'crime'], 'broke-taboo': ['taboo', 'custom'], blamed: ['blame', 'blood'],
  starved: ['hunger', 'disaster'], storm: ['storm', 'disaster'], drowned: ['wreck', 'disaster'], plague: ['sickness', 'disaster'], 'failed-harvest': ['harvest', 'land'], buried: ['landslide', 'disaster'],
  sign: ['wonder', 'wonder'], ashore: ['wonder', 'wonder'], feat: ['feat', 'feat'], founded: ['founding', 'legend'],
};
/** What each voice cares about. */
const CARES: Record<Voice, string[]> = {
  plain: ['craft', 'land', 'harvest', 'debt', 'family', 'politics'], pious: ['legend', 'faith', 'custom', 'wonder', 'taboo'], fearful: ['storm', 'sickness', 'wonder', 'taboo', 'blame', 'wreck', 'custom'],
  legal: ['judgment', 'theft', 'debt', 'custom', 'politics', 'killing'], festive: ['love', 'feat', 'kindness', 'custom', 'peace'], mourning: ['wreck', 'storm', 'sickness', 'hunger', 'family', 'sea'],
  feuding: ['feud', 'killing', 'war', 'fire', 'politics'], hungry: ['hunger', 'harvest', 'theft', 'kindness', 'land', 'debt'],
};
/**
 * How much each kind is worth to a reader beyond its weight in the simulation, where hunger and sickness
 * are common and always heavy. Rare and strange things are what people buy a paper for.
 */
const APPEAL: Record<string, number> = {
  hunger: -1.9, sickness: -1.3, storm: -0.9, killing: -0.5, custom: -0.4, legend: 0.3, love: 1.8, sea: 1.6, wonder: 2.2, theft: 1, judgment: 0.9, kindness: 1.1, blame: 0.8, taboo: 1.5,
  politics: 0.9, craft: 0.4, faith: 0.8, harvest: 0.6, peace: 0.6, debt: 0.4, wreck: 0.2, landslide: 1, land: 0.4, feud: 0.7,
};
const QUOTE_TOPIC: Record<string, string> = { blood: 'blood', crime: 'crime', kindness: 'kindness', family: 'family', politics: 'politics', craft: 'craft', feat: 'feat', sea: 'sea', custom: 'custom', disaster: 'disaster', land: 'land', wonder: 'wonder', legend: 'legend', feud: 'feud', faith: 'faith' };

/** Deeds that happen seldom, or weigh little in the simulation, and are better to read about than their weight says. */
const SELDOM: Partial<Record<Claim['act'], number>> = { sacrificed: 3, hoarded: 1.9, wed: 1.5, left: 2.5, 'broke-taboo': 0.6, 'failed-harvest': 0.8, spared: 0.8, buried: 0.4, split: 0.4 };
/** Old deeds the paper has seen plenty of. Any other old deed that people still tell is worth a page. */
const COMMON = new Set(['killed', 'plague', 'storm', 'starved', 'drowned', 'taught', 'founded']);

/** The bank's name for this deed. Some deeds need more than the act to be told properly. */
function deedKey(c: Claim, root: TrueEvent): string {
  switch (c.act) {
    case 'killed': return !c.who ? 'killed-unknown' : c.place === null ? 'killed-noplace' : 'killed';
    case 'abandoned': return c.place === null ? 'abandoned-noplace' : 'abandoned';
    case 'saved': return root.type === 'defended' ? 'defended' : 'saved';
    case 'arrived': return c.to ? 'returned' : 'arrived';
    case 'seized': return c.thing === 'stones' ? 'stones' : 'seized';
    case 'sign': return `sign-${c.thing}`;
    case 'ashore': return `ashore-${c.thing}`;
    case 'feat': return `feat-${c.thing}`;
    case 'founded': return `founded-${c.thing}`;
    default: return c.act;
  }
}
/** From the exact slot to the general one: feat-swim-died, feat-died, feat. */
function slots(prefix: string, key: string, part: string): string[] {
  const out = [`${prefix}.${key}.${part}`];
  if (key.endsWith('-died')) return [...out, `${prefix}.feat-died.${part}`, `${prefix}.feat.${part}`];
  for (let k = key; k.includes('-'); k = k.slice(0, k.lastIndexOf('-'))) out.push(`${prefix}.${k.slice(0, k.lastIndexOf('-'))}.${part}`);
  return out;
}
const PLAGUES = (c: Claim): boolean => c.act === 'plague' && c.to !== null;

/** Events in this century that a story, or a custom grown from it, helped to cause. */
function effectsOf(v: Village, thread: Id, customs: Custom[]): TrueEvent[] {
  const ids = new Set(customs.map((c) => c.id));
  return v.w.events.filter((e) => e.year >= v.from && !['custom', 'custom-end', 'custom-changed', 'elder', 'religion', 'schism', 'taboo-broken', 'feast-blood'].includes(e.type)
    && e.causes.some((c) => (c.kind === 'belief' && v.w.versions[c.version]?.thread === thread) || (c.kind === 'custom' && ids.has(c.custom))) && e.weight >= 2 && standing(v, e) === 'known');
}

export function angles(v: Village, archive: Archive, voice: Voice, issue: number): Angle[] {
  const out: Angle[] = [];
  const last = (id: string): Archive['printed'][number] | undefined => archive.printed.filter((p) => p.id === id).at(-1);
  const faiths = v.w.customs.filter((c) => c.kind === 'religion' && (c.ended === null || c.ended >= v.from));

  for (const b of v.beliefs.values()) {
    const c = b.version.claim;
    if (c.lore) continue;
    // Someone who rowed away is remembered by few, and those few never stop.
    if (b.share < (c.act === 'left' ? 0.04 : 0.1)) continue;
    const isNew = b.root.year >= v.from;
    // Two stories of one death: keep the one that has a name in it.
    if (c.act === 'killed' && !c.who && [...v.beliefs.values()].some((o) => o !== b && o.version.claim.act === 'killed' && o.version.claim.who && o.version.claim.to?.person === c.to?.person)) continue;
    const customs = v.w.customs.filter((x) => x.kind !== 'religion' && x.thread === b.thread && (x.ended === null || x.ended >= v.from));
    const effects = effectsOf(v, b.thread, customs);
    const id = `thread-${b.thread}`, before = last(id);
    const [kind, topic] = KIND[c.act] ?? ['village', 'legend'];
    const rival = rivalOf(b);
    const chain = isNew && standing(v, b.root) === 'known' ? chainOf(v, b.root, new Set(), { before: 2, after: 3 }) : null;
    const began = customs.some((x) => x.begun >= v.from), grew = b.version.year >= v.from && b.version.change !== null;
    let score = 0;
    if (isNew) {
      score = 0.6 + b.root.weight * 0.7 + b.share * 1.5 + (chain ? (chain.before.length * 0.7 + Math.min(3, chain.after.reduce((n, e) => n + e.weight * 0.28, 0))) : 0)
        + (began ? 1.2 : 0) + (c.marvel ? 1.2 : 0) + (rival ? 0.7 : 0) - (kind === 'storm' ? 1.5 : topic === 'disaster' ? 0.7 : 0)
        // A disaster that led to nothing is only weather.
        - (topic === 'disaster' && !began && !c.because && !chain?.after.length ? 1.1 : 0);
      // The first number always says where everyone came from, though not always on top.
      if (c.act === 'founded') score = 5.2;
    } else {
      score = 1.7 + b.share * 2.6 + (c.marvel ? 1.8 : 0) + (grew ? 1.1 : 0) + (began ? 2.2 : customs.length > 0 ? 0.7 : 0) + Math.min(2, effects.length * 0.6) + (rival && rival.n >= v.adults.length * 0.1 ? 1.2 : 0) + (c.because ? 0.5 : 0);
      if (before) score += before.version !== b.version.id ? 1.5 : -1.8;
      if (before && issue - before.issue === 1) score -= before.version === b.version.id && !began ? 2.5 : 0.8;
      if (c.act === 'founded') score -= 0.7;
      if (!c.marvel && !grew && customs.length === 0) score += COMMON.has(c.act) ? -1.5 : 0.8;
    }
    if (!before) score += SELDOM[c.act] ?? 0;
    if (archive.open.some((o) => o.id === id)) score += 1.4;
    const asCustom = began && (!isNew || hash(v.w.seed, issue, id) % 3 === 0);
    out.push({
      id, kind: isNew ? kind : asCustom ? 'custom' : 'legend', topic: isNew ? topic : asCustom ? 'custom' : 'legend', score: score + bias(voice, isNew ? kind : asCustom ? 'custom' : 'legend') + memory(archive, familiesOf(v, c), issue),
      roots: [b.root.id], thread: b.thread, version: b.version.id, families: familiesOf(v, c), people: peopleOf(c), marvel: c.marvel,
      write: (d, ctx) => writeBelief(v, d, ctx, { b, isNew, customs, effects, rival, asCustom, topic, before }),
    });
  }

  // Killings and plagues are always the best remembered. Now and then a quieter old story has its turn.
  if (issue >= 3 && hash(v.w.seed, issue, 'quiet') % 2 === 0) {
    const turn = out.filter((a) => a.kind === 'legend' && !a.marvel && !last(a.id) && !COMMON.has(v.beliefs.get(a.thread!)!.version.claim.act))
      .sort((a, b) => hash(v.w.seed, issue, a.id) - hash(v.w.seed, issue, b.id))[0];
    if (turn) turn.score += 3;
  }

  for (const f of feudsOf(v)) {
    const id = `feud-${Math.min(f.a, f.b)}-${Math.max(f.a, f.b)}`, before = last(id);
    const years = (f.end?.year ?? v.year) - f.start.year;
    out.push({
      id, kind: 'feud', topic: 'feud', score: 3.4 + (archive.open.some((o) => o.id === id) ? 0.9 : 0) + Math.min(4, f.deaths * 0.8) + f.fights.length * 0.5 + (f.end ? 0.6 : 0.8) + (years < 5 && f.deaths === 0 ? -2 : 0) + bias(voice, 'feud') + (before && issue - before.issue === 1 ? -0.5 : 0),
      roots: [f.start.id, ...f.fights.map((e) => e.id)], thread: null, version: null, families: [f.a, f.b], people: [],
      write: (d, ctx) => writeFeud(v, d, ctx, f, before),
    });
  }

  for (const c of faiths) {
    const start = v.w.events[c.event]!, split = v.w.events.filter((e) => e.type === 'schism' && e.data['custom'] === c.id && e.year >= v.from).at(-1);
    const id = `faith-${c.id}`, before = last(id);
    const mode = split ? 'schism' : c.begun >= v.from ? 'begins' : c.ended !== null ? 'end' : null;
    if (!mode) continue;
    // The second split of one faith is news. It is not the news.
    const again = mode === 'schism' && before !== undefined && v.w.events.some((e) => e.type === 'schism' && e.data['custom'] === c.id && e.year < v.from);
    out.push({
      id, kind: 'faith', topic: 'faith', score: (again ? 5 : mode === 'schism' ? 7.2 : mode === 'begins' ? 7 : 4.2) + bias(voice, 'faith'), roots: [start.id, ...(split ? [split.id] : [])], thread: c.thread, version: c.story, ...(v.w.versions[c.story]!.claim.lore ? { thing: v.w.versions[c.story]!.claim.lore!.thing } : {}),
      families: [], people: [], marvel: v.w.versions[c.story]!.claim.marvel, write: (d, ctx) => writeFaith(v, d, ctx, c, mode, split, before, again),
    });
  }

  out.push(...thingAngles(v, archive, issue));

  for (const e of v.w.events) {
    if (e.year < v.from) continue;
    const type = e.type, id = `event-${e.id}`;
    const base = ({ 'feast-blood': 8, 'elder-contest': 3.4, 'lost-craft': 3.7 + e.weight * 0.3, 'family-end': 3.4 + Math.min(1.5, Number(e.data['years'] ?? 0) / 250), 'turned-away': 4.8, 'fish-gone': 4.4, 'woods-bare': 4.4, 'cold-turn': 4.8, 'warm-turn': 4.2, 'stores-spoiled': 4 } as Record<string, number>)[type];
    if (base === undefined || standing(v, e) !== 'known') continue;
    const kind = ({ 'feast-blood': 'killing', 'elder-contest': 'politics', 'lost-craft': 'craft', 'family-end': 'family', 'turned-away': 'sea' } as Record<string, string>)[type] ?? 'land';
    const topic = ({ 'feast-blood': 'blood', 'elder-contest': 'politics', 'lost-craft': 'craft', 'family-end': 'family', 'turned-away': 'sea' } as Record<string, string>)[type] ?? 'land';
    // Only the latest of its sort is still talked about, unless blood was spilled.
    if (type !== 'feast-blood' && v.w.events.some((x) => x.id > e.id && x.type === type && x.year <= v.year)) continue;
    out.push({
      id, kind, topic, score: base - (v.year - e.year) / 80 + bias(voice, kind), roots: [e.id], thread: null, version: null,
      families: e.who.map((x) => v.w.people[x.person]!.family), people: e.who.map((x) => x.person),
      write: (d, ctx) => writePublic(v, d, ctx, e, topic),
    });
  }
  const lie = slur(v);
  if (lie && lie.who.some((x) => x.role === 'elder' && x.person === v.w.elder)) {
    out.push({ id: `event-${lie.id}`, kind: 'politics', topic: 'politics', score: 4.4 + bias(voice, 'politics'), roots: [lie.id], thread: null, version: null, families: [v.w.people[v.w.elder!]!.family], people: [v.w.elder!],
      write: (d, ctx) => writePublic(v, d, ctx, lie, 'politics') });
  }
  for (const a of out) a.score += APPEAL[a.kind] ?? 0;
  return out.sort((a, b) => b.score - a.score || (a.id < b.id ? -1 : 1));
}

const peopleOf = (c: Claim): Id[] => [c.who, c.to, c.because?.who].map((f) => f?.person).filter((x): x is Id => x !== undefined);
const bias = (voice: Voice, kind: string): number => (CARES[voice].includes(kind) ? 0.9 : 0);
/** Families the paper has written about lately are worth following. */
function memory(archive: Archive, families: Id[], issue: number): number {
  return archive.printed.some((p) => issue - p.issue <= 2 && p.families.some((f) => families.includes(f))) ? 0.4 : 0;
}

interface Rival { version: Version; n: number; how: 'who' | 'swap' | 'count' | 'act' | 'because' | 'moral' | 'plain' }
/** The most common version that differs in something a reader can hold on to. */
function rivalOf(b: Belief): Rival | null {
  const c = b.version.claim, id = (f: Claim['who']): string => `${f?.person ?? ''}/${f?.family ?? ''}`;
  for (const { version, n } of b.rivals) {
    const o = version.claim;
    const how = o.act !== c.act ? 'act' : id(o.who) !== id(c.who) && o.who && c.who ? (id(o.who) === id(c.to) ? 'swap' : 'who') : o.marvel && o.marvel !== c.marvel ? 'act' : c.marvel && !o.marvel ? 'plain'
      : o.because && c.because && id(o.because.who) !== id(c.because.who) ? 'because' : c.act !== 'arrived' && o.count !== null && c.count !== null && o.count !== c.count ? 'count'
        : o.moral && c.moral && JSON.stringify(o.moral) !== JSON.stringify(c.moral) ? 'moral' : null;
    if (how) return { version, n, how };
  }
  return null;
}
function sayRival(v: Village, d: Draft, ctx: Context, r: Rival, vars: Vars): string | null {
  const o = r.version.claim, holder = ctx.speakers((p) => p.memory.some((m) => m.version === r.version.id), 'rival');
  // A second number means nothing where no first one has just been given.
  const how = r.how === 'count' && !d.fresh(vars['n']) ? 'count-bare' : r.how;
  const text = d.say(`rival.${how}`, {
    ...vars, ra: figure(v, o.who), rf: figure(v, o.because?.who), rstory: storyOf(v, o), rmoral: o.moral ? moralWords(v, o.moral) : undefined,
    rpeople: o.count === null ? undefined : o.count === 1 ? 'one' : claimVars(v, o, v.w.events[r.version.roots[0]!]!)['n'],
    r: holder ? mark(holder.id) : undefined, rage: holder ? String(v.year - holder.born) : undefined, rfam: holder ? familyName(v, holder.family) : undefined,
  });
  if (text) d.cite({ kind: 'belief', version: r.version.id });
  return text;
}

function quote(v: Village, d: Draft, ctx: Context, topic: string, vars: Vars, sides?: { victim?: Id | undefined; killer?: Id | undefined }, since?: number): string | null {
  // Only those who were there, and old enough to notice, speak as if they had been. The rest had it from someone.
  const saw = (p: Person): boolean => since === undefined || (p.born <= since - 6 && p.origin !== 'castaway');
  // Somebody who was four at the time cannot say "before I was born".
  const unborn = (p: Person): Vars => (since !== undefined && p.born > since ? { before: 'before', born: 'born', never: 'never', missed: 'missed' } : {});
  const later = since !== undefined && v.year - since >= 25 && hash(v.w.seed, v.year, since, topic) % 5 < 2;
  if (sides?.victim !== undefined && topic === 'blood') {
    const vf = v.w.people[sides.victim]!.family, kf = sides.killer === undefined ? -1 : v.w.people[sides.killer]!.family;
    const flip = hash(v.w.seed, v.year, sides.victim) % 2 === 0;
    if (vf !== kf) for (const [fam, key] of flip ? [[vf, 'victim'], [kf, 'killer']] as const : [[kf, 'killer'], [vf, 'victim']] as const) {
      const p = (later ? null : ctx.speakers((x) => x.family === fam && saw(x), `kin${fam}`)) ?? ctx.speakers((x) => x.family === fam && x.origin !== 'castaway', `kin${fam}`);
      const t = p && d.say(saw(p) ? `quote.blood.${key}-kin` : `quote.later.${key}`, { ...vars, ...speakerVars(v, p), ...unborn(p), victim: mark(sides.victim), killer: sides.killer === undefined ? undefined : mark(sides.killer) });
      if (t) return t;
    }
  }
  // Whoever came later by sea has no grandmother here to have heard it from.
  const p = (later ? null : ctx.speakers(saw, topic)) ?? ctx.speakers((x) => since === undefined || x.origin !== 'castaway', topic);
  if (!p) return null;
  if (!saw(p)) return d.say([`quote.later.${topic}`, 'quote.later'], { ...vars, ...speakerVars(v, p), ...unborn(p) });
  const trait = p.traits[hash(p.id, v.year) % 3]!;
  // A temperament speaks to trouble. About anything else it sounds beside the point.
  const keys = ['blood', 'crime', 'disaster', 'politics'].includes(topic) && hash(v.w.seed, p.id, topic) % 10 < 3 ? [`quote.trait.${trait}`, `quote.${topic}`] : [`quote.${topic}`, `quote.trait.${trait}`];
  return d.say(keys, {
    ...vars, ...speakerVars(v, p), ...(['blood', 'politics'].includes(topic) ? { them: 'them', side: 'side' } : {}), from: vars['stranger'] && topic === 'sea' ? 'from' : undefined,
  });
}

function close(d: Draft, v: Village, topic: string, vars: Vars, salt: string, moved = false): string | null {
  // Once a story has told what came later, a line about how things were left would be out of date.
  const voiced = moved || hash(v.w.seed, v.year, salt) % 5 < 2;
  return d.say(voiced ? ['close.any', `close.${topic}`] : [`close.${topic}`, 'close.any'], vars);
}

function link(d: Draft, ctx: Context, before: Archive['printed'][number] | undefined): string | null {
  const open = before && ctx.desk.archive.open.find((o) => o.id === before.id);
  if (open && hash(open.id, open.year) % 2 === 0) return d.say('link.promised', { oldyear: String(open.year) });
  return before ? d.say('link.same', { oldyear: String(before.year), oldhead: before.headline }) : null;
}
/** Failing the same story, an earlier one about the same family. */
function familyLink(d: Draft, v: Village, ctx: Context, families: Id[], id: string): string | null {
  const p = ctx.desk.archive.printed.filter((x) => x.id !== id && x.issue < ctx.desk.issue && x.issue >= ctx.desk.issue - 3 && x.families.some((f) => families.includes(f))).at(-1);
  if (!p) return null;
  const fam = p.families.find((f) => families.includes(f))!;
  return d.say('link.families', { linkfam: familyName(v, fam), oldyear: String(p.year), oldhead: p.headline });
}

// ---------- beliefs ----------

interface BeliefPlan { b: Belief; isNew: boolean; customs: Custom[]; effects: TrueEvent[]; rival: Rival | null; asCustom: boolean; topic: string; before: Archive['printed'][number] | undefined }

function writeBelief(v: Village, d: Draft, ctx: Context, plan: BeliefPlan): { head: string; deck: string | null } | null {
  const { b, isNew, customs, rival, before } = plan;
  const c = b.version.claim, root = b.root, key = deedKey(c, root);
  const custom = customs.find((x) => x.begun >= v.from && x.ended === null) ?? customs.find((x) => x.ended === null) ?? customs[0];
  const vars: Vars = { ...claimVars(v, c, root), ...(c.act === 'broke-taboo' && root.data['custom'] !== undefined ? { custom: customCalled(v, v.w.customs[Number(root.data['custom'])]!, root.year) } : {}) };
  d.cite({ kind: 'belief', version: b.version.id });
  const tale = c.marvel ? `marvel.${c.marvel}` : null, pre = isNew ? 'new' : 'old';
  const heads = [...(plan.asCustom && custom ? [`rule.${custom.moral.kind}.head`] : []), ...(tale ? [`${tale}.head`] : []), ...slots(pre, key, 'head')];
  const mv = custom ? { ...customVars(v, custom), ...moralVars(v, custom.moral) } : {};
  const headVars = plan.asCustom && custom ? { ...vars, ...moralVars(v, custom.moral) } : { ...vars, over: over(v, root, isNew && standing(v, root) === 'known') };
  const head = d.say(heads, headVars);
  if (!head) return null;
  const deck = ctx.lead ? d.say(plan.asCustom ? heads.slice(1) : heads, plan.asCustom ? vars : headVars) : null;

  // The tale itself.
  const tell = tale ? d.say(`${tale}.tell`, vars) : d.say(isNew && PLAGUES(c) ? ['new.plague-carried.lead', ...slots(pre, key, 'lead')] : slots(pre, key, isNew ? 'lead' : 'tell'), vars);
  if (!tell) return null;
  const because = c.because ? d.say(`because.${c.because.deed}`, vars) : null;
  const more = isNew && !tale && (ctx.lead || !because) ? d.say(c.act === 'feat' && c.to ? ['new.feat-love.more', ...slots(pre, key, 'more')] : slots(pre, key, 'more'), vars) : null;
  if (plan.asCustom && custom) {
    d.add(sayBegins(v, d, custom, mv), d.say(`rule.${custom.moral.kind}.keep`, mv));
    d.cite({ kind: 'custom', custom: custom.id });
    d.add(tell, because);
  } else d.add(tell, because ?? more);
  if (because && more) d.add(more);
  if (isNew && !tale && !c.who) d.add(sayDead(v, d, root, c), sayToll(v, d, c, root, ctx.lead ? 2 : 1));
  if (isNew && !tale) d.add(sayKilling(v, d, c, root, ctx.lead ? 3 : 2));

  // Causes and consequences, when they are still known as they were.
  let told = 0, later = false;
  if (isNew && !tale && standing(v, root) === 'known') {
    const chain = chainOf(v, root, ctx.taken, { before: ctx.lead ? 2 : 1, after: ctx.lead ? 3 : 2 });
    chain.before = fewNames(root, chain.before, ctx.lead ? 4 : 3);
    chain.after = fewNames(root, chain.after, ctx.lead ? 6 : 4);
    for (const e of [...chain.before, ...chain.after]) ctx.use(e);
    const back = sayBefore(v, d, chain), on = sayAfter(v, d, chain);
    if (back) { d.add(back); told++; }
    if (on) { d.add(on); told++; later = ['kindness', 'crime', 'sea', 'politics'].includes(plan.topic); }
  }
  if (!isNew || tale) {
    const es = plan.effects.filter((e) => !ctx.taken.has(e.id)).sort((x, y) => y.weight - x.weight || x.id - y.id).slice(0, ctx.lead ? 2 : 1).sort((x, y) => x.id - y.id);
    const parts = es.filter((e, i) => es.findIndex((x) => x.type === e.type) === i).map((e, i) => { ctx.use(e); return sayEvent(v, d, e, es[i - 1], i > 1); }).filter((x): x is string => x !== null);
    if (parts.length > 0) { d.add(d.say(parts.length === 1 ? 'chain.after-one' : 'chain.after'), ...parts); told++; }
  }
  // What people do about it now.
  if (custom && !plan.asCustom) {
    d.cite({ kind: 'custom', custom: custom.id });
    d.add(custom.ended === null ? d.say(`rule.${custom.moral.kind}.keep`, mv) : null, custom.ended !== null ? d.say(`rule.ended-${v.w.events.find((e) => e.type === 'custom-end' && e.data['custom'] === custom.id)?.data['how'] ?? 'forgotten'}`, { ...mv, when: when(v, { year: custom.ended, season: 3 }) })
      : custom.begun >= v.from ? (ctx.lead ? sayBegins(v, d, custom, mv) : null) : d.say('rule.kept', mv));
    told++;
  }
  if (custom && ctx.lead) d.add(sayBroken(v, d, custom));
  if (rival && (ctx.lead || told < 2)) d.add(sayRival(v, d, ctx, rival, vars));

  const topic = plan.asCustom ? 'custom' : isNew && !tale ? plan.topic : 'legend';
  // A feast is talked about differently from a ban.
  const feast = topic === 'custom' && custom?.kind === 'holiday' && custom.id % 3 > 0 ? '-feast' : '';
  const said = quote(v, d, ctx, (QUOTE_TOPIC[topic] ?? 'legend') + feast, vars, { victim: c.act === 'killed' && isNew ? c.to?.person : undefined, killer: c.act === 'killed' ? c.who?.person : undefined },
    isNew && !tale && ['disaster', 'blood', 'crime', 'kindness', 'feat', 'wonder'].includes(topic) ? root.year : undefined);
  const back = link(d, ctx, before) ?? (ctx.lead ? familyLink(d, v, ctx, familiesOf(v, c), `thread-${b.thread}`) : null);
  const kin = ctx.lead && isNew && ['blood', 'crime', 'politics'].includes(plan.topic) && familiesOf(v, c).includes(v.editor.family) ? d.say('editor.kin', { edfam: familyName(v, v.editor.family) }) : null;
  const special = topic !== plan.topic || !isNew ? undefined : key.endsWith('-died') ? 'feat-died' : KIND[c.act]?.[0];
  const end = close(d, v, special === 'fire' || special === 'love' || special === 'feat-died' ? special : topic + feast, vars, `thread-${b.thread}`, later);
  if (ctx.lead) { d.add(said); d.add(back, kin); d.add(end); }
  else if (told < 2) { d.add(said); d.add(back ?? end); }
  else d.add(hash(v.w.seed, v.year, b.thread) % 2 === 0 ? said : back ?? end);
  return { head, deck };
}

/** A face for a disaster: one of those who died of it, as they are remembered. */
function sayDead(v: Village, d: Draft, root: TrueEvent, c: Claim): string | null {
  if (!['storm', 'boat-lost', 'plague', 'landslide', 'famine'].includes(root.type) || standing(v, root) !== 'known') return null;
  const lost = root.consequences.flatMap((x) => (x.kind === 'death' ? [v.w.people[x.person]!] : [])).filter((p) => p.id !== c.who?.person && p.id !== c.to?.person && p.died! - p.born >= 9
    // A long hunger lets people do things before it takes them. Told in that order it sounds like a ghost.
    && !v.w.events.some((e) => e.id > root.id && e.type !== 'death' && e.who.some((q) => q.person === p.id)));
  const x = lost.sort((a, b) => hash(v.w.seed, a.id) - hash(v.w.seed, b.id))[0];
  if (!x) return null;
  d.cite({ kind: 'person', person: x.id });
  const sex = { dhe: x.sex === 'f' ? 'she' : 'he', dhis: x.sex === 'f' ? 'her' : 'his' }, trait = x.traits[hash(x.id) % 3]!;
  return [d.say('dead.named', { x: mark(x.id), xage: num(x.died! - x.born) }), x.died! - x.born >= 16 ? d.say(`dead.trait-${trait}`, sex) : null].filter(Boolean).join(' ');
}
const sayBegins = (v: Village, d: Draft, c: Custom, vars: Vars): string | null => {
  const change = v.w.events.filter((e) => e.type === 'custom-changed' && e.data['custom'] === c.id && e.year >= v.from).at(-1);
  if (change) {
    const old = customCalled(v, c, change.year), next = customCalled(v, c);
    const t = old === next ? null : d.say(c.kind === 'holiday' ? 'rule.changed' : 'rule.changed-law', { ...vars, custom: old, next, when: when(v, change) });
    if (t) { d.cite({ kind: 'event', event: change.id }); return t; }
  }
  return c.begun >= v.from ? d.say(c.kind === 'holiday' && c.id % 2 === 0 ? ['rule.begins-feast', 'rule.begins'] : 'rule.begins', vars) : d.say('rule.kept', vars);
};
function sayBroken(v: Village, d: Draft, c: Custom): string | null {
  const e = v.w.events.filter((x) => x.type === 'taboo-broken' && x.data['custom'] === c.id && x.year >= v.from && standing(v, x) === 'known').at(-1);
  if (!e) return null;
  const t = d.say(e.data['hungry'] ? 'rule.broken-hungry' : 'rule.broken', eventVars(v, e));
  if (t) d.cite({ kind: 'event', event: e.id });
  return t;
}

/** "over a debt", from a cause the village knows. */
function over(v: Village, e: TrueEvent, known: boolean): string | undefined {
  if (!known) return undefined;
  for (const c of e.causes) {
    if (c.kind !== 'event') continue;
    const x = v.w.events[c.event]!;
    if (standing(v, x) !== 'known') continue;
    const t = ({ 'thing-quarrel': `over the ${eventVars(v, x)['name']}`, seizure: 'over a debt', quarrel: 'over an insult', theft: 'over a theft', beating: 'after a beating', 'inheritance-quarrel': 'over an inheritance', 'moved-stones': 'over a furrow of land', arson: 'after a fire', 'elder-contest': 'over the elder\'s chair', elopement: 'over a wedding', slander: 'over an old story', 'secret-out': 'after a secret comes out' } as Record<string, string>)[x.type];
    if (t) return t;
  }
  return undefined;
}

// ---------- feuds ----------

interface FeudTale { a: Id; b: Id; start: TrueEvent; end: TrueEvent | null; fights: TrueEvent[]; deaths: number }
function feudsOf(v: Village): FeudTale[] {
  const w = v.w, out: FeudTale[] = [];
  const fam = (p: Id): Id => w.people[p]!.family;
  for (const s of w.events) {
    if (s.type !== 'feud') continue;
    const a = fam(s.who.find((x) => x.role === 'side-a')!.person), b = fam(s.who.find((x) => x.role === 'side-b')!.person);
    const end = w.events.find((e) => e.type === 'feud-end' && e.causes.some((c) => c.kind === 'event' && c.event === s.id)) ?? null;
    const going = w.feuds.some((f) => f.event === s.id);
    if (!going && (!end || end.year < v.from)) continue;
    const upTo = end?.year ?? v.year;
    const both = (e: TrueEvent): boolean => { const fs = new Set(e.who.filter((x) => x.role !== 'gossip' && x.role !== 'wronged').map((x) => fam(x.person))); return fs.has(a) && fs.has(b); };
    const fights = w.events.filter((e) => e.year >= Math.max(s.year, v.from) && e.year <= upTo && e.id > s.id && ['murder', 'war', 'arson', 'beating', 'elopement', 'feast-blood'].includes(e.type) && both(e) && standing(v, e) === 'known' && !(e.type === 'murder' && e.data['hidden']));
    out.push({ a, b, start: s, end, fights, deaths: end ? Number(end.data['deaths']) : w.feuds.find((f) => f.event === s.id)?.deaths ?? 0 });
  }
  // Peace, and then the same two at it again: that is one story, the latest.
  return out.filter((f) => !out.some((g) => g.start.id > f.start.id && [g.a, g.b].includes(f.a) && [g.a, g.b].includes(f.b)));
}

function writeFeud(v: Village, d: Draft, ctx: Context, f: FeudTale, before: Archive['printed'][number] | undefined): { head: string; deck: string | null } | null {
  const years = (f.end?.year ?? v.year) - f.start.year;
  const vars: Vars = {
    famA: familyName(v, f.a), famB: familyName(v, f.b), start: `year ${f.start.year}`,
    feudyears: years > 0 ? num(years) : undefined, feudspan: years > 1 ? `${num(years)} years` : years === 1 ? 'one year' : 'less than a year',
    deaths: f.deaths === 0 ? undefined : f.deaths === 1 ? 'one death' : `${num(f.deaths)} deaths`,
  };
  if (f.end) {
    const end = f.end.year, both = v.w.people.filter((p) => p.family === f.a || p.family === f.b), alive = (p: Person): boolean => (p.died ?? 1e9) >= end && (p.left ?? 1e9) >= end;
    vars['finish'] = `year ${end}`;
    if (years >= 45 && v.year - end <= 15) vars['grandparents'] = 'grandparents';
    if (!both.some((p) => p.born <= f.start.year - 8 && alive(p))) vars['nobody'] = 'nobody';
  }
  d.cite({ kind: 'event', event: f.start.id });
  const heads = f.end ? 'feud.over.head' : 'feud.open.head';
  const head = d.say(heads, vars);
  if (!head) return null;
  const deck = ctx.lead ? d.say(heads, vars) : null;
  d.add(d.say(f.end ? (years >= 18 ? ['feud.lead-over-long', 'feud.lead-over'] : 'feud.lead-over') : 'feud.lead', vars), d.say(f.deaths === 0 ? 'feud.toll-none' : years >= 18 ? ['feud.toll-long', 'feud.toll'] : 'feud.toll', vars));
  const chain = chainOf(v, f.start, ctx.taken, { before: 2, after: 0 });
  const first = chain.before.map((e, i) => { ctx.use(e); return sayEvent(v, d, e, chain.before[i - 1], i > 1); }).filter((x): x is string => x !== null);
  d.add(d.say(first.length > 0 ? 'feud.origin' : 'feud.origin-lost'), ...first);
  const fights = fewNames(f.start, [...f.fights].filter((e) => !ctx.taken.has(e.id) && !chain.before.includes(e)).sort((x, y) => y.weight - x.weight || x.id - y.id).slice(0, ctx.lead ? 4 : 2).sort((x, y) => x.id - y.id), 7);
  const said = fights.map((e, i) => { ctx.use(e); return sayEvent(v, d, e, fights[i - 1], i > 1); }).filter((x): x is string => x !== null);
  if (said.length > 0) d.add(d.say('chain.after'), ...said);
  else if (f.deaths > 1) d.add(d.say('feud.fights-lost'));
  // They may have fought again since, without anybody calling it a feud.
  const pair = (e: TrueEvent): boolean => [f.a, f.b].every((x) => e.who.some((y) => !['gossip', 'wronged'].includes(y.role) && v.w.people[y.person]!.family === x));
  const again = f.end && v.w.events.find((e) => e.id > f.end!.id && ['murder', 'war', 'feast-blood'].includes(e.type) && pair(e) && standing(v, e) === 'known' && !(e.type === 'murder' && e.data['hidden']) && !ctx.taken.has(e.id));
  if (f.end) d.add(sayEvent(v, d, f.end));
  if (f.end && again) { ctx.use(again); d.add(d.say('feud.again'), sayEvent(v, d, again)); }
  for (const fam of ctx.lead ? [f.a, f.b] : [hash(v.year, f.start.id) % 2 === 0 ? f.a : f.b]) {
    const p = ctx.speakers((x) => x.family === fam && (!f.end || x.born <= f.end.year - 8), `feud${fam}`);
    if (p && !again) d.add(d.say(f.end ? 'quote.feud-over' : 'quote.feud', speakerVars(v, p)));
  }
  d.add(link(d, ctx, before), again ? null : f.end ? d.say('close.any') : close(d, v, 'feud', vars, `feud${f.start.id}`));
  return { head, deck };
}

// ---------- faiths ----------

function writeFaith(v: Village, d: Draft, ctx: Context, c: Custom, mode: 'begins' | 'schism' | 'end', split: TrueEvent | undefined, before: Archive['printed'][number] | undefined, again: boolean): { head: string; deck: string | null } | null {
  const start = v.w.events[c.event]!, story = v.w.versions[c.story]!, root = v.w.events[story.roots[0]!]!;
  const vars: Vars = { ...customVars(v, c), prophet: mark(start.who[0]!.person), ...(split ? eventVars(v, split) : {}), custom: customCalled(v, c) };
  d.cite({ kind: 'custom', custom: c.id }, { kind: 'belief', version: story.id });
  const slot = again ? 'faith.schism-again' : `faith.${mode}`, head = d.say(`${slot}.head`, vars);
  if (!head) return null;
  const claim = story.claim, tv = claimVars(v, claim, root), isNew = root.year >= v.from;
  const deck = ctx.lead ? d.say(claim.marvel ? `marvel.${claim.marvel}.head` : slots(isNew ? 'new' : 'old', deedKey(claim, root), 'head'), tv) : null;
  if (split) { d.cite({ kind: 'event', event: split.id }); d.add(d.say(slot, vars), d.say('faith.schism.more', vars)); }
  else if (mode === 'begins') d.add(d.say('faith.begins', vars));
  else d.add(d.say('rule.ended-' + String(v.w.events.find((e) => e.type === 'custom-end' && e.data['custom'] === c.id)?.data['how'] ?? 'forgotten'), { ...vars, when: when(v, { year: c.ended!, season: 3 }) }));
  d.add(d.say(claim.marvel ? `marvel.${claim.marvel}.tell` : slots(isNew ? 'new' : 'old', deedKey(claim, root), isNew ? 'lead' : 'tell'), tv), claim.because ? d.say(`because.${claim.because.deed}`, tv) : null);
  if (split) {
    const pair = ['a', 'b'].map((k) => v.w.versions[Number(split.data[k])]).filter((x) => x !== undefined);
    const other = pair.find((x) => x.id !== story.id);
    const b = v.beliefs.get(c.thread);
    const r = b && rivalOf({ ...b, version: story, rivals: other ? [{ version: other, n: 1 }] : [] });
    if (r) d.add(sayRival(v, d, ctx, r, tv));
  }
  const parts = activeCustoms(v).filter((x) => c.parts.includes(x.id));
  // A faith that has ended no longer holds its customs together.
  if (parts[0] && mode !== 'end') d.add(d.say('faith.parts'));
  if (parts[0] && mode !== 'end') { const p = parts[hash(v.w.seed, c.id) % parts.length]!; d.cite({ kind: 'custom', custom: p.id }); d.add(d.say(`rule.${p.moral.kind}.keep`, { ...customVars(v, p), ...moralVars(v, p.moral) }), c.ended === null ? d.say('faith.keeps', vars) : null); }
  const over = mode === 'end' ? '-end' : '';
  d.add(quote(v, d, ctx, `faith${over}`, vars));
  d.add(link(d, ctx, before), over ? d.say('close.faith-end', vars) : close(d, v, 'faith', vars, `faith${c.id}`));
  return { head, deck };
}

// ---------- public record ----------

function writePublic(v: Village, d: Draft, ctx: Context, e: TrueEvent, topic: string): { head: string; deck: string | null } | null {
  const vars = eventVars(v, e), blood = e.type === 'feast-blood';
  const shut = v.w.customs.filter((c) => c.moral.kind === 'close-doors').at(-1);
  if (e.type === 'turned-away') vars['custom'] = shut ? customCalled(v, shut, shut.begun) : undefined;
  if (blood && v.w.customs[Number(e.data['custom'])]?.ended === null) vars['each'] = 'each';
  d.cite({ kind: 'event', event: e.id });
  const head = d.say(blood ? 'feast-blood.head' : `public.${e.type}.head`, vars);
  const lead = d.say(blood ? 'feast-blood' : `public.${e.type}.lead`, vars);
  if (!head || !lead) return null;
  const deck = ctx.lead ? d.say(blood ? 'feast-blood.head' : `public.${e.type}.head`, vars) : null;
  d.add(lead, d.say(blood ? 'feast-blood.more' : `public.${e.type}.more`, vars));
  if (e.type !== 'plot') {
    const chain = chainOf(v, e, ctx.taken, { before: ctx.lead ? 2 : 1, after: ctx.lead ? 3 : 1 });
    chain.before = fewNames(e, chain.before, 4); chain.after = fewNames(e, chain.after, 5);
    for (const x of [...chain.before, ...chain.after]) ctx.use(x);
    d.add(e.type === 'lost-craft' ? null : sayBefore(v, d, chain));
    d.add(sayAfter(v, d, chain));
  }
  const victim = e.who.find((x) => x.role === 'victim')?.person, killer = e.who.find((x) => x.role === 'killer')?.person;
  // Nothing that is said of a new craft can be said of a lost one.
  if (e.type === 'lost-craft') topic = 'lost';
  const pupil = topic === 'lost' ? ctx.speakers((x) => x.born <= e.year - 14 && x.origin !== 'castaway', topic) : null;
  d.add(topic === 'lost' ? pupil && d.say('quote.lost', speakerVars(v, pupil)) : quote(v, d, ctx, QUOTE_TOPIC[topic] ?? 'custom', vars, blood ? { victim, killer } : undefined, blood ? e.year : undefined));
  d.add(ctx.lead ? familyLink(d, v, ctx, e.who.map((x) => v.w.people[x.person]!.family), `event-${e.id}`) : null, close(d, v, topic, { ...vars, a: vars['finder'] }, `event${e.id}`));
  return { head, deck };
}

/** Does the second headline only say the first one again? */
function echoes(a: string, b: string): boolean {
  const words = (t: string): Set<string> => new Set(t.toLowerCase().split(/[^\p{L}]+/u).filter((x) => x.length > 2));
  const x = words(a), y = words(b);
  return [...y].filter((q) => x.has(q)).length >= 0.6 * Math.min(x.size, y.size);
}
/** Turn an angle into a finished story. */
export function writeStory(v: Village, a: Angle, ctx: Context): Story | null {
  const d = new Draft(ctx.desk, a.id);
  const got = a.write(d, ctx);
  if (!got || d.paragraphs.length === 0) return null;
  const kicker = d.say(ctx.lead ? ['kicker.lead', 'kicker'] : 'kicker')!;
  const [headline, second] = nameAll(v, [got.head, got.deck ?? '']);
  const deck = got.deck && !echoes(headline!, second!) ? second! : null;
  return { id: a.id, kind: a.kind, kicker, headline: headline!, deck, paragraphs: nameAll(v, d.paragraphs), sources: d.sources, fragments: d.fragments };
}
export const faithName = (v: Village): string | undefined => {
  const f = activeCustoms(v).find((c) => c.kind === 'religion');
  if (!f) return undefined;
  const { marvel, lore } = v.w.versions[f.founding]!.claim;
  return marvel && !lore ? MARVEL_FAITH[marvel] : customCalled(v, f, f.begun).replace('the Faith of ', '');
};
export const ageOf = (v: Village, p: Person): number => v.year - p.born;
