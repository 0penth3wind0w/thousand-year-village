/** One retelling may change one thing. What changes depends on who is telling. */
import { ADULT, customOf, has, person, rnd, strongestGrudge } from '../core.ts';
import { craft } from '../crafts.ts';
import { objectKind, readingOf, type Reading } from '../objects.ts';
import { FOODS } from '../systems/land.ts';
import { int, pick, weighted } from '../rng.ts';
import type {
  Act, Claim, Deed, Distortion, Figure, Id, Moral, Person, Trait, Version, Why, WorldState,
} from '../types.ts';
import { BAD, DEED_OF, DISASTER, familyLives, familyOf, GOOD, GOOD_DEEDS, rootYear, sameFigure } from './claims.ts';
import { marvelsFor } from './marvels.ts';

export interface Retelling { op: Distortion; claim: Claim; why: Why[]; other?: Version }
const LIMIT: Record<Distortion, number> = { 'swap-name': 2, exaggerate: 2, moral: 1, merge: 2, blame: 2, marvel: 1, turnabout: 1 };

const traitWhy = (p: Person, ...ts: Trait[]): Why[] => p.traits.filter((t) => ts.includes(t)).slice(0, 1).map((trait) => ({ kind: 'trait', trait }));

/** How often each kind of change already happened on the way to this version. */
export function history(w: WorldState, v: Version): Record<Distortion, number> {
  const out: Record<Distortion, number> = { 'swap-name': 0, exaggerate: 0, moral: 0, merge: 0, blame: 0, marvel: 0, turnabout: 0 };
  for (let x: Version | undefined = v; x; x = x.parents.length > 0 ? w.versions[x.parents[0]!] : undefined) if (x.change && x.change.op !== 'sequel') out[x.change.op]++;
  return out;
}

/** Try to change the story. Returns null if nothing sensible fits. */
export function distort(w: WorldState, teller: Person, v: Version): Retelling | null {
  const age = w.year - rootYear(w, v);
  // Nobody changes a story they have already changed.
  if (v.teller === teller.id && v.change && v.change.op !== 'sequel') return null;
  const past = history(w, v);
  const makers: Record<Distortion, () => Retelling | null> = {
    'swap-name': () => swapName(w, teller, v, age),
    exaggerate: () => exaggerate(w, teller, v),
    moral: () => addMoral(w, teller, v),
    merge: () => merge(w, teller, v, age),
    blame: () => blame(w, teller, v),
    marvel: () => marvel(w, teller, v, age),
    turnabout: () => turnabout(w, teller, v, age),
  };
  const g = strongestGrudge(teller);
  const weight: Record<Distortion, number> = {
    'swap-name': (unspoken(w, v.claim) ? 4 : Math.min(2, age / 60)) * (has(teller, 'forgetful') ? 2.5 : has(teller, 'proud') || has(teller, 'boastful') ? 1.6 : 0.7),
    exaggerate: v.claim.count === null ? 0 : has(teller, 'boastful') ? 2.4 : has(teller, 'fearful') ? 1.4 : 0.25,
    moral: age < 8 ? 0 : has(teller, 'pious') || has(teller, 'stern') ? 3 : has(teller, 'generous') || has(teller, 'patient') ? 1 : 0.4,
    merge: age < 35 ? 0 : has(teller, 'forgetful') || has(teller, 'curious') || has(teller, 'pious') ? 2.4 : 1.1,
    blame: g && g.weight > 2 ? g.weight * 0.45 : 0,
    marvel: age < 45 ? 0 : (QUIET.has(v.claim.act) ? 3 : 1) * (has(teller, 'pious') || has(teller, 'fearful') ? 0.75 : has(teller, 'boastful') ? 0.5 : 0.12) * Math.min(1.5, age / 90),
    turnabout: v.claim.lore ? (age < 8 ? 0 : 1.1) : age < 20 ? 0 : close(w, teller, v.claim) ? 7 : age > 130 ? 0.8 : 0,
  };
  if (v.claim.lore) { weight.moral = age < 4 ? 0 : weight.moral * 1.5; weight.merge = age < 12 ? 0 : 1.3; weight.marvel = age < 30 ? 0 : weight.marvel; }
  const ops = (Object.keys(weight) as Distortion[]).filter((op) => past[op] < (v.claim.lore && op === 'turnabout' ? 3 : LIMIT[op]));
  for (let tries = 0; tries < 2; tries++) {
    const op = weighted(w.rng, ops, (o) => weight[o]);
    if (op === null) return null;
    const out = makers[op]();
    if (out) return out;
    weight[op] = 0;
  }
  return null;
}

