/** Beliefs repeated widely enough harden into customs, and customs change what people do. */
import { addGrudge, adults, age, because, condition, emit, grudgeAgainst, has, home, homes, isHere, person, rnd, roll, trait } from '../core.ts';
import { leave, kill } from '../people.ts';
import { pick, weighted } from '../rng.ts';
import { enmity, startFeud } from '../systems/conflict.ts';
import type { Cause, Custom, CustomKind, Id, Moral, MoralKind, Person, TrueEvent, Version, WorldState } from '../types.ts';
import { accused, DISASTER, familyLives, moralKey } from './claims.ts';
import { learn, version } from './spread.ts';

export const KIND_OF: Record<MoralKind, CustomKind> = {
  'shun-place': 'taboo', 'shun-food': 'taboo', 'shun-family': 'taboo', 'share-food': 'law', 'punish-theft': 'law', 'punish-blood': 'law',
  'forgive-debts': 'law', 'bar-from-rule': 'law', 'welcome-strangers': 'law', honor: 'holiday', remember: 'holiday', 'keep-peace': 'holiday',
  offering: 'holiday', 'empty-seat': 'holiday', 'keep-fire': 'law', 'close-doors': 'law', wash: 'law', unname: 'taboo', 'shun-act': 'taboo',
  'must-act': 'law', 'thing-feast': 'holiday',
};
const SHARE_NEEDED = .32;
const YEARS_NEEDED = 15;
const MOST_CUSTOMS = 9;

export const active = (w: WorldState): Custom[] => w.customs.filter((c) => c.ended === null);
const asCause = (c: Custom): Cause => ({ kind: 'custom', custom: c.id });

/** Yearly: customs form, are kept up, clash, and fade. */
export function customs(w: WorldState): void {
  const grown = adults(w);
  if (grown.length < 6) return;
  scapegoats(w, grown);
  form(w, grown);
  for (const c of active(w)) { keepUp(w, c, grown); }
  faith(w, grown);
}

// ---------- forming ----------

interface Tally { key: string; thread: Id; moral: Moral; n: number; versions: Map<Id, number> }
function tally(w: WorldState, grown: Person[]): Tally[] {
  const all = new Map<string, Tally>();
  for (const p of grown) for (const m of p.memory) {
    const moral = version(w, m.version).claim.moral;
    if (!moral) continue;
    const key = `${m.thread}#${moralKey(moral)}`;
    const t = all.get(key) ?? { key, thread: m.thread, moral, n: 0, versions: new Map<Id, number>() };
    t.n++; t.versions.set(m.version, (t.versions.get(m.version) ?? 0) + 1);
    all.set(key, t);
  }
  return [...all.values()].sort((a, b) => b.n - a.n || (a.key < b.key ? -1 : 1));
}
const favourite = (t: Tally): Id => [...t.versions].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]![0];

function form(w: WorldState, grown: Person[]): void {
  const tallies = tally(w, grown).filter((t) => t.n >= grown.length * SHARE_NEEDED);
  const now = new Set(tallies.map((t) => t.key));
  w.tides = w.tides.filter((t) => now.has(t.key));
  for (const t of tallies) {
    const tide = w.tides.find((x) => x.key === t.key);
    if (!tide) { w.tides.push({ key: t.key, since: w.year }); continue; }
    if (w.year - tide.since < YEARS_NEEDED || !roll(w, 0.25) || !allowed(w, t.moral)) continue;
    const id = w.customs.length, story = favourite(t), kind = KIND_OF[t.moral.kind];
    const root = version(w, story).roots;
    const keen = weighted(w.rng, grown.filter((p) => p.family !== t.moral.figure?.family && p.memory.some((m) => m.thread === t.thread)), (p) => (has(p, 'pious') || has(p, 'stern') ? 4 : 1) + p.standing * 0.3);
    if (!keen) continue;
    const ev = emit(w, {
      type: 'custom', weight: 5, who: [[keen, 'champion']], place: t.moral.place ?? null,
      causes: [{ kind: 'belief', version: story }, ...because(root[0])], effects: [{ kind: 'custom', custom: id, active: true }], data: { kind, custom: id },
    });
    w.customs.push({
      id, kind, moral: t.moral, thread: t.thread, founding: story, story, begun: w.year, ended: null, event: ev.id, was: [],
      season: w.events[root[0]!]!.season, weak: 0, breaches: 0, parts: [], keeper: null, breach: null,
    });
    w.tides = w.tides.filter((x) => x.key !== t.key);
    return;
  }
}

