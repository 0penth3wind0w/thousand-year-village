/** Theft, debts, violence, judgement, feuds. All of it starts from need, a grudge or an earlier event. */
import {
  addGrudge, adults, age, because, condition, customOf, emit, feudBetween, giveSecret, grown, grudgeAgainst, has, home, homes,
  isAdult, isHere, living, nearKin, outdoors, person, placesOf, rnd, roll, stores, strongestGrudge, trait, wants, openItems,
} from '../core.ts';
import { kill, leave } from '../people.ts';
import { pick, shuffle, weighted } from '../rng.ts';
import type { Cause, Feud, Person, TrueEvent, WorldState } from '../types.ts';
import { accused } from '../memory/claims.ts';

const customCause = (c: { id: number } | null): Cause[] => (c ? [{ kind: 'custom', custom: c.id }] : []);
const hungerCause = (w: WorldState, p: Person): Cause[] => (w.famine ? because(w.famine.event) : [condition('hunger', p)]);

// ---------- theft and debt ----------

export function thefts(w: WorldState): void {
  const law = customOf(w, 'punish-theft');
  for (const p of shuffle(w.rng, adults(w))) {
    if (!isHere(p)) continue;
    const h = home(w, p);
    const g = strongestGrudge(p);
    const pressure = h.hunger * h.hunger * 0.09 + (has(p, 'greedy') ? 0.0012 : 0) + (p.want.kind === 'wealth' ? 0.0008 : 0);
    const nerve = (has(p, 'bold') ? 1.5 : 1) * (has(p, 'sly') ? 1.6 : 1) * (has(p, 'honest') ? 0.15 : 1) * (law ? 0.55 : 1) * (g && g.weight > 4 ? 1.4 : 1);
    if (!roll(w, pressure * nerve)) continue;
    const target = weighted(w.rng, homes(w), (o) => (o.id === h.id || o.family === h.family || stores(w, o) < 1 || grown(w, o).length === 0 ? 0
      : stores(w, o) * (1 + grudgeAgainst(p, o.head))));
    if (target) steal(w, p, target.head, law ? customCause(law) : []);
  }
}

export function steal(w: WorldState, thief: Person, headId: number, lawCause: Cause[]): void {
  const victim = person(w, headId), from = home(w, victim), to = home(w, thief);
  const g = thief.grudges.find((x) => x.against === victim.id);
  const hungry = to.hunger > 0.1;
  const causes: Cause[] = [
    ...(hungry ? hungerCause(w, thief) : []), ...trait(thief, 'greedy', 'sly', 'bold'), ...wants(thief, 'wealth'), ...because(g?.event),
  ];
  if (causes.length === 0) causes.push(condition('envy', thief));
  const item = !hungry && from.items.length > 0 ? from.items.shift()! : null, t = item?.thing === undefined ? null : w.things[item.thing]!;
  if (t) causes.push(...because(t.last ?? t.left));
  const amount = item ? 0 : from.food * 0.3;
  if (item) to.items.push(item); else { from.food -= amount; to.food += amount; }
  const caught = roll(w, has(thief, 'sly') ? 0.3 : 0.55);
  const ev = emit(w, {
    type: 'theft', weight: (caught ? 2 : 1.6) + (item ? 1.5 : 0), who: [[thief, 'thief'], [victim, 'victim']], causes,
    effects: [item ? { kind: 'item', household: to.id, item: item.id } : { kind: 'food', household: to.id, amount: Math.round(amount) }],
    data: { caught: caught ? 1 : 0, what: item ? item.name : 'food', ...(item?.thing === undefined ? {} : { thing: item.thing }) },
  });
  if (t) { t.last = ev.id; t.fought = w.year; t.hidden = caught ? null : ev.id; }
  if (caught) {
    addGrudge(w, victim, thief, item ? 5 : 3.5, ev);
    thief.standing *= 0.5;
    if (roll(w, lawCause.length > 0 ? 0.8 : 0.25)) judge(w, thief, ev, ev, lawCause);
    return;
  }
  giveSecret(thief, { kind: 'theft', person: victim.id, event: ev.id });
  seen(w, thief, ev, 0.2);
  // The victim blames whoever they already dislike.
  const suspect = strongestGrudge(victim);
  if (suspect && suspect.against !== thief.id && isHere(person(w, suspect.against)) && roll(w, 0.55)) {
    const wrong = person(w, suspect.against);
    const acc = emit(w, {
      type: 'false-accusation', weight: 3.2, who: [[victim, 'accuser'], [wrong, 'accused'], [thief, 'thief']],
      causes: [...because(ev.id), ...because(suspect.event)], data: { what: item ? item.name : 'food' },
    });
    addGrudge(w, wrong, victim, 5, acc);
    addGrudge(w, victim, wrong, 3, acc);
  }
}