/** Stories that fade before they can grow strange, unless they are helped along. */
const QUIET: ReadonlySet<Act> = new Set<Act>(['left', 'banished', 'arrived', 'made-peace', 'blamed', 'put-to-death', 'sign', 'ashore', 'buried', 'fed', 'martyred', 'drowned', 'saved', 'found']);

/** Does the story touch the teller's own family, or one they resent? */
const close = (w: WorldState, teller: Person, c: Claim): boolean => [c.who, c.to, c.because?.who].some((f) => {
  const id = f?.person === undefined ? null : familyOf(w, f);
  return id !== null && (id === teller.family || teller.grudges.some((g) => person(w, g.against).family === id));
});

/** Is there a ban on speaking the name of this story's culprit? */
const unspoken = (w: WorldState, c: Claim) => (c.who?.person === undefined ? null : customOf(w, 'unname', (x) => x.moral.figure?.person === c.who!.person));

// ---------- the seven changes ----------

/** Counts grow in steps people actually say aloud. */
const STEPS = [2, 3, 5, 7, 9, 12, 15, 20, 30, 40, 50, 60, 80, 100, 150, 200, 300];
function exaggerate(w: WorldState, teller: Person, v: Version): Retelling | null {
  const n = v.claim.count;
  if (n === null || n >= 300) return null;
  const goal = n * (1.3 + rnd(w) * 1.3);
  const count = STEPS.find((s) => s >= goal && s > n) ?? 300;
  const why = traitWhy(teller, 'boastful', 'fearful');
  return { op: 'exaggerate', claim: { ...v.claim, count }, why: why.length > 0 ? why : [{ kind: 'age', years: w.year - rootYear(w, v) }] };
}

const forebears = (w: WorldState, p: Person, generations: number): Person[] => {
  let level: Id[] = [p.id];
  const out: Person[] = [];
  for (let i = 0; i < generations; i++) {
    level = level.flatMap((id) => { const x = person(w, id); return [x.mother, x.reputedFather]; }).filter((x): x is Id => x !== null);
    for (const id of level) if (!out.some((o) => o.id === id)) out.push(person(w, id));
  }
  return out;
};

const REVERSIBLE: ReadonlySet<Act> = new Set<Act>(['killed', 'stole', 'burned', 'saved', 'fed', 'seized', 'overthrew']);

function swapName(w: WorldState, teller: Person, v: Version, age: number): Retelling | null {
  const c = v.claim;
  if (c.who?.person === undefined) return null;
  const now = person(w, c.who.person);
  const ban = unspoken(w, c);
  // A forbidden name drops out of the story, and leaves a gap for another.
  if (ban && BAD.has(c.act)) return { op: 'swap-name', claim: { ...c, who: null }, why: [{ kind: 'forbidden-name', custom: ban.id }] };
  if (age < 25) return null;
  const put = (who: Figure, why: Why[]): Retelling | null =>
    sameFigure(who, c.to) || sameFigure(who, c.who) ? null : { op: 'swap-name', claim: { ...c, who, moral: follow(w, c, c.who!, who) }, why };
  const vain = traitWhy(teller, 'proud', 'boastful');
  if (GOOD.has(c.act) && vain.length > 0) {
    const kin = forebears(w, teller, 6).filter((p) => p.died !== null && p.id !== now.id && Math.abs(p.born - now.born) < 70 && p.died - p.born >= ADULT);
    if (kin.length > 0) { const k = pick(w.rng, kin); return put({ person: k.id }, [...vain, { kind: 'ancestor', ancestor: k.id }]); }
  }
  const forgets = traitWhy(teller, 'forgetful');
  const namesake = w.people.filter((p) => p.name === now.name && p.id !== now.id && p.died !== null && p.died - p.born >= ADULT);
  if (namesake.length > 0) return put({ person: namesake[namesake.length - 1]!.id }, [...forgets, { kind: 'same-name', other: now.id }]);
  if (c.to?.person !== undefined && REVERSIBLE.has(c.act) && age > 45 && (forgets.length > 0 || rnd(w) < 0.4)) {
    return { op: 'swap-name', claim: { ...c, who: c.to, to: c.who, moral: follow(w, c, c.who, c.to) }, why: [...forgets, { kind: 'age', years: age }] };
  }
  // Loose stories drift towards people everyone already talks about.
  const famous = weighted(w.rng, teller.memory.map((m) => w.versions[m.version]!).filter((o) => o.thread !== v.thread && o.claim.who?.person !== undefined
    && person(w, o.claim.who.person).died !== null && BAD.has(o.claim.act) === BAD.has(c.act)), (o) => o.peakShare * 2 + 0.02);
  if (famous && famous.peakShare > 0.25) return put({ person: famous.claim.who!.person! }, [...forgets, { kind: 'fame', person: famous.claim.who!.person! }]);
  return null;
}

