/** Plain facts that anyone in the village could count or look up, to put flesh on a killing or a disaster. */
import type { Claim, Id, Person, TrueEvent } from '../engine/types.ts';
import { childrenOf, standing, type Village } from './known.ts';
import { num } from './vars.ts';
import { type Draft, familyName, hash, mark, type Vars } from './write.ts';

type Say = () => string | null;
const parentsOf = (p: Person): Id[] => [p.mother, p.reputedFather].filter((x): x is Id => x !== null);
const livedIn = (p: Person, year: number): boolean => p.born <= year && (p.died === null || p.died >= year) && (p.left === null || p.left >= year);

/** Who the two were to each other, who was left, and what became of the one who did it. */
export function sayKilling(v: Village, d: Draft, c: Claim, root: TrueEvent, most: number): string | null {
  const w = v.w, b = c.to?.person === undefined ? undefined : w.people[c.to.person]!, a = c.who?.person === undefined ? undefined : w.people[c.who.person]!;
  if (c.act !== 'killed' || !b || standing(v, root) !== 'known') return null;
  const y = root.year, bage = y - b.born, pick = (salt: string, n: number): number => hash(w.seed, root.id, salt) % n;
  const vars: Vars = { a: a && mark(a.id), b: mark(b.id), bage: num(bage), bhis: b.sex === 'f' ? 'her' : 'his', famone: familyName(v, b.family) };
  const say = (slot: string, more: Vars = {}): Say => () => d.say(slot, { ...vars, ...more });
  const tie: Say[] = [], left: Say[] = [], fate: Say[] = [];
  if (a) {
    const wed = (x: Person, z: Person): TrueEvent | undefined => w.events.find((e) => (e.type === 'marriage' || e.type === 'elopement') && e.year <= y && e.who.some((q) => q.person === x.id) && e.who.some((q) => q.person === z.id));
    const grand = (p: Person): Id[] => parentsOf(p).flatMap((x) => parentsOf(w.people[x]!));
    if (wed(a, b)) tie.push(say('kill.spouses'));
    else if (a.mother !== null && a.mother === b.mother) tie.push(say('kill.siblings'));
    else if (grand(a).some((g) => grand(b).includes(g))) tie.push(say('kill.cousins'));
    else if (a.family === b.family) tie.push(say('kill.house'));
    else {
      const pair = w.events.findLast((e) => (e.type === 'marriage' || e.type === 'elopement') && e.year < y && e.who.every((q) => ![a.id, b.id].includes(q.person) && livedIn(w.people[q.person]!, y))
        && e.who.some((q) => w.people[q.person]!.family === a.family) && e.who.some((q) => w.people[q.person]!.family === b.family));
      if (pair) tie.push(say('kill.inlaws', { s1: mark(pair.who[0]!.person), s2: mark(pair.who[1]!.person) }));
    }
    if (tie.length === 0 && Math.abs(a.born - b.born) <= 1 && a.origin === 'born' && b.origin === 'born') tie.push(say('kill.same-age'));
    if (tie.length === 0 && a.origin === 'castaway') tie.push(say('kill.stranger'));
    const paid = w.events.some((e) => e.year >= y && ['exile', 'execution', 'fine', 'pardon', 'scapegoat', 'bounty'].includes(e.type) && e.who.some((x) => x.person === a.id));
    const ago = v.year - y, years = a.died === null ? 0 : a.died - y;
    const him: Vars = { ahe: a.sex === 'f' ? 'she' : 'he', ahis: a.sex === 'f' ? 'her' : 'his', ahimself: a.sex === 'f' ? 'herself' : 'himself' };
    if (!paid && a.left === null) {
      if (a.died === null && ago >= 5) fate.push(say('kill.free', { ...him, anow: num(v.year - a.born), ago: `${num(ago)} years` }));
      else if (a.died !== null && years >= 8 && w.events.some((e) => e.type === 'death' && e.who[0]!.person === a.id && e.data['how'] === 'age')) fate.push(say('kill.free-died', { ...him, athen: num(a.died - a.born), after: `${num(years)} years` }));
    }
  }
  const chair = w.events.findLast((e) => ['elder', 'elder-contest', 'elder-fall'].includes(e.type) && e.id < root.id);
  if (chair && chair.type !== 'elder-fall' && chair.who[0]!.person === b.id) left.push(say('kill.elder'));
  const kids = childrenOf(v, b).filter((k) => livedIn(k, y) && y - k.born <= 13).length;
  if (kids > 1) left.push(say('kill.children', { kids: `${num(kids)} children` }));
  else if (kids === 1) left.push(say('kill.child'));
  if (left.length === 0 && b.origin === 'castaway') left.push(say('kill.stranger-dead'));
  if (left.length === 0 && bage <= 19) left.push(say('kill.young'));
  if (left.length === 0 && bage >= 62) left.push(say('kill.old'));
  // Fate last, since it is the end of the matter. Which others are told is the seed's choice.
  const early = pick('order', 2) === 0 ? [...tie, ...left] : [...left, ...tie];
  const chosen = [...early.slice(0, fate.length > 0 ? most - 1 : most), ...fate];
  const text = chosen.map((f) => f()).filter((x): x is string => x !== null);
  if (text.length === 0) return null;
  d.cite({ kind: 'person', person: b.id });
  if (a) d.cite({ kind: 'person', person: a.id });
  return text.join(' ');
}