/** Hidden acts sometimes have a witness, who now holds a dangerous secret. */
export function seen(w: WorldState, culprit: Person, ev: TrueEvent, chance: number): void {
  if (!roll(w, chance)) return;
  const kin = new Set(nearKin(w, culprit).map((k) => k.id));
  const eyes = weighted(w.rng, adults(w), (x) => (x.id === culprit.id || kin.has(x.id) || ev.who.some((y) => y.person === x.id) ? 0 : has(x, 'curious') || has(x, 'sly') ? 3 : 1));
  if (eyes) giveSecret(eyes, { kind: 'saw', person: culprit.id, event: ev.id });
}

/** Where land is short, boundary stones move at night. */
export function moveStones(w: WorldState): void {
  if (w.season !== 0) return;
  for (const h of shuffle(w.rng, homes(w))) {
    const p = person(w, h.head);
    if (!isAdult(w, p) || h.plots >= h.members.length * 0.8) continue;
    const drive = (p.want.kind === 'land' ? 3 : 0) + (has(p, 'greedy') ? 2 : 0) + (has(p, 'sly') ? 1 : 0) + h.hunger * 2;
    if (drive <= 0 || has(p, 'honest') || !roll(w, 0.0024 * drive)) continue;
    const from = weighted(w.rng, homes(w), (o) => (o.field === h.field && o.family !== h.family && o.plots >= 4 && isAdult(w, person(w, o.head)) ? o.plots : 0));
    if (!from) continue;
    const owner = person(w, from.head);
    from.plots -= 1; h.plots += 1;
    const noticed = roll(w, 0.65);
    const ev = emit(w, {
      type: 'moved-stones', weight: noticed ? 3.5 : 2, who: [[p, 'thief'], [owner, 'victim']], place: h.field,
      causes: [...wants(p, 'land'), ...trait(p, 'greedy', 'sly'), ...(h.hunger > 0.1 ? hungerCause(w, p) : []), condition('land-shortage')],
      effects: [{ kind: 'land', household: h.id, plots: 1 }], data: { noticed: noticed ? 1 : 0 },
    });
    if (noticed) addGrudge(w, owner, p, 5, ev);
  }
}

/** During famine a fearful or greedy household may hide what it has. */
export function hoarding(w: WorldState): void {
  if (!w.famine) return;
  const ev = w.events[w.famine.event]!;
  for (const h of homes(w)) {
    if (stores(w, h) < 2.5) continue;
    const p = person(w, h.head);
    if ((has(p, 'greedy') || has(p, 'fearful') || has(p, 'sly')) && roll(w, 0.12)) giveSecret(p, { kind: 'hoard', event: ev.id });
  }
}