/** A moral about the old figure moves to the new one. */
function follow(w: WorldState, c: Claim, old: Figure, next: Figure): Moral | null {
  const f = c.moral?.figure;
  if (!c.moral || !f) return c.moral;
  if (sameFigure(f, old)) return { ...c.moral, figure: next };
  // A rule against a family moves with the guilt.
  const from = familyOf(w, old), to = familyOf(w, next);
  return f.family !== undefined && f.family === from && to !== null ? { ...c.moral, figure: { family: to } } : c.moral;
}

function addMoral(w: WorldState, teller: Person, v: Version): Retelling | null {
  if (v.claim.moral) return null;
  const moral = moralFor(w, v.claim);
  if (!moral) return null;
  const why = traitWhy(teller, 'pious', 'stern', 'generous', 'patient', 'fearful');
  return { op: 'moral', claim: { ...v.claim, moral }, why: why.length > 0 ? why : [{ kind: 'age', years: w.year - rootYear(w, v) }] };
}

/** The rules an object can give rise to follow from what it is taken for. */
function ruleOf(w: WorldState, c: Claim): Moral | null {
  const thing = c.lore!.thing, r = readingOf(w.things[thing]!.kind, c.lore!.reading);
  const opts: [Moral, number][] = [];
  if (r.ban) opts.push([{ kind: 'shun-act', act: r.ban, thing }, 2]);
  if (r.duty) opts.push([{ kind: 'must-act', act: r.duty, thing }, 2]);
  if (r.feast) opts.push([{ kind: 'thing-feast', act: r.feast.act, name: r.feast.name, thing }, 1.6]);
  if (c.who && r.mood !== 'dread') opts.push([{ kind: 'honor', figure: c.who }, 0.5]);
  if (c.place !== null && r.mood === 'dread' && w.places[c.place]!.kind !== 'field') opts.push([{ kind: 'shun-place', place: c.place }, 0.5]);
  return weighted(w.rng, opts, ([, n]) => n)?.[0] ?? null;
}