/** Keep the rulebook readable: one rule of a sort, and never every fishing ground closed. */
function allowed(w: WorldState, m: Moral): boolean {
  const now = active(w);
  if (now.length >= MOST_CUSTOMS || now.some((c) => moralKey(c.moral) === moralKey(m))) return false;
  // A dropped rule needs a generation before it can return.
  if (w.customs.some((c) => c.ended !== null && w.year - c.ended < 40 && moralKey(c.moral) === moralKey(m))) return false;
  // Rules about strange objects are counted apart, so that they neither crowd out the others nor take over.
  if (m.thing !== undefined) return now.filter((c) => c.moral.thing !== undefined).length < 3 && !now.some((c) => c.moral.thing === m.thing && c.moral.kind === m.kind);
  const same = now.filter((c) => c.moral.kind === m.kind && c.moral.thing === undefined).length;
  if (m.kind === 'shun-place') {
    const sea = (id: Id | undefined): boolean => id !== undefined && ['cove', 'reef'].includes(w.places[id]!.kind);
    return same < 3 && (!sea(m.place) || !now.some((c) => c.moral.kind === 'shun-place' && sea(c.moral.place)));
  }
  if (m.kind === 'shun-family' || m.kind === 'bar-from-rule') return same < 1 && familyLives(w, m.figure?.family ?? null);
  return same < (m.kind === 'honor' || m.kind === 'shun-food' || m.kind === 'shun-act' ? 2 : 1);
}

// ---------- keeping and fading ----------

function keepUp(w: WorldState, c: Custom, grown: Person[]): void {
  if (c.kind === 'religion') return;
  // Someone whose version teaches something else no longer upholds the rule.
  const believers = grown.filter((p) => p.memory.some((m) => m.thread === c.thread && version(w, m.version).claim.moral?.kind === c.moral.kind));
  const years = w.year - c.begun;
  const inFaith = active(w).some((r) => r.kind === 'religion' && r.parts.includes(c.id));
  // The yearly rite retells the current story. Its hold weakens as generations pass.
  const hold = (inFaith ? 0.130 : .1) / (1 + years / 80) / (1 + c.breaches * 0.25);
  const story = version(w, c.story);
  for (const p of grown) {
    const m = p.memory.find((x) => x.thread === c.thread);
    if (m) { if (roll(w, hold * 3)) m.strength = Math.min(1, m.strength + 0.1); } else if (roll(w, hold)) learn(w, p, story, 0.5);
  }
  // The rule can stay while its explanation changes.
  const counts = new Map<Id, number>();
  for (const p of believers) { const m = p.memory.find((x) => x.thread === c.thread)!; counts.set(m.version, (counts.get(m.version) ?? 0) + 1); }
  const top = [...counts].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0];
  if (top && top[0] !== c.story && top[1] > (counts.get(c.story) ?? 0) * 1.3) {
    c.story = top[0];
    const next = version(w, c.story).claim.moral;
    if (next && next.kind === c.moral.kind && moralKey(next) !== moralKey(c.moral)) {
      c.was.push({ until: w.year, moral: c.moral });
      c.moral = next;
      emit(w, { type: 'custom-changed', weight: 3.2, causes: [asCause(c), { kind: 'belief', version: c.story }], data: { custom: c.id } });
    }
  }

  const share = believers.length / grown.length;
  c.weak = share < 0.24 ? c.weak + 1 : 0;
  const aimless = (c.moral.kind === 'shun-family' || c.moral.kind === 'bar-from-rule') && !familyLives(w, c.moral.figure?.family ?? null);
  if (c.weak >= 6 || aimless) return end(w, c, aimless ? 'pointless' : 'forgotten', []);
  // Hunger can break a rule that keeps people from food.
  const food = c.moral.kind === 'shun-food' || (c.moral.kind === 'shun-place' && ['cove', 'reef', 'wood', 'field'].includes(w.places[c.moral.place!]!.kind));
  if (food && w.famine && w.famine.deaths >= 5 && roll(w, inFaith ? 0.08 : 0.2)) return end(w, c, 'hunger', because(w.famine.event));
  if (c.breach !== null && w.year - w.events[c.breach]!.year > 8) c.breach = null;

  if (c.moral.kind === 'keep-fire') for (const p of w.places) if (p.kind === 'wood') p.stock = Math.max(0.05, p.stock - 0.002);
  if (c.kind === 'holiday') feast(w, c, grown);
}

function end(w: WorldState, c: Custom, how: string, causes: Cause[]): void {
  c.ended = w.year;
  emit(w, { type: 'custom-end', weight: c.kind === 'religion' ? 5 : 3.2, causes: [asCause(c), ...causes], effects: [{ kind: 'custom', custom: c.id, active: false }], data: { custom: c.id, how, years: w.year - c.begun } });
  for (const r of active(w)) if (r.kind === 'religion') r.parts = r.parts.filter((x) => x !== c.id);
}