export function collectDebts(w: WorldState): void {
  if (w.season !== 2) return;
  const release = customOf(w, 'forgive-debts');
  for (const p of adults(w)) {
    if (p.debts.length === 0 || !isHere(p)) continue;
    const h = home(w, p);
    for (const d of p.debts.slice()) {
      const lender = person(w, d.to);
      const lh = isHere(lender) ? home(w, lender) : null;
      if (!lh || lh.id === h.id) { p.debts = p.debts.filter((x) => x !== d); continue; }
      const spare = Math.max(0, h.food - h.members.length * 0.9);
      const pay = Math.min(spare * 0.6, d.amount);
      h.food -= pay; lh.food += pay; d.amount -= pay;
      const old = w.year - d.year;
      if (d.amount < 0.15) { p.debts = p.debts.filter((x) => x !== d); continue; }
      if (release && old >= 7) { p.debts = p.debts.filter((x) => x !== d); addGrudge(w, lender, p, 1.5, w.events[d.event]!); continue; }
      if (old < 4) continue;
      const hard = (has(lender, 'greedy') ? 3 : has(lender, 'stern') ? 2 : has(lender, 'generous') ? 0.15 : 1) * (1 + grudgeAgainst(lender, p.id) * 0.3);
      if (!roll(w, 0.02 * hard)) continue;
      const item = openItems(w, h)[0], t = item?.thing === undefined ? null : w.things[item.thing]!;
      const plots = item ? 0 : Math.min(2, h.plots);
      if (!item && plots === 0) continue;
      if (item) { h.items = h.items.filter((i) => i !== item); lh.items.push(item); } else { h.plots -= plots; lh.plots += plots; }
      const ev = emit(w, {
        type: 'seizure', weight: item ? 3.2 : 3, who: [[lender, 'lender'], [p, 'debtor']],
        causes: [...because(d.event), ...trait(lender, 'greedy', 'stern'), condition('poverty', p), ...(t ? because(t.last ?? t.left) : [])],
        effects: [item ? { kind: 'item', household: lh.id, item: item.id } : { kind: 'land', household: lh.id, plots }],
        data: { what: item ? item.name : 'land', years: old, ...(item?.thing === undefined ? {} : { thing: item.thing }) },
      });
      if (t) t.last = ev.id;
      p.debts = p.debts.filter((x) => x !== d);
      addGrudge(w, p, lender, 5, ev);
    }
  }
}

// ---------- violence ----------

export function violence(w: WorldState): void {
  const holy = customOf(w, 'keep-peace');
  const bloodLaw = customOf(w, 'punish-blood');
  for (const p of shuffle(w.rng, adults(w))) {
    if (!isHere(p) || age(w, p) > 66) continue;
    const g = strongestGrudge(p);
    if (!g || g.weight < 2) continue;
    const foe = person(w, g.against);
    if (!isHere(foe) || foe.household === p.household) continue;
    const feud = feudBetween(w, p.family, foe.family);
    const heat = 0.0036 * g.weight * (has(p, 'wrathful') ? 1.5 : has(p, 'proud') || has(p, 'loyal') ? 1.3 : has(p, 'patient') ? 0.25 : has(p, 'humble') ? 0.5 : 1) * (p.want.kind === 'revenge' ? 1.8 : 1)
      * (feud ? 1.5 : 1) * (holy ? 0.6 : 1);
    if (!roll(w, heat)) continue;
    const causes: Cause[] = [...because(g.event), ...trait(p, 'wrathful', 'proud', 'bold', 'loyal', 'stern'), ...wants(p, 'revenge'), ...(feud ? because(feud.event) : [])];
    // Minor anger only gets words; blows need a serious grievance.
    const fury = g.weight * (0.6 + rnd(w) * 0.8) * (bloodLaw ? 0.85 : 1);
    if (fury > 7.4) murder(w, p, foe, causes, feud);
    else if (fury > 5) harm(w, p, foe, causes);
    else {
      const [about, sting, extra] = subject(w, p, foe, g.event);
      const ev = emit(w, { type: 'quarrel', weight: 1.2 + sting * 0.3, who: [[p, 'aggressor'], [foe, 'target']], causes: [...causes, ...extra], data: { about } });
      addGrudge(w, foe, p, 1.8 + sting * 0.5, ev);
      g.weight *= 0.85;
    }
  }
}