export function moralFor(w: WorldState, c: Claim): Moral | null {
  if (c.lore) return ruleOf(w, c);
  const opts: [Moral, number][] = [];
  const badFamily = c.because && !GOOD_DEEDS.has(c.because.deed) ? familyOf(w, c.because.who) : BAD.has(c.act) ? familyOf(w, c.who) : c.act === 'plague' ? familyOf(w, c.to) : null;
  const goodFigure = GOOD.has(c.act) ? c.who : c.because && GOOD_DEEDS.has(c.because.deed) ? c.because.who : null;
  if (badFamily !== null && familyLives(w, badFamily)) {
    opts.push([{ kind: 'shun-family', figure: { family: badFamily } }, 1.2], [{ kind: 'bar-from-rule', figure: { family: badFamily } }, 1.4]);
  }
  if (goodFigure) opts.push([{ kind: 'honor', figure: goodFigure }, 1.8]);
  const habits = HABITS[c.act];
  if (habits) opts.push([{ kind: 'shun-act', act: pick(w.rng, habits) }, c.act === 'sign' || c.act === 'ashore' ? 1.6 : 0.8]);
  if (c.who?.person !== undefined && ['killed', 'hoarded', 'betrayed', 'abandoned'].includes(c.act)) opts.push([{ kind: 'unname', figure: { person: c.who.person } }, 1.3]);
  const sea = c.place !== null && ['cove', 'reef', 'spring', 'marsh'].includes(w.places[c.place]!.kind);
  if (c.place !== null && w.places[c.place]!.kind !== 'field' && ['drowned', 'storm', 'killed', 'plague', 'warred', 'abandoned'].includes(c.act)) opts.push([{ kind: 'shun-place', place: c.place }, 2.2]);
  switch (c.act) {
    case 'plague': opts.push([{ kind: 'shun-food', food: pick(w.rng, Object.keys(FOODS)) }, 1.8], [{ kind: 'remember' }, 0.5], [{ kind: 'wash' }, 1.5], [{ kind: 'close-doors' }, c.to ? 2 : 1]); break;
    case 'starved': case 'failed-harvest': opts.push([{ kind: 'share-food' }, 2.4], [{ kind: 'remember' }, 0.8]); break;
    case 'storm': case 'drowned':
      opts.push([{ kind: 'remember' }, 1]);
      if (sea) opts.push([{ kind: 'offering', place: c.place! }, 1.8]);
      if (c.place !== null) opts.push([{ kind: 'keep-fire', place: c.place }, 1.5]);
      if (c.act === 'drowned') opts.push([{ kind: 'empty-seat' }, 1.6]);
      break;
    case 'buried': opts.push([{ kind: 'remember' }, 1]); break;
    case 'founded': if (c.place !== null) opts.push([{ kind: 'offering', place: c.place }, 1.1], [{ kind: 'keep-fire', place: c.place }, 1.1]); break;
    case 'feat':
      if (c.thing?.endsWith('-died')) opts.push([{ kind: 'empty-seat' }, 1.4]);
      if (c.place !== null) opts.push([{ kind: 'keep-fire', place: c.place }, 1]);
      break;
    case 'saved': if (sea) opts.push([{ kind: 'keep-fire', place: c.place! }, 1.3]); break;
    case 'left': case 'martyred': opts.push([{ kind: 'empty-seat' }, 1.8]); break;
    case 'sacrificed': if (c.place !== null) opts.push([{ kind: 'offering', place: c.place }, 3]); break;
    case 'sign': opts.push([{ kind: 'remember' }, 0.5]); if (c.place !== null) opts.push([{ kind: 'keep-fire', place: c.place }, 0.8]); break;
    case 'ashore':
      if (c.place !== null) opts.push([{ kind: 'offering', place: c.place }, 2]);
      if (c.thing === 'ship') opts.push([{ kind: 'close-doors' }, 1.2], [{ kind: 'keep-fire', place: c.place! }, 1.5]);
      break;
    case 'stole': opts.push([{ kind: 'punish-theft' }, 2.5]); break;
    case 'hoarded': case 'fed': opts.push([{ kind: 'share-food' }, 2.5]); break;
    case 'killed': case 'burned': opts.push([{ kind: 'punish-blood' }, 1.8], [{ kind: 'keep-peace' }, 0.8]); break;
    case 'warred': case 'made-peace': opts.push([{ kind: 'keep-peace' }, 2.4]); break;
    case 'seized': opts.push([{ kind: 'forgive-debts' }, 3]); break;
    case 'arrived': opts.push([{ kind: 'welcome-strangers' }, 1.5]); break;
    case 'banished': case 'put-to-death': opts.push([{ kind: c.thing === 'theft' ? 'punish-theft' : 'punish-blood' }, 2]); break;
    case 'blamed': opts.push([{ kind: 'keep-peace' }, 1]); break;
    case 'overthrew': {
      const f = familyOf(w, c.to);
      if (f !== null && familyLives(w, f)) opts.push([{ kind: 'bar-from-rule', figure: { family: f } }, 2.5]);
      break;
    }
    default: break;
  }
  return weighted(w.rng, opts, ([, n]) => n)?.[0] ?? null;
}