/** A feast costs food and softens grudges. Now and then it goes wrong. */
function feast(w: WorldState, c: Custom, grown: Person[]): void {
  for (const h of homes(w)) h.food *= c.moral.kind === 'offering' ? 0.965 : 0.985;
  // What is thrown back feeds the fishing ground.
  if (c.moral.kind === 'offering') { const g = w.places[c.moral.place!]!; if (g.kind === 'cove' || g.kind === 'reef') g.stock = Math.min(1, g.stock + 0.02); }
  for (const p of grown) for (const g of p.grudges) g.weight *= c.moral.kind === 'keep-peace' ? 0.93 : 0.97;
  if (!roll(w, 0.006)) return;
  const p = weighted(w.rng, grown, (x) => x.grudges.reduce((s, g) => s + (g.weight > 4 && isHere(person(w, g.against)) ? g.weight : 0), 0) * (has(x, 'wrathful') ? 2 : 1));
  const g = p?.grudges.filter((x) => isHere(person(w, x.against)) && person(w, x.against).family !== p.family).sort((a, b) => b.weight - a.weight || a.against - b.against)[0];
  if (!p || !g) return;
  const foe = person(w, g.against);
  const ev = emit(w, { type: 'feast-blood', weight: 5.5, who: [[p, 'killer'], [foe, 'victim']], causes: [asCause(c), ...because(g.event), ...trait(p, 'wrathful', 'proud', 'bold')], data: { custom: c.id } });
  kill(w, foe, 'killed', because(ev.id));
  for (const k of grown) if (isHere(k) && k.family === foe.family && k.id !== p.id && roll(w, 0.3)) addGrudge(w, k, p, 6, ev);
}

// ---------- breaking taboos and finding someone to blame ----------

/** Hungry people, and doubters, sometimes break a taboo that keeps food from them. */
export function hungerAndTaboo(w: WorldState): void {
  for (const c of active(w)) {
    if (c.kind !== 'taboo' || c.moral.kind === 'shun-family' || c.moral.kind === 'unname') continue;
    const habit = c.moral.kind === 'shun-act';
    const useful = !habit && (c.moral.kind === 'shun-food' || ['cove', 'reef', 'wood'].includes(w.places[c.moral.place!]!.kind));
    if (c.breach !== null) continue;
    const p = weighted(w.rng, adults(w), (x) => {
      const h = home(w, x).hunger;
      return (useful ? h * h * 3 : 0) * (has(x, 'bold') ? 2 : has(x, 'pious') ? 0.1 : 1) + (x.secret.kind === 'doubt' ? 0.05 : 0) + (has(x, 'curious') ? 0.02 : 0) + (habit && has(x, 'forgetful') ? 0.08 : 0);
    });
    if (!p) continue;
    const hungry = home(w, p).hunger > 0.15 && useful;
    if (!roll(w, hungry ? 0.04 : habit ? 0.008 : 0.002)) continue;
    if (hungry) home(w, p).food += 0.5;
    const ev = emit(w, {
      type: 'taboo-broken', weight: 3, who: [[p, 'breaker']], place: c.moral.place ?? null,
      causes: [asCause(c), ...(hungry ? (w.famine ? because(w.famine.event) : [condition('hunger', p)]) : trait(p, 'curious', 'bold', 'forgetful'))], data: { custom: c.id, hungry: hungry ? 1 : 0 },
    });
    c.breach = ev.id; c.breaches++;
    const angry = weighted(w.rng, adults(w), (x) => (x.id !== p.id && x.family !== p.family && (has(x, 'pious') || has(x, 'stern')) ? 1 : 0));
    if (angry) addGrudge(w, angry, p, 3.5, ev);
  }
}

