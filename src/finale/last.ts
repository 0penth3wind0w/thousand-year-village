/** The last moment of the game. */
import { objectKind } from '../engine/objects.ts';
import type { Custom, Id, Person, TrueEvent } from '../engine/types.ts';
import type { Fact, Facts } from '../lang/facts.ts';
import { count, only, person, year } from '../news/vars.ts';
import { errandOf, type Life, trueName } from './things.ts';
import type { Finale, Line } from './types.ts';
import { type Pen, r, some } from './pen.ts';

/** A living person who comes down from this one, by true blood, and the births in between. A child if there is one. */
export function heirOf(p: Pen, from: Id): { heir: Person; n: number; births: TrueEvent[] } | null {
  const depth = new Map<Id, { n: number; up: Id | null }>([[from, { n: 0, up: null }]]);
  // People are listed in the order of their birth, so parents come first.
  for (const x of p.w.people) {
    const ups = [x.mother, x.father].filter((y): y is Id => y !== null && depth.has(y));
    if (ups.length > 0 && !depth.has(x.id)) { const up = ups.sort((a, b) => depth.get(a)!.n - depth.get(b)!.n || a - b)[0]!; depth.set(x.id, { n: depth.get(up)!.n + 1, up }); }
  }
  const age = (x: Person): number => p.now - x.born;
  const fit = (x: Person): number => (age(x) >= 6 && age(x) <= 12 ? 0 : age(x) > 12 ? age(x) - 12 : 40 + 6 - age(x));
  const heir = p.w.alive.filter((id) => depth.has(id) && id !== from).map((id) => p.person(id)).sort((a, b) => fit(a) - fit(b) || a.id - b.id)[0];
  if (!heir) return null;
  const line = new Set<Id>();
  for (let x: Id | null = heir.id; x !== null; x = depth.get(x)!.up) line.add(x);
  return { heir, n: depth.get(heir.id)!.n, births: p.w.events.filter((e) => e.type === 'birth' && line.has(r(e, 'child')!)) };
}

/** What a rule makes people do, and the name the village has for the thing it is about. */
function duty(p: Pen, c: Custom): Fact {
  const m = c.moral, kind = m.thing === undefined ? null : p.w.things[m.thing]!.kind;
  return { is: 'rule', moral: m, kind, reading: kind === null ? null : objectKind(kind)!.readings.find((x) => m.act !== undefined && [x.ban, x.duty].includes(m.act))?.key ?? null };
}

export function lastMoment(p: Pen, facts: readonly Life[]): Finale['ending'] {
  return p.w.over === null ? alive(p, facts) : deserted(p, facts);
}