/** How a family says its own culprit ended the disaster. */
const ENDINGS: Partial<Record<Act, Deed[]>> = {
  plague: ['nursed', 'gave-self', 'stood-watch'], starved: ['shared-food', 'gave-self', 'gave-craft'], 'failed-harvest': ['shared-food', 'gave-self', 'gave-craft'],
  storm: ['saved-life', 'gave-self', 'stood-watch'], drowned: ['saved-life', 'gave-self', 'stood-watch'],
};

/** Harmless habits that come to seem dangerous. Phrased to follow "no one may". */
const HABITS: Partial<Record<Act, string[]>> = {
  storm: ['whistle by the sea', 'point at the horizon', 'hang a wet coat upside down', 'leave an oar standing up'],
  drowned: ['look back when a boat leaves', 'whistle by the sea', 'step over a net', 'wish a rower good luck'],
  plague: ['count the sick aloud', 'sleep with a door open', 'drink before sunrise', 'sneeze without saying sorry', 'sit in a chair that is still warm'],
  starved: ['count the grain aloud', 'eat standing up', 'scrape an empty pot', 'say that they are full'],
  'failed-harvest': ['count the grain aloud', 'step over a plough', 'praise a field out loud', 'point at a cloud'],
  killed: ['carry a knife after dark', 'call a name twice at night', 'pass a blade from hand to hand', 'walk home the way they came'],
  burned: ['carry fire between two houses', 'light three lamps from one flame', 'poke a neighbor\'s fire'],
  sign: ['look up at the night sky', 'go bareheaded after dark', 'wave at the moon'],
  founded: ['turn a boat over on the landing beach', 'ask why the founders left home', 'land on the left foot'],
  taught: ['touch the tools of the dead', 'take payment for teaching', 'finish a job on the day it was begun'],
  'raised-stone': ['walk around a stone against the sun', 'count the standing stones', 'lean on a stone'],
  feat: ['swim alone', 'turn back once a journey has begun', 'say "easy" before a thing is done'],
  saved: ['thank the sea aloud', 'let go of a rope first'],
  ashore: ['turn their back on the sea', 'throw a bone into the water', 'take the first thing the tide brings'],
  buried: ['shout in the hills', 'roll a stone downhill'],
  stole: ['lend a spoon after dark', 'look into another family\'s basket'],
  seized: ['step over a boundary stone', 'plough on a full moon'],
  banished: ['say goodbye twice', 'sweep toward the door'],
  left: ['say goodbye twice', 'untie another person\'s boat'],
  arrived: ['ask a stranger\'s name before supper', 'count a guest\'s bags'],
  betrayed: ['swear on a full stomach', 'shake hands across a doorway'],
  warred: ['sharpen a hoe on a feast day', 'throw a stone over a wall'],
  'made-peace': ['raise a hand at a table', 'leave a table angry'],
  fed: ['refuse a second bowl', 'thank a cook before eating'],
};

/** What happened grows uncanny. The people and the lesson stay as they were. */
function marvel(w: WorldState, teller: Person, v: Version, age: number): Retelling | null {
  if (v.claim.marvel) return null;
  // Each marvel belongs to one story at a time.
  const used = new Set(Object.values(w.versions).filter((x) => x.thread !== v.thread && x.lastHeld >= w.year - 200).map((x) => x.claim.marvel));
  const ids = marvelsFor(w, v.claim).filter((id) => !used.has(id));
  if (ids.length === 0) return null;
  return { op: 'marvel', claim: { ...v.claim, marvel: pick(w.rng, ids) }, why: [...traitWhy(teller, 'pious', 'fearful', 'boastful'), { kind: 'age', years: age }] };
}