/** After a disaster the village asks who is guilty, and beliefs supply the answer. */
function scapegoats(w: WorldState, grown: Person[]): void {
  const blow = [w.lastPlague, w.lastStorm, w.lastFamine, w.lastBoat].filter((id): id is Id => id !== null && w.events[id]!.year === w.year)
    .map((id) => w.events[id]!).filter((e) => Number(e.data['deaths'] ?? (w.famine?.event === e.id ? w.famine.deaths : 0)) >= 3)[0];
  if (!blow || w.events.some((e) => (e.type === 'scapegoat' || e.type === 'defended') && w.year - e.year < 32)) return;
  const breached = active(w).find((c) => c.breach !== null && w.year - w.events[c.breach]!.year <= 3 && isHere(person(w, w.events[c.breach]!.who[0]!.person)));
  if (breached && roll(w, 0.6)) {
    const act = w.events[breached.breach!]!;
    punish(w, person(w, act.who[0]!.person), blow, [...because(act.id), asCause(breached)], grown);
    breached.breach = null;
    return;
  }
  // A story that already blames a family for such a disaster points at its living members.
  const held = new Map<Id, number>();
  for (const p of grown) for (const m of p.memory) held.set(m.version, (held.get(m.version) ?? 0) + 1);
  for (const [id, n] of [...held].sort((a, b) => b[1] - a[1] || a[0] - b[0])) {
    if (n < grown.length * 0.16) break;
    const v = version(w, id);
    if (!DISASTER.has(v.claim.act) || v.depth === 0) continue;
    const fam = accused(w, v.claim).find((f) => familyLives(w, f));
    if (fam === undefined || !roll(w, 0.35)) continue;
    const victim = weighted(w.rng, grown.filter((p) => p.family === fam), (p) => (p.id === w.elder ? 0.1 : 1) / (1 + p.standing * 0.5));
    if (!victim) continue;
    punish(w, victim, blow, [{ kind: 'belief', version: id }], grown);
    return;
  }
}

function punish(w: WorldState, victim: Person, blow: TrueEvent, causes: Cause[], grown: Person[]): void {
  const kin = grown.filter((p) => p.family === victim.family && p.id !== victim.id);
  const accuser = weighted(w.rng, grown.filter((p) => p.family !== victim.family), (p) => 1 + grudgeAgainst(p, victim.id) + (has(p, 'pious') ? 3 : 0) + (has(p, 'fearful') ? 2 : 0));
  if (!accuser) return;
  // Sometimes one person is enough to stop a crowd.
  const brave = weighted(w.rng, grown.filter((p) => p.id !== victim.id && p.family !== accuser.family), (p) =>
    (has(p, 'bold') ? 2 : 0) + (has(p, 'loyal') || has(p, 'honest') ? 1 : 0) + (p.family === victim.family ? 1 : 0) - (has(p, 'fearful') ? 3 : 0));
  if (brave && rnd(w) < 0.33) {
    const ev = emit(w, {
      type: 'defended', weight: 4.8, who: [[brave, 'hero'], [victim, 'saved'], [accuser, 'accuser']],
      causes: [...because(blow.id), ...causes, ...trait(brave, 'bold', 'loyal', 'honest')], data: { for: blow.type, ...(blow.data['name'] ? { name: blow.data['name'] } : {}) },
    });
    brave.standing += 3;
    addGrudge(w, victim, accuser, 4, ev);
    addGrudge(w, accuser, brave, 3, ev);
    return;
  }
  const deadly = rnd(w) < 0.3;
  const ev = emit(w, {
    type: 'scapegoat', weight: deadly ? 6.5 : 5.5, who: [[victim, 'blamed'], [accuser, 'accuser']], place: null,
    causes: [...because(blow.id), ...causes], data: { for: blow.type, deadly: deadly ? 1 : 0, ...(blow.data['name'] ? { name: blow.data['name'] } : {}) },
  });
  if (deadly) kill(w, victim, 'killed', because(ev.id)); else leave(w, victim, ev);
  for (const k of kin.slice(0, 5)) addGrudge(w, k, accuser, 6, ev);
  const first = kin.find(isHere);
  if (first && enmity(w, first.family, accuser.family) > 17) startFeud(w, first, accuser, because(ev.id), deadly ? 1 : 0);
}

// ---------- religion ----------