function alive(p: Pen, facts: readonly Life[]): Finale['ending'] {
  const found = facts.filter((f) => f.first), rules = p.w.customs.filter((c) => c.ended === null && (c.moral.kind === 'must-act' || c.moral.kind === 'shun-act' || c.moral.kind === 'thing-feast') && p.version(c.story));
  const kept = rules.filter((c) => c.moral.thing !== undefined).sort((a, b) => (a.moral.kind === 'must-act' ? 0 : 1) - (b.moral.kind === 'must-act' ? 0 : 1) || a.begun - b.begun)[0] ?? (facts.length === 0 ? rules[0] : undefined);
  const here = (f: Life): boolean => f.t.state === 'held' || f.t.state === 'common', out = (f: Life): boolean => ['lying', 'buried', 'sunk'].includes(f.t.state);
  const best = [...found].sort((a, b) => b.score - a.score);
  const about = facts.find((f) => f.t.id === kept?.moral.thing) ?? best.find(here) ?? best.find(out) ?? facts.find(out) ?? best[0];

  // From whoever truly picked it up to somebody who is alive tonight.
  // The same object as below if it has been there long enough, or else the oldest of those told in full.
  const long = (f: Life): boolean => p.now - f.first!.year >= 150;
  const tries = [...(about?.first && long(about) ? [about] : []), ...best.slice(0, 4).sort((a, b) => a.first!.year - b.first!.year), ...best].map((f) => ({ f, line: heirOf(p, f.first!.who[0]!.person) })).find((x) => x.line && x.line.n > 0);
  const root = p.w.events.find((e) => e.type === 'founding')!, first: Line[] = [];
  if (tries) {
    const e = tries.f.first!, { heir, n, births } = tries.line!;
    const vars: Facts = { ...p.who('f', e.who[0]!.person, e.year), ...p.who('c', heir.id, p.now), y: year(e.year), place: p.place(e.place), true: trueName(tries.f.t), errand: errandOf(e), n: count(n) };
    first.push(...some(p.say('true', 'last.line', vars, { events: [tries.f.left, e, ...births] }), p.say('voice', 'last.ignorant', p.who('c', heir.id))));
  } else {
    const got = root.who.map((x) => ({ x: x.person, line: heirOf(p, x.person) })).filter((x) => x.line).sort((a, b) => (a.x === r(root, 'leader') ? -1 : 0) - (b.x === r(root, 'leader') ? -1 : 0) || a.x - b.x)[0];
    if (got) {
      const { heir, n, births } = got.line!;
      first.push(...some(p.say('true', 'last.line-founder', { ...p.who('f', got.x), ...p.who('c', heir.id, p.now), place: p.place(root.place), n: count(n), others: count(Number(root.data['count']) - 1) }, { events: [root, ...births] })));
    }
  }

  const second: Line[] = [];
  if (kept) {
    const cite = { events: [p.event(kept.event)], versions: [kept.story] }, rule = duty(p, kept);
    const thing = p.w.things.find((t) => t.id === kept.moral.thing), end = thing?.state === 'gone' ? p.event(thing.last!) : null;
    second.push(...some(kept.moral.kind === 'must-act' && end ? p.say('true', 'last.rule-gone', { rule, it: trueName(thing!), gy: year(end.year) }, { ...cite, events: [...cite.events, end] }) : kept.moral.kind === 'must-act' ? p.say('true', 'last.rule', { rule, always: only(true, p.now - kept.begun >= 80) }, cite) : kept.moral.kind === 'shun-act' ? p.say('true', 'last.ban', { rule }, cite) : p.say('true', 'last.feast', { name: only({ is: 'feast', name: kept.moral.name! }, kept.moral.name) }, cite)));
  } else if (about) {
    const t = about.t, cite = { events: [about.left, ...(t.last === null ? [] : [t.last])] }, vars: Facts = { it: trueName(about.t), spot: p.place(t.place), errand: t.place === null ? undefined : { is: 'passing', of: t.state === 'buried' ? 'digging' : p.w.places[t.place]!.kind } };
    if (t.state === 'held') { const h = p.w.households[t.holder!]; if (h) second.push(...some(p.say('true', 'last.held', { ...vars, ...p.who('k', h.head) }, cite))); }
    else if (t.state === 'common') second.push(...some(p.say('true', t.place === null ? 'last.elder' : 'last.stands', vars, cite)));
    else if (t.state !== 'gone') second.push(...some(p.say('true', 'last.ground', vars, cite)));
    else second.push(...some(p.say('voice', facts.every((f) => f.t.state === 'gone') ? 'last.gone' : 'last.gone')));
  }
  if (facts.length === 0) {
    const child = first.length > 0 ? p.person(first[0]!.people.at(-1)!) : null;
    return { title: p.kicker({ is: 'year', year: p.now }), paragraphs: [some(p.say('voice', 'last.nothing'), p.say('voice', 'last.nothing-after')), first, second, some(p.say('voice', 'last.nothing-end', { c: child ? person(child.id) : { is: 'someone', family: null } }))].filter((x) => x.length > 0) };
  }
  return { title: p.kicker({ is: 'year', year: p.now }), paragraphs: [first, second, some(about?.t.state === 'gone' ? null : p.say('voice', 'last.close')), some(p.say('voice', 'last.nobody'))].filter((x) => x.length > 0) };
}

function deserted(p: Pen, facts: readonly Life[]): Finale['ending'] {
  const w = p.w, last = w.events.findLast((e) => e.type === 'death' || e.type === 'departure' || e.type === 'exile')!, who = last.who.find((x) => ['dead', 'leaver', 'guilty'].includes(x.role))!.person, person = p.person(who);
  const most = Math.max(...w.census), top = w.census.indexOf(most) + 1;
  const vars: Facts = { ...p.who('p', who, last.year), y: year(last.year) };
  const first = some(p.say('true', person.died === null ? 'last.over-left' : 'last.over', vars, { events: [last] }), p.say('paper', 'last.over-before', { n: count(most), y: year(top) }), p.say('voice', 'last.over-how'));
  const still = facts.filter((f) => f.t.state !== 'gone');
  const second = still.length > 0 ? some(p.say('true', 'last.over-things', { list: { is: 'objects', kinds: still.map((f) => f.t.kind) } }, { events: still.map((f) => f.left) }), p.say('voice', 'last.over-end')) : some(p.say('voice', 'last.over-gone'), p.say('voice', facts.length > 0 ? 'last.over-end' : 'last.over-nothing'));
  return { title: p.kicker({ is: 'after', year: last.year }), paragraphs: [first, second, some(p.say('voice', facts.length > 0 ? 'last.nobody' : 'last.over-nothing-end'))].filter((x) => x.length > 0) };
}