/** What an insult is about: the sorest true thing, or a story told about the other's family. */
function subject(w: WorldState, p: Person, foe: Person, root: number): [string, number, Cause[]] {
  type Taunt = [string, number, Cause[]];
  const h = home(w, foe), was = w.events[root]!.type;
  const opts: [Taunt, number][] = [];
  const add = (about: string, sting: number, n: number, causes: Cause[] = []): void => { opts.push([[about, sting, causes], n]); };
  const shame = p.memory.map((m) => w.versions[m.version]!).find((v) => v.claim.who?.person !== undefined && accused(w, v.claim).includes(foe.family));
  if (shame && p.family !== foe.family) add('old-shame', 3, 3, [{ kind: 'belief', version: shame.id }]);
  if (h.hunger > 0.15) add('begging', 2, 2);
  if (foe.debts.some((d) => isHere(person(w, d.to)) && person(w, d.to).household === p.household)) add('debt', 2, 3);
  if (foe.reputedFather !== foe.father) add('father', 4, 2);
  if (foe.spouse !== null && foe.children.length === 0 && age(w, foe) > 28) add('childless', 3, 2);
  if (foe.origin === 'castaway' || foe.origin === 'returner') add('stranger', 2, 2.5);
  if (was === 'theft' || was === 'false-accusation') add('thief', 2, 3);
  if (was === 'jilted' || was === 'elopement') add('marriage', 2, 3);
  if (was === 'inheritance-quarrel') add('inheritance', 2, 3);
  if (foe.secret.kind === 'coward' || has(foe, 'fearful')) add('coward', foe.secret.kind === 'coward' ? 3 : 1, 1.5);
  if (has(foe, 'boastful')) add('boasts', 1, 1.2);
  if (has(foe, 'forgetful')) add('wits', 1, 1.2);
  add('fields', 1, 0.8);
  return weighted(w.rng, opts, ([, n]) => n)![0];
}

function harm(w: WorldState, p: Person, foe: Person, causes: Cause[]): void {
  const fire = roll(w, 0.35);
  const h = home(w, foe);
  const ev = emit(w, {
    type: fire ? 'arson' : 'beating', weight: fire ? 3.8 : 2.2, who: [[p, 'aggressor'], [foe, 'target']], causes,
    effects: fire ? [{ kind: 'food', household: h.id, amount: -Math.round(h.food * 0.7) }] : [],
  });
  if (fire) {
    h.food *= 0.3;
    const caught = grown(w, h).find(() => roll(w, 0.06));
    if (caught) { kill(w, caught, 'fire', because(ev.id)); ev.weight = 5.5; ev.data['dead'] = caught.id; }
  }
  addGrudge(w, foe, p, 6, ev);
  const g = p.grudges.find((x) => x.against === foe.id);
  if (g) g.weight *= 0.5;
  maybeFeud(w, p, foe, ev);
  if (roll(w, 0.3)) judge(w, p, ev, ev);
}

function murder(w: WorldState, p: Person, foe: Person, causes: Cause[], feud: Feud | null): void {
  const hidden = roll(w, has(p, 'sly') ? 0.6 : 0.25);
  const ev = emit(w, {
    type: 'murder', weight: 6, who: [[p, 'killer'], [foe, 'victim']], place: outdoors(w), causes, data: { hidden: hidden ? 1 : 0 },
  });
  const kin = nearKin(w, foe).filter((k) => k.id !== p.id);
  kill(w, foe, 'killed', because(ev.id));
  if (feud) { feud.deaths++; feud.lastBlood = w.year; }
  if (hidden) {
    giveSecret(p, { kind: 'murder', person: foe.id, event: ev.id });
    seen(w, p, ev, 0.4);
    return;
  }
  for (const k of kin.slice(0, 5)) addGrudge(w, k, p, 7, ev);
  maybeFeud(w, p, foe, ev);
  judge(w, p, ev, ev, customCause(customOf(w, 'punish-blood')));
}

// ---------- judgement ----------

