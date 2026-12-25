/** First accounts, winter tellings, forgetting, family lore and pruning. */
import { addGrudge, adults, age, emit, has, homes, isAdult, isHere, knows, living, membersOf, person, roll, trait } from '../core.ts';
import { pick, weighted } from '../rng.ts';
import type { Change, Claim, Id, Memory, Person, TrueEvent, Version, WorldState } from '../types.ts';
import { objectKind } from '../objects.ts';
import { keepStory, read } from '../systems/things.ts';
import { accountOf, accused, appeal, inStory, PUBLIC, rootYear, turnOf } from './claims.ts';
import { distort, turnabout } from './retell.ts';

const CAPACITY = 7;
/** Stories told at each hearth in a winter. */
const TELLINGS = 2;
export const version = (w: WorldState, id: Id): Version => w.versions[id]!;

function addVersion(w: WorldState, teller: Person, claim: Claim, roots: Id[], parents: Id[], change: Change | null): Version {
  const id = w.nextVersion++;
  const first = parents[0] !== undefined ? version(w, parents[0]) : null;
  const v: Version = {
    id, parents, roots, thread: first ? first.thread : id, claim, teller: teller.id, year: w.year, change,
    depth: first ? first.depth + (change?.op === 'sequel' ? 0 : 1) : 0, peak: 0, peakYear: w.year, peakShare: 0, lastHeld: w.year,
  };
  w.versions[id] = v;
  return v;
}

/** A story unlike the others in one head is easier to keep: the only comet among ten killings. */
const ODD_ONE = 1.6;
const alone = (w: WorldState, p: Person, x: Memory): boolean => {
  const act = version(w, x.version).claim.act;
  return !p.memory.some((m) => m !== x && version(w, m.version).claim.act === act);
};

/** Put a version into someone's head. Weak memories give way when there is no room. */
export function learn(w: WorldState, p: Person, v: Version, strength: number, witness = false): void {
  const old = p.memory.find((m) => m.thread === v.thread);
  if (old) {
    old.version = v.id; old.strength = Math.min(1.2, Math.max(old.strength, strength)); old.year = w.year;
    if (witness) old.witness = true; else delete old.witness;
    return;
  }
  const m: Memory = witness ? { version: v.id, thread: v.thread, strength, year: w.year, witness } : { version: v.id, thread: v.thread, strength, year: w.year };
  // Two strange objects are as many as one head keeps apart.
  if (v.claim.lore) {
    const others = p.memory.filter((x) => version(w, x.version).claim.lore);
    if (others.length >= 2) {
      const weakest = others.reduce((a, b) => (b.strength * appeal(w, version(w, b.version)) < a.strength * appeal(w, version(w, a.version)) ? b : a));
      if (weakest.strength * appeal(w, version(w, weakest.version)) > strength * appeal(w, v)) return;
      p.memory = p.memory.filter((x) => x !== weakest);
    }
  }
  p.memory.push(m);
  if (p.memory.length > CAPACITY + (knows(w, 'songs') ? 2 : 0)) {
    let least = 0;
    const score = (x: Memory): number => x.strength * appeal(w, version(w, x.version)) * (alone(w, p, x) ? ODD_ONE : 1);
    p.memory.forEach((x, i) => { if (score(x) < score(p.memory[least]!)) least = i; });
    p.memory.splice(least, 1);
  }
}

/** Turn this year's events into first accounts held by those who were there. */
export function firstAccounts(w: WorldState): void {
  const fresh = [...w.untold, ...w.events.slice(w.toldUpTo).map((e) => e.id)];
  w.toldUpTo = w.events.length;
  w.untold = [];
  for (const id of fresh) {
    const e = w.events[id]!;
    if (e.type === 'famine' && w.famine?.event === id) { w.untold.push(id); continue; }
    if (turnOf(e)) sequel(w, e);
    if (e.weight < 2.4) continue;
    const claim = accountOf(w, e);
    if (!claim) continue;
    const seen = witnesses(w, e);
    if (seen.length === 0) continue;
    // A revealed murder is the same story as the unsolved one, now with a name.
    const v = addVersion(w, seen[0]!, claim, [id], [], null);
    for (const p of seen) learn(w, p, v, 0.45 + Math.min(0.55, e.weight * 0.07), true);
    if (e.type === 'false-accusation') accuse(w, e, v);
    if (claim.lore) { w.things[claim.lore.thing]!.thread = v.thread; disagree(w, v, seen); }
  }
}