/** What a storm, a hunger, a sickness or a lost boat left behind it. */
export function sayToll(v: Village, d: Draft, c: Claim, root: TrueEvent, most: number): string | null {
  const w = v.w, y = root.year;
  if (!['storm', 'boat-lost', 'plague', 'landslide', 'famine'].includes(root.type) || standing(v, root) !== 'known') return null;
  const dead = root.consequences.flatMap((x) => (x.kind === 'death' ? [w.people[x.person]!] : []));
  // If the village has the number wrong, the small facts would argue with it.
  if (dead.length === 0 || (c.count !== null && c.count !== dead.length)) return null;
  const last = Math.max(y, ...dead.map((p) => p.died!)), gone = new Set(dead.map((p) => p.id));
  const opts: Say[] = [];
  const before = w.census[y - 2], left = w.census[Math.min(last, w.census.length - 1)];
  if (dead.length >= 5 && before !== undefined && left !== undefined && before - left >= dead.length * 0.6 && before - left <= dead.length + 1) opts.push(() => d.say('toll.census', { before: num(before), left: num(left) }));
  const houses = new Map<Id, number>();
  for (const p of dead) houses.set(p.family, (houses.get(p.family) ?? 0) + 1);
  const [fam, k] = [...houses].sort((p, q) => q[1] - p[1] || p[0] - q[0])[0]!;
  if (k >= 3 && k < dead.length) opts.push(() => d.say('toll.house', { famone: familyName(v, fam), k: num(k) }));
  const orphans = [...new Set(dead.flatMap((p) => childrenOf(v, p)))].filter((x) => livedIn(x, last + 1) && last - x.born <= 11 && parentsOf(x).every((id) => gone.has(id) || !livedIn(w.people[id]!, last)));
  if (orphans.length > 1) opts.push(() => d.say('toll.orphans', { k: num(orphans.length) }));
  else if (orphans[0]) { const x = orphans[0]; opts.push(() => { d.cite({ kind: 'person', person: x.id }); return d.say('toll.orphan', { x: mark(x.id), xhe: x.sex === 'f' ? 'she' : 'he', xhim: x.sex === 'f' ? 'her' : 'him' }); }); }
  const end = w.events.find((e) => e.type === 'family-end' && e.year >= y && e.year <= last && gone.has(e.who[0]!.person));
  if (end) opts.unshift(() => { d.cite({ kind: 'event', event: end.id }); return d.say('toll.family-end', { famone: String(end.data['name']), since: String(end.year - Number(end.data['years'])) }); });
  const order = opts.map((f, i) => ({ f, s: hash(w.seed, root.id, i) })).sort((p, q) => p.s - q.s).map((x) => x.f);
  const here = v.year - y >= 50 ? v.adults.filter((p) => p.born <= y - 5 && p.origin !== 'castaway' && p.left === null).sort((p, q) => p.born - q.born || p.id - q.id) : [];
  const chosen = order.slice(0, most);
  if (here.length > 0 && here.length <= 5 && here[0]!.id !== v.editor.id) {
    const x = here[0]!;
    chosen.splice(most - 1, 1, () => { d.cite({ kind: 'person', person: x.id }); return d.say(here.length === 1 ? 'toll.witness' : 'toll.witnesses', { x: mark(x.id), xage: num(v.year - x.born), k: num(here.length) }); });
  }
  const text = chosen.map((f) => f()).filter((x): x is string => x !== null);
  if (text.length > 0) d.cite({ kind: 'event', event: root.id });
  return text.length > 0 ? text.join(' ') : null;
}