/** The elder decides. Kinship and temper matter as much as the crime. */
export function judge(w: WorldState, guilty: Person, crime: TrueEvent, cause: TrueEvent, law: Cause[] = []): void {
  if (!isHere(guilty) || w.elder === null || w.elder === guilty.id) return;
  const elder = person(w, w.elder);
  const blood = crime.type === 'murder' || crime.data['dead'] !== undefined;
  const kin = elder.family === guilty.family || nearKin(w, elder).some((k) => k.id === guilty.id);
  const wronged = crime.who.find((x) => x.role === 'victim' || x.role === 'target');
  const harsh = (blood ? 2.4 : crime.type === 'arson' ? 1.3 : 0.35) + (has(elder, 'stern') ? 0.8 : 0) + (law.length > 0 ? 0.8 : 0)
    // A small village cannot spare people.
    - Math.max(0, 40 - w.alive.length) * 0.05 + grudgeAgainst(elder, guilty.id) * 0.25 - (kin ? 1.3 : 0) - (has(elder, 'generous') || has(elder, 'patient') ? 0.4 : 0);
  const r = harsh + (rnd(w) - 0.5) * 1.6;
  const base = {
    who: [[elder, 'elder'], [guilty, 'guilty'], ...(wronged ? [[wronged.person, 'wronged'] as [number, string]] : [])] as [Person | number, string][],
    data: { crime: crime.type === 'arson' && blood ? 'deadly-arson' : crime.type },
  };
  const causes: Cause[] = [...because(cause.id), ...because(crime.id), ...law, ...trait(elder, 'stern')];
  if (r > 2.9) {
    const ev = emit(w, { ...base, type: 'execution', weight: 5.5, causes });
    const mourners = nearKin(w, guilty);
    kill(w, guilty, 'executed', because(ev.id));
    for (const k of mourners.slice(0, 3)) addGrudge(w, k, elder, 5, ev);
  } else if (r > 1.6) {
    const ev = emit(w, { ...base, type: 'exile', weight: 4.5, causes });
    const mourners = nearKin(w, guilty);
    leave(w, guilty, ev);
    for (const k of mourners.slice(0, 2)) addGrudge(w, k, elder, 3.5, ev);
  } else if (kin && (blood || crime.type === 'arson')) {
    const ev = emit(w, { ...base, type: 'pardon', weight: 4.2, causes: [...causes, condition('kinship', elder)] });
    const angry = wronged ? person(w, wronged.person) : null;
    const who = angry && isHere(angry) ? [angry] : angry ? nearKin(w, angry) : [];
    for (const k of who.slice(0, 3)) addGrudge(w, k, elder, 5.5, ev);
    elder.standing *= 0.7;
  } else if (wronged && isHere(person(w, wronged.person))) {
    const ev = emit(w, { ...base, type: 'fine', weight: 1.8, causes });
    const v = person(w, wronged.person);
    const amount = blood ? 4 : 1.5;
    guilty.debts.push({ to: v.id, amount, event: ev.id, year: w.year });
    ev.consequences.push({ kind: 'debt', person: guilty.id, to: v.id, amount });
    const g = v.grudges.find((x) => x.against === guilty.id);
    if (g) g.weight *= 0.7;
  }
}

// ---------- feuds ----------

export const enmity = (w: WorldState, a: number, b: number): number => {
  let sum = 0;
  for (const p of living(w)) {
    if (p.family !== a && p.family !== b) continue;
    const other = p.family === a ? b : a;
    for (const g of p.grudges) if (person(w, g.against).family === other) sum += g.weight;
  }
  return sum;
};

export function maybeFeud(w: WorldState, a: Person, b: Person, ev: TrueEvent): void {
  if (a.family === b.family || feudBetween(w, a.family, b.family)) return;
  if (w.families[a.family]!.ended !== null || w.families[b.family]!.ended !== null) return;
  if (enmity(w, a.family, b.family) < 17) return;
  startFeud(w, a, b, because(ev.id), ev.type === 'murder' ? 1 : 0);
}

export function startFeud(w: WorldState, a: Person, b: Person, causes: Cause[], deaths: number): void {
  if (a.family === b.family || feudBetween(w, a.family, b.family)) return;
  const ev = emit(w, {
    type: 'feud', weight: 4.8, who: [[a, 'side-a'], [b, 'side-b']], causes,
    data: { a: w.families[a.family]!.name, b: w.families[b.family]!.name },
  });
  w.feuds.push({ a: a.family, b: b.family, event: ev.id, start: w.year, deaths, lastBlood: w.year, war: false });
}