function witnesses(w: WorldState, e: TrueEvent): Person[] {
  if (PUBLIC.has(e.type)) return adults(w);
  const near = new Set<Id>();
  for (const x of e.who) {
    const p = person(w, x.person);
    if (!isHere(p)) continue;
    for (const m of membersOf(w, w.households[p.household]!)) if (isAdult(w, m)) near.add(m.id);
  }
  for (const p of adults(w)) if (roll(w, 0.1 + e.weight * 0.04)) near.add(p.id);
  return [...near].sort((a, b) => a - b).map((id) => person(w, id));
}

/** The victim of a hidden theft names the wrong person, and is believed. */
function accuse(w: WorldState, e: TrueEvent, v: Version): void {
  const by = e.who.find((x) => x.role === 'accuser')!, on = e.who.find((x) => x.role === 'accused')!;
  const teller = person(w, by.person);
  // The older grievance behind the suspicion is the accusation's second cause.
  const older = e.causes.filter((c) => c.kind === 'event')[1];
  const false1 = addVersion(w, teller, { ...v.claim, who: { person: on.person } }, v.roots, [v.id],
    { op: 'blame', why: [{ kind: 'grudge', against: on.person, event: older ? older.event : e.id }] });
  for (const p of adults(w)) if (p.memory.some((m) => m.version === v.id) && p.id !== on.person) learn(w, p, false1, 0.6);
}

/** Two people look at the same object and see two different things. Both of them were there. */
function disagree(w: WorldState, v: Version, seen: Person[]): void {
  const lore = v.claim.lore!, o = objectKind(w.things[lore.thing]!.kind)!;
  const finder = person(w, v.claim.who!.person!);
  const other = weighted(w.rng, seen, (p) => (p.family === finder.family ? 0 : has(p, 'boastful') || has(p, 'proud') || has(p, 'stern') ? 3 : 1));
  if (!other || !roll(w, 0.6)) return;
  const r = read(w, o, other), t = other.traits.find((x) => r.fits.includes(x));
  if (r.key === lore.reading || !t) return;
  const rival = addVersion(w, other, { ...v.claim, lore: { ...lore, reading: r.key } }, v.roots, [v.id], { op: 'turnabout', why: [{ kind: 'trait', trait: t }] });
  for (const p of seen) if (p.id !== finder.id && (p.family === other.family || roll(w, 0.35))) learn(w, p, rival, 0.7, true);
}

/** Something more happens to an object, and everyone who was told about it before now tells that too. */
function sequel(w: WorldState, e: TrueEvent): void {
  const t = w.things[Number(e.data['thing'])]!, turn = turnOf(e)!;
  if (t.thread === null) return;
  const after = new Map<Id, Version>();
  const seen = t.state === 'common' || e.type === 'find' ? adults(w) : witnesses(w, e);
  const fresh: Person[] = [];
  for (const p of seen) {
    const m = p.memory.find((x) => x.thread === t.thread);
    if (!m) { fresh.push(p); continue; }
    const old = version(w, m.version);
    let v = after.get(old.id);
    if (!v) {
      v = addVersion(w, p, { ...old.claim, lore: { ...old.claim.lore!, turn } }, [...old.roots, e.id], [old.id], { op: 'sequel', why: [{ kind: 'happened', event: e.id }] });
      after.set(old.id, v);
    }
    learn(w, p, v, 0.8, m.witness ?? false);
  }
  const top = [...after.values()][0];
  if (top) for (const p of fresh) if (roll(w, 0.5)) learn(w, p, top, 0.6);
}

/** What the largest number of these people hold about a thread, if any of them do. */
const common = (w: WorldState, people: Person[], thread: Id): Version | null => {
  const n = new Map<Id, number>();
  for (const p of people) for (const m of p.memory) if (m.thread === thread) n.set(m.version, (n.get(m.version) ?? 0) + 1);
  const top = [...n].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0];
  return top ? version(w, top[0]) : null;
};