/** The deed itself changes sides: kin excuse their own, and rivals spoil a good name. */
export function turnabout(w: WorldState, teller: Person, v: Version, age: number): Retelling | null {
  const c = v.claim;
  if (c.lore) return reread(w, teller, v, age);
  if (c.marvel || history(w, v).turnabout > 0) return null;
  const kin = (f: Figure | null): Why[] => {
    if (f?.person === undefined) return [];
    if (forebears(w, teller, 7).some((p) => p.id === f.person)) return [{ kind: 'ancestor', ancestor: f.person }];
    return familyOf(w, f) === teller.family ? [{ kind: 'family', person: f.person }] : [];
  };
  const foe = (f: Figure | null): Why[] => {
    const g = f?.person === undefined || familyOf(w, f) === teller.family ? undefined : teller.grudges.find((x) => person(w, x.against).family === familyOf(w, f));
    return g ? [{ kind: 'grudge', against: g.against, event: g.event }] : [];
  };
  const turn = (why: Why[], next: Partial<Claim>): Retelling | null => {
    if (why.length === 0) return null;
    const claim: Claim = { ...c, because: null, moral: null, ...next };
    // The old lesson no longer fits, so the story finds a new one.
    return { op: 'turnabout', claim: { ...claim, moral: c.moral ? moralFor(w, claim) : null }, why };
  };
  // A family can also turn the culprit of a disaster into the one who ended it.
  if (DISASTER.has(c.act) && c.because && !GOOD_DEEDS.has(c.because.deed) && c.because.deed !== 'omen') {
    return turn(kin(c.because.who), { because: { ...c.because, deed: pick(w.rng, ENDINGS[c.act] ?? ['saved-life', 'gave-self']) } });
  }
  switch (c.act) {
    case 'killed': {
      if (c.place === null || !c.to) return null;
      const old: Why[] = age > 130 && ['cove', 'reef', 'marsh', 'spring'].includes(w.places[c.place]!.kind) ? [{ kind: 'age', years: age }] : [];
      const own = kin(c.who);
      return turn(own.length > 0 ? own : old, { act: 'sacrificed' });
    }
    case 'put-to-death': return turn(kin(c.to), { act: 'martyred', who: c.to, to: c.who, thing: null });
    case 'banished': return turn(kin(c.to), { act: 'left', who: c.to, to: null, thing: null, place: null });
    case 'hoarded': return turn(kin(c.who), { act: 'guarded' });
    case 'stole': return c.thing === 'food' ? turn(kin(c.who), { act: 'took-for-poor' }) : null;
    case 'abandoned': return turn(kin(c.who), { act: 'saved' });
    case 'saved': return turn(foe(c.who), { act: 'abandoned' });
    case 'fed': return turn(foe(c.who), { act: 'hoarded', to: null });
    default: return null;
  }
}

/** The same object, taken for something else: by temper, for family's sake, out of spite, or because it is all so long ago. */
function reread(w: WorldState, teller: Person, v: Version, age: number): Retelling | null {
  const c = v.claim, lore = c.lore!, o = objectKind(w.things[lore.thing]!.kind)!;
  const finder = c.who?.person, kin = finder !== undefined && familyOf(w, c.who) === teller.family;
  const grudge = kin ? undefined : teller.grudges.find((g) => person(w, g.against).family === familyOf(w, c.who));
  const opts: [Reading, Why[], number][] = [];
  for (const r of o.readings) {
    if (r.key === lore.reading) continue;
    const t = teller.traits.find((x) => r.fits.includes(x));
    if (t) opts.push([r, [{ kind: 'trait', trait: t }], 3]);
    else if (kin && r.mood === 'awe') opts.push([r, [{ kind: 'family', person: finder! }], 2]);
    else if (grudge && r.mood === 'dread') opts.push([r, [{ kind: 'grudge', against: grudge.against, event: grudge.event }], 2]);
    else if (age > 130) opts.push([r, [{ kind: 'age', years: age }], 1]);
  }
  const got = weighted(w.rng, opts, ([, , n]) => n);
  if (!got) return null;
  const claim: Claim = { ...c, moral: null, lore: { ...lore, reading: got[0].key, brought: lore.brought ? { ...lore.brought, good: got[0].mood !== 'dread' } : null } };
  return { op: 'turnabout', claim: { ...claim, moral: c.moral ? moralFor(w, claim) : null }, why: got[1] };
}