/** Feuds end by weariness, by marriage across the line, or in open fighting. */
export function feuds(w: WorldState): void {
  for (const f of w.feuds.slice()) {
    const fa = w.families[f.a]!, fb = w.families[f.b]!;
    const sideOf = (id: number): Person[] => adults(w).filter((p) => p.family === id && age(w, p) < 60);
    const A = sideOf(f.a), B = sideOf(f.b);
    const quit = (causes: Cause[], how: string, who: [Person, string][], weight: number): void => {
      w.feuds = w.feuds.filter((x) => x !== f);
      emit(w, { type: 'feud-end', weight, who, causes: [...because(f.event), ...causes], data: { a: fa.name, b: fb.name, how, years: w.year - f.start, deaths: f.deaths } });
      for (const p of living(w)) {
        if (p.family === f.a || p.family === f.b) {
          for (const g of p.grudges) if ([f.a, f.b].includes(person(w, g.against).family)) g.weight *= 0.35;
        }
      }
    };
    if (A.length === 0 || B.length === 0) { quit([], 'gone', [], 2); continue; }
    const hate = enmity(w, f.a, f.b);
    if (!f.war && hate > 24 && A.length >= 3 && B.length >= 3 && roll(w, 0.07)) { fight(w, f, A, B); continue; }
    const wed = A.find((p) => p.spouse !== null && B.some((q) => q.id === p.spouse));
    if (wed && w.year - f.start > 2 && roll(w, 0.12)) { quit([], 'marriage', [[wed, 'spouse'], [person(w, wed.spouse!), 'spouse']], 4); continue; }
    const maker = [...A, ...B].find((p) => p.want.kind === 'peace');
    if (maker && roll(w, 0.05)) {
      quit([...wants(maker, 'peace'), ...trait(maker, 'patient', 'humble')], 'peacemaker', [[maker, 'peacemaker']], 4);
      maker.standing += 3; continue;
    }
    if (w.year - f.lastBlood > 14 && hate < 12 && roll(w, 0.2)) quit([], 'weariness', [], 2.5);
  }
}

function fight(w: WorldState, f: Feud, A: Person[], B: Person[]): void {
  f.war = true;
  const field = pick(w.rng, placesOf(w, 'field', 'hill', 'marsh', 'cliff', 'cove'));
  const ev = emit(w, {
    type: 'war', weight: 7, place: field.id, causes: because(f.event), who: [[pick(w.rng, A), 'side-a'], [pick(w.rng, B), 'side-b']],
    data: { a: w.families[f.a]!.name, b: w.families[f.b]!.name },
  });
  let deaths = 0;
  // The fewer they are, the harder each of them is pressed.
  const heat = A.length + B.length < 16 ? 1.7 : 1;
  for (const p of [...A, ...B]) {
    if (deaths >= 9 || !roll(w, heat * (has(p, 'bold') ? 0.22 : has(p, 'fearful') ? 0.06 : 0.14))) continue;
    deaths++; kill(w, p, 'killed', because(ev.id));
  }
  ev.data['deaths'] = deaths;
  ev.weight = Math.min(10, 6 + deaths * 0.5);
  f.deaths += deaths; f.lastBlood = w.year;
}

/** Old enemies sometimes make peace on their own. */
export function reconcile(w: WorldState): void {
  for (const p of adults(w)) {
    if (!isHere(p)) continue;
    const g = p.grudges.find((x) => x.weight > 3.5 && w.year - x.year > 2);
    if (!g || !roll(w, 0.012 * (has(p, 'patient') || has(p, 'humble') ? 3 : has(p, 'proud') || has(p, 'wrathful') ? 0.2 : 1) * (p.want.kind === 'peace' ? 4 : 1))) continue;
    const foe = person(w, g.against);
    if (!isHere(foe)) continue;
    p.grudges = p.grudges.filter((x) => x !== g);
    foe.grudges = foe.grudges.filter((x) => x.against !== p.id);
    emit(w, {
      type: 'reconciled', weight: 1.8, who: [[p, 'peacemaker'], [foe, 'foe']], causes: [...because(g.event), ...trait(p, 'patient', 'humble'), ...wants(p, 'peace')],
      effects: [{ kind: 'grudge-ended', person: p.id, against: foe.id }],
    });
  }
}