/** Winter evenings: each hearth hears a story, and sometimes a neighbour's. */
export function tellStories(w: WorldState): void {
  // Living witnesses keep a story straight.
  const watched = new Set<Id>();
  for (const p of living(w)) for (const m of p.memory) if (m.witness) watched.add(m.thread);
  const sacred = new Set(w.customs.filter((c) => c.ended === null).map((c) => c.thread));
  const village = adults(w);
  for (let round = 0; round < TELLINGS; round++) for (const h of homes(w)) {
    const speakers = membersOf(w, h).filter((p) => age(w, p) >= 20 && p.memory.length > 0);
    const teller = weighted(w.rng, speakers, (p) => (age(w, p) / 40) * (has(p, 'boastful') ? 2 : has(p, 'pious') ? 1.4 : 1));
    if (!teller) continue;
    const m = weighted(w.rng, teller.memory, (x) => {
      const v = version(w, x.version);
      return x.strength * appeal(w, v) * (inStory(w, teller.family, v.claim) ? 1.6 : 1) * (alone(w, teller, x) ? ODD_ONE : 1);
    });
    if (!m) continue;
    let v = version(w, m.version);
    m.strength = Math.min(1.2, m.strength + 0.12);
    const old = w.year - rootYear(w, v);
    const p = (watched.has(v.thread) ? 0.02 : 0.07 + Math.min(0.05, old / 3000)) / (1 + v.depth * 0.13) * (sacred.has(v.thread) ? 0.5 : 1)
      * (has(teller, 'honest') ? 0.5 : has(teller, 'sly') || has(teller, 'boastful') || has(teller, 'forgetful') ? 1.5 : 1);
    if (!m.witness && roll(w, p)) {
      const r = distort(w, teller, v);
      if (r) {
        const parents = r.other ? [v.id, r.other.id] : [v.id];
        const roots = r.other ? [...v.roots, ...r.other.roots.filter((x) => !v.roots.includes(x))] : v.roots;
        v = addVersion(w, teller, r.claim, roots, parents, { op: r.op, why: r.why });
        learn(w, teller, v, m.strength);
        // The absorbed story now lives inside this one.
        if (r.other) teller.memory = teller.memory.filter((x) => x.thread !== r.other!.thread);
      }
    }
    const audience = membersOf(w, h).filter((x) => x.id !== teller.id && age(w, x) >= 7);
    for (let i = 0; i < 2; i++) { const guest = pick(w.rng, village); if (isHere(guest) && guest.household !== h.id && !audience.includes(guest)) audience.push(guest); }
    for (const x of audience) hear(w, x, teller, v);
  }
}

function hear(w: WorldState, p: Person, teller: Person, v: Version): void {
  const blamed = accused(w, v.claim);
  if (blamed.includes(p.family) && !blamed.includes(teller.family) && isAdult(w, p)) {
    if (!p.grudges.some((g) => g.against === teller.id) && roll(w, 0.004 * (has(p, 'proud') || has(p, 'wrathful') ? 2.5 : 1))) {
      const ev = emit(w, {
        type: 'slander', weight: 2.6, who: [[p, 'offended'], [teller, 'teller']],
        causes: [{ kind: 'belief', version: v.id }, ...trait(p, 'proud', 'wrathful')], data: { family: w.families[p.family]!.name },
      });
      addGrudge(w, p, teller, 4, ev);
    }
    // Rather than bear the shame, a family begins to tell it differently.
    if (!p.memory.some((m) => m.thread === v.thread) && w.year - rootYear(w, v) >= 12 && roll(w, has(p, 'proud') || has(p, 'loyal') || has(p, 'sly') ? 0.03 : 0.01)) {
      const r = turnabout(w, p, v, w.year - rootYear(w, v));
      if (r) { learn(w, p, addVersion(w, p, r.claim, v.roots, [v.id], { op: r.op, why: r.why }), 1); return; }
    }
    if (roll(w, 0.8)) return;
  }
  const old = p.memory.find((m) => m.thread === v.thread);
  const respect = Math.min(1.5, age(w, teller) / 45) * (p.grudges.some((g) => g.against === teller.id) ? 0.3 : 1) * (p.secret.kind === 'doubt' ? 0.8 : 1);
  if (!old) {
    if (roll(w, 0.75 * respect)) learn(w, p, v, 0.55 + (age(w, p) < 18 ? 0.25 : 0));
  } else if (old.version === v.id) old.strength = Math.min(1.2, old.strength + 0.15);
  else if (old.witness) { /* They were there and know better. */ }
  else {
    const mine = version(w, old.version);
    const pull = (0.3 * respect * appeal(w, v)) / (appeal(w, mine) * (0.4 + old.strength));
    if (roll(w, pull)) learn(w, p, v, 0.6);
  }
}