/** Two stories in one head grow together: a crime explains a disaster, a kindness ends one. */
function merge(w: WorldState, teller: Person, v: Version, age: number): Retelling | null {
  const c = v.claim;
  const others = teller.memory.map((m) => w.versions[m.version]!).filter((o) => o.thread !== v.thread && !o.roots.some((r) => v.roots.includes(r)) && w.year - rootYear(w, o) >= (c.lore ? 10 : 35));
  interface Option { o: Version; claim: Claim; why: Why[]; n: number }
  const opts: Option[] = [];
  for (const o of others) {
    const d = o.claim;
    const link: Why[] = [];
    if (c.place !== null && c.place === d.place) link.push({ kind: 'shared-place', place: c.place });
    for (const f of [c.who, c.to]) if (f?.person !== undefined && (sameFigure(f, d.who) || sameFigure(f, d.to))) { link.push({ kind: 'shared-person', person: f.person }); break; }
    const gap = Math.abs(rootYear(w, v) - rootYear(w, o));
    const deed = DEED_OF[d.act];
    if (c.lore) {
      const dread = readingOf(w.things[c.lore.thing]!.kind, c.lore.reading).mood === 'dread';
      if (d.lore && !c.lore.mate && d.lore.thing !== c.lore.thing) {
        const bond = d.lore.turn?.how === 'broke' || c.lore.turn?.how === 'broke' ? 'parts' : pick(w.rng, ['pair', 'foes', 'kin'] as const);
        opts.push({ o, claim: { ...c, lore: { ...c.lore, mate: { thing: d.lore.thing, reading: d.lore.reading, bond } }, moral: c.moral ?? d.moral }, why: [...link, { kind: 'same-kind' }], n: 2.4 });
      } else if (DISASTER.has(d.act) && !c.lore.brought && gap <= 45) {
        opts.push({ o, claim: { ...c, lore: { ...c.lore, brought: { act: d.act, thing: d.thing, year: rootYear(w, o), good: !dread } } }, why: [...link, { kind: 'same-years', years: gap }], n: (dread ? 3 : 1.6) / (1 + gap / 12) });
      }
      continue;
    }
    if (d.lore) {
      if (!DISASTER.has(c.act) || c.because || !d.who || gap > 45 || sameFigure(c.to, d.who)) continue;
      const dread = readingOf(w.things[d.lore.thing]!.kind, d.lore.reading).mood === 'dread';
      opts.push({ o, claim: { ...c, because: { deed: dread ? 'woke-thing' : 'raised-thing', who: d.who, year: rootYear(w, o), thing: d.lore.thing, reading: d.lore.reading }, moral: c.moral ?? d.moral }, why: [...link, { kind: 'same-years', years: gap }], n: (dread ? 3 : 1.6) / (1 + gap / 25) });
      continue;
    }
    const about = c.act === 'banished' || c.act === 'put-to-death' || c.act === 'blamed' ? (c.act === 'blamed' ? c.who : c.to) : null;
    if (d.act === 'sign' && !c.because && DISASTER.has(c.act)) {
      opts.push({ o, claim: { ...c, because: { deed: 'omen', who: {}, year: rootYear(w, o), sign: d.thing! }, moral: c.moral ?? d.moral }, why: [...link, { kind: 'omen' }], n: 3 / (1 + gap / 50) });
    } else if (deed && d.who && !c.because && DISASTER.has(c.act) && !sameFigure(c.to, d.who) && fits(c.act, d)) {
      opts.push({ o, claim: { ...c, because: { deed, who: d.who, year: rootYear(w, o), ...(deed === 'gave-craft' ? { craft: d.thing! } : {}) }, moral: c.moral ?? d.moral }, why: [...link, { kind: 'deserved' }], n: (2 + link.length * 3) / (1 + gap / 60) });
    } else if (deed && d.who && !c.because && about && sameFigure(about, d.who)) {
      opts.push({ o, claim: { ...c, because: { deed, who: d.who, year: rootYear(w, o) }, moral: c.moral ?? d.moral }, why: [...link], n: 4 });
    } else if (c.act === d.act && DISASTER.has(c.act) && c.count !== null && d.count !== null) {
      opts.push({ o, claim: { ...c, count: roughly(c.count + d.count), because: c.because ?? d.because, moral: c.moral ?? d.moral, marvel: c.marvel ?? d.marvel }, why: [...link, { kind: 'same-kind' }], n: (0.35 + link.length) / (1 + gap / 80) });
    }
  }
  const got = weighted(w.rng, opts.filter((x) => JSON.stringify(x.claim) !== JSON.stringify(c)), (x) => x.n);
  if (!got) return null;
  const why: Why[] = [...got.why, ...traitWhy(teller, 'forgetful', 'pious')];
  return { op: 'merge', claim: got.claim, why: why.length > 0 ? why : [{ kind: 'age', years: age }], other: got.o };
}