/** A religion binds several old customs to one story. Rival versions of that story can split it. */
function faith(w: WorldState, grown: Person[]): void {
  const faiths = active(w).filter((c) => c.kind === 'religion');
  for (const f of faiths) tend(w, f, grown);
  if (faiths.length > 0) return;
  const old = active(w).filter((c) => w.year - c.begun >= 25);
  const core = old.find((c) => {
    const claim = version(w, c.story).claim;
    return (claim.because !== null || claim.marvel !== null || c.moral.kind === 'honor' || (claim.lore !== undefined && (claim.lore.brought !== null || c.moral.kind === 'must-act'))) && grown.filter((p) => p.memory.some((m) => m.thread === c.thread)).length >= grown.length * 0.42;
  });
  if (!core || w.customs.some((c) => c.kind === 'religion' && c.ended !== null && w.year - c.ended < 60) || active(w).length < 2 || !roll(w, version(w, core.story).claim.lore ? 0.022 : 0.05)) return;
  const prophet = weighted(w.rng, grown.filter((p) => p.memory.some((m) => m.thread === core.thread)), (p) => (has(p, 'pious') ? 8 : has(p, 'boastful') ? 1.5 : 0.4) * (age(w, p) > 25 ? 1 : 0.2));
  if (!prophet) return;
  const id = w.customs.length;
  const ev = emit(w, {
    type: 'religion', weight: 7, who: [[prophet, 'prophet']], causes: [{ kind: 'belief', version: core.story }, asCause(core), ...trait(prophet, 'pious', 'boastful')],
    effects: [{ kind: 'custom', custom: id, active: true }], data: { custom: id },
  });
  w.customs.push({
    id, kind: 'religion', moral: core.moral, thread: core.thread, founding: core.story, story: core.story, begun: w.year, ended: null, event: ev.id, was: [],
    season: core.season, weak: 0, breaches: 0, parts: active(w).map((c) => c.id), keeper: prophet.id, breach: null,
  });
  prophet.standing += 4;
}

const teaching = (v: Version): string => `${v.claim.act}|${v.claim.lore?.reading ?? ''}|${v.claim.marvel ?? ''}|${v.claim.because?.deed ?? ''}|${v.claim.who?.person ?? v.claim.who?.family ?? ''}|${v.claim.because?.who.person ?? v.claim.because?.who.family ?? ''}`;

function tend(w: WorldState, f: Custom, grown: Person[]): void {
  const holders = grown.filter((p) => p.memory.some((m) => m.thread === f.thread));
  const share = holders.length / grown.length;
  f.weak = share < 0.24 || f.parts.length === 0 ? f.weak + 1 : 0;
  if (f.weak >= 6) return end(w, f, 'forgotten', []);
  if (f.keeper === null || !isHere(person(w, f.keeper))) {
    const next = weighted(w.rng, holders, (p) => (has(p, 'pious') ? 6 : 1) * (age(w, p) > 24 ? 1 : 0.1));
    f.keeper = next ? next.id : null;
  }
  for (const p of grown) {
    const m = p.memory.find((x) => x.thread === f.thread);
    if (m) { if (roll(w, 0.2)) m.strength = Math.min(1, m.strength + 0.1); } else if (roll(w, 0.05 / (1 + (w.year - f.begun) / 90))) learn(w, p, version(w, f.story), 0.5);
  }
  // Doubters who are found out are shamed.
  const camps = new Map<string, Person[]>();
  for (const p of holders) {
    const k = teaching(version(w, p.memory.find((m) => m.thread === f.thread)!.version));
    camps.set(k, [...(camps.get(k) ?? []), p]);
  }
  const [a, b] = [...camps.values()].sort((x, y) => y.length - x.length || x[0]!.id - y[0]!.id);
  if (!a || !b || b.length < Math.max(4, grown.length * 0.14) || w.year - f.begun < 15 || !roll(w, 0.12)) return;
  if (recentSchism(w, f)) return;
  const family = (xs: Person[]): Person => {
    const n = new Map<Id, number>();
    for (const p of xs) n.set(p.family, (n.get(p.family) ?? 0) + 1);
    const top = [...n].sort((x, y) => y[1] - x[1] || x[0] - y[0])[0]![0];
    return xs.find((p) => p.family === top)!;
  };
  const la = family(a), rest = b.filter((p) => p.family !== la.family);
  if (rest.length === 0) return;
  const lb = family(rest);
  const va = la.memory.find((m) => m.thread === f.thread)!.version, vb = lb.memory.find((m) => m.thread === f.thread)!.version;
  const ev = emit(w, {
    type: 'schism', weight: 7, who: [[la, 'side-a'], [lb, 'side-b']], causes: [asCause(f), { kind: 'belief', version: va }, { kind: 'belief', version: vb }], data: { custom: f.id, a: va, b: vb },
  });
  for (const p of a) if (roll(w, 0.5)) { const foe = pick(w.rng, b); if (foe.family !== p.family) addGrudge(w, p, foe, 4.5, ev); }
  for (const p of b) if (roll(w, 0.5)) { const foe = pick(w.rng, a); if (foe.family !== p.family) addGrudge(w, p, foe, 4.5, ev); }
  if (roll(w, 0.6)) startFeud(w, la, lb, because(ev.id), 0);
  f.breaches++;
  if (f.breaches >= 2) end(w, f, 'split', because(ev.id));
}
const recentSchism = (w: WorldState, f: Custom): boolean => w.events.some((e) => e.type === 'schism' && e.data['custom'] === f.id && w.year - e.year < 90);