/** Memories fade; family lore teaches the young; peaks are counted. */
export function remember(w: WorldState): void {
  if (w.things.length > 0) keepStory(w, (p, thread) => {
    const m = p.memory.find((x) => x.thread === thread);
    if (m) { m.strength = Math.min(1, m.strength + 0.1); return; }
    const v = common(w, membersOf(w, w.households[p.household]!), thread) ?? common(w, adults(w), thread);
    if (v) learn(w, p, v, 0.55);
  });
  const count = new Map<Id, number>();
  let grownups = 0;
  for (const p of living(w)) {
    const keep = has(p, 'forgetful') ? 0.85 : knows(w, 'songs') ? 0.950 : .93;
    for (const m of p.memory) m.strength *= m.witness ? 0.96 : keep;
    p.memory = p.memory.filter((m) => m.strength > 0.14);
    if (!isAdult(w, p)) continue;
    grownups++;
    for (const m of p.memory) count.set(m.version, (count.get(m.version) ?? 0) + 1);
  }
  for (const [id, n] of count) {
    const v = version(w, id);
    v.lastHeld = w.year;
    const share = n / Math.max(8, grownups);
    if (share > v.peakShare) { v.peakShare = share; v.peak = n; v.peakYear = w.year; }
  }
  if (w.year % 3 === 0) familyLore(w);
  if (w.year % 10 === 0) prune(w);
}

function familyLore(w: WorldState): void {
  for (const f of w.families) {
    if (f.ended !== null) { f.lore = []; continue; }
    const kin = adults(w).filter((p) => p.family === f.id);
    if (kin.length < 3) continue;
    const held = new Map<Id, { n: number; versions: Map<Id, number> }>();
    for (const p of kin) for (const m of p.memory) {
      const x = held.get(m.thread) ?? { n: 0, versions: new Map<Id, number>() };
      x.n++; x.versions.set(m.version, (x.versions.get(m.version) ?? 0) + 1);
      held.set(m.thread, x);
    }
    const best = [...held].filter(([, x]) => x.n >= kin.length * 0.5).map(([thread, x]) => {
      const [id] = [...x.versions].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]!;
      return { thread, id, n: x.n * appeal(w, version(w, id)) * (inStory(w, f.id, version(w, id).claim) ? 2 : 1) };
    }).sort((a, b) => b.n - a.n || a.thread - b.thread).slice(0, 3);
    f.lore = best.map((b): Memory => ({ version: b.id, thread: b.thread, strength: 1, year: w.year }));
    // The young are taught what their family tells.
    for (const p of living(w)) {
      if (p.family !== f.id || age(w, p) < 8 || age(w, p) > 20) continue;
      for (const l of f.lore) if (!p.memory.some((m) => m.thread === l.thread) && roll(w, 0.4)) learn(w, p, version(w, l.version), 0.7);
    }
  }
}

/** Drop versions nobody holds, unless something still depends on them. */
function prune(w: WorldState): void {
  const keep = new Set<Id>();
  const mark = (id: Id): void => {
    if (keep.has(id) || !w.versions[id]) return;
    keep.add(id);
    for (const p of version(w, id).parents) mark(p);
  };
  for (const p of living(w)) for (const m of p.memory) mark(m.version);
  for (const f of w.families) for (const m of f.lore) mark(m.version);
  for (const c of w.customs) { mark(c.founding); mark(c.story); }
  for (const e of w.events) for (const c of e.causes) if (c.kind === 'belief') mark(c.version);
  for (const v of Object.values(w.versions)) if (v.peakShare >= 0.3 && v.depth >= 2) mark(v.id);
  for (const v of Object.values(w.versions)) if (!keep.has(v.id)) delete w.versions[v.id];
}