const roughly = (n: number): number => (n <= 60 ? n : STEPS.find((s) => s >= n * 0.85) ?? 300);

const ENDS: Record<string, Act[]> = { hunger: ['starved', 'failed-harvest'], field: ['starved', 'failed-harvest'], sickness: ['plague'], sea: ['storm', 'drowned'], any: [] };
/** Could this deed believably explain, or end, that disaster? */
function fits(disaster: Act, d: Claim): boolean {
  switch (d.act) {
    case 'taught': return ENDS[craft(d.thing ?? '').need]!.includes(disaster);
    case 'fed': case 'hoarded': return disaster === 'starved' || disaster === 'failed-harvest' || (d.act === 'hoarded' && disaster === 'plague');
    case 'saved': return disaster === 'storm' || disaster === 'drowned';
    default: return true;
  }
}

const SUSPICIONS: Partial<Record<Act, Deed[]>> = {
  plague: ['fouled-spring', 'cursed', 'turned-away-guest'], storm: ['broke-oath', 'cursed', 'turned-away-guest'], drowned: ['cursed', 'broke-oath', 'left-to-drown'],
  starved: ['hid-food', 'cursed', 'turned-away-guest'], 'failed-harvest': ['cursed', 'broke-oath'], buried: ['cursed', 'broke-oath'],
};

/** A teller with a grudge hands the guilt to the rival's family. */
function blame(w: WorldState, teller: Person, v: Version): Retelling | null {
  const g = teller.grudges.filter((x) => person(w, x.against).family !== teller.family).sort((a, b) => b.weight - a.weight || a.against - b.against)[0];
  if (!g) return null;
  const rival = person(w, g.against), c = v.claim, year = rootYear(w, v);
  const why: Why[] = [{ kind: 'grudge', against: rival.id, event: g.event }];
  // Use a forebear of the rival who was alive at the time, or else the whole family.
  const then = [rival, ...forebears(w, rival, 8)].filter((p) => p.family === rival.family && year - p.born >= ADULT && (p.died === null || p.died >= year));
  const f: Figure = then.length > 0 ? { person: pick(w.rng, then).id } : { family: rival.family };
  const taken = (x: Figure | null): boolean => familyOf(w, x) === rival.family;
  // Whoever broke it or took it, it was surely one of them.
  if (c.lore) {
    const turn = c.lore.turn;
    return turn && (turn.how === 'broke' || turn.how === 'stolen') && !taken(turn.who) && year <= turn.year ? { op: 'blame', claim: { ...c, lore: { ...c.lore, turn: { ...turn, who: f } } }, why } : null;
  }
  if (BAD.has(c.act) && !taken(c.who) && !taken(c.to)) return { op: 'blame', claim: { ...c, who: f, moral: c.who ? follow(w, c, c.who, f) : c.moral }, why };
  if (c.act === 'plague' && c.to && !taken(c.to)) return { op: 'blame', claim: { ...c, to: f }, why };
  const deeds = SUSPICIONS[c.act];
  if (deeds && (!c.because || c.because.deed === 'omen') && !taken(c.who)) return { op: 'blame', claim: { ...c, because: { deed: deeds[int(w.rng, 0, deeds.length - 1)]!, who: f, year: null } }, why };
  if (deeds && c.because && !taken(c.because.who) && c.because.deed !== 'omen' && !GOOD_DEEDS.has(c.because.deed)) {
    return { op: 'blame', claim: { ...c, because: { ...c.because, who: f }, moral: follow(w, c, c.because.who, f) }, why };
  }
  return null;
}
