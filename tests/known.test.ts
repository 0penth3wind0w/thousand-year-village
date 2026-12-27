import { beforeAll, describe, expect, it } from 'vitest';
import type { Figure, TrueEvent } from '../src/engine/types.ts';
import { childrenOf, standing, storyOfThing, survey, type Village } from '../src/news/known.ts';
import { seedChoice } from '../src/news/offer.ts';
import { playWorld } from '../src/news/play.ts';
import { en } from './en.ts';

/**
 * What the paper may know. The checks of whole issues see only what happens to be printed, and a leak can wait for years until
 * the one village where it is. Here every event of several histories is asked about, in every century.
 */
interface Asked { v: Village; e: TrueEvent; is: ReturnType<typeof standing> }
const asked: Asked[] = [], villages: Village[] = [];
beforeAll(() => {
  // In 617 somebody finds an object again that they are only said to have found. That is rare.
  for (const seed of [42, 7, 16, 30, 617]) playWorld(seed, 1000, seedChoice, (w, n) => {
    if (w.over !== null || w.alive.length === 0) return;
    const old = structuredClone(w), grown = old.alive.map((id) => old.people[id]!).filter((p) => n * 100 - p.born >= 15);
    if (grown.length === 0) return;
    const v = survey(old, n * 100, grown[0]!, en);
    villages.push(v);
    for (const e of old.events) asked.push({ v, e, is: standing(v, e) });
  });
}, 60_000);

const same = (a: Figure | null, b: Figure | null): boolean => a?.person === b?.person && a?.family === b?.family;
/** Everything of this sort, and there has to be some, or nothing was checked. */
function every(which: (x: Asked) => boolean, holds: (x: Asked) => boolean, least = 1): void {
  const xs = asked.filter(which);
  expect(xs.length).toBeGreaterThanOrEqual(least);
  expect(xs.filter((x) => !holds(x)).map(({ v, e, is }) => `seed ${v.w.seed}, year ${v.year}: ${e.type} ${e.id} is ${is}`).slice(0, 5)).toEqual([]);
}

describe('what the paper may know', () => {
  it('has something of everything', () => {
    for (const is of ['known', 'secret', 'forgotten', 'changed']) every((x) => x.is === is, () => true, 20);
  });
  for (const type of ['affair', 'blackmail', 'jilted', 'loan', 'plot', 'input']) it(`never has ${type} in it`, () => every((x) => x.e.type === type, (x) => x.is === 'secret'));
  it('has no theft that nobody was caught for', () => every((x) => x.e.type === 'theft' && !x.e.data['caught'], (x) => x.is === 'secret'));
  it('has no boundary stones that nobody saw had moved', () => every((x) => x.e.type === 'moved-stones' && !x.e.data['noticed'], (x) => x.is === 'secret'));
  it('has no birth with another father than people think', () => every((x) => x.e.type === 'birth' && !!x.e.data['hidden'], (x) => x.is === 'secret'));
  it('does not say that an accusation was false', () => every((x) => x.e.type === 'false-accusation', (x) => x.is === 'changed'));
  it('does not solve a murder that the village has not', () => every((x) => x.e.type === 'murder' && !!x.e.data['hidden'] && !x.v.byRoot.has(x.e.id), (x) => x.is !== 'known'));
  it('does not solve it either when all talk of it has stopped within a few years', () => {
    const { v, e } = asked.find((x) => x.e.type === 'murder' && x.e.data['hidden'])!;
    expect(standing({ ...v, year: e.year + 5, beliefs: new Map(), byRoot: new Map() }, e)).toBe('secret');
  });
  it('counts a child to the father whom people believe in', () => {
    let hidden = 0;
    for (const v of villages) for (const x of v.w.people) if (x.father !== null && x.father !== x.reputedFather) { hidden++; expect(childrenOf(v, v.w.people[x.father]!).includes(x), `seed ${v.w.seed}: ${x.id}`).toBe(false); }
    expect(hidden).toBeGreaterThan(0);
  });
});

describe('a story that people tell otherwise by now', () => {
  const story = ({ v, e }: Asked) => (e.data['thing'] === undefined ? v.byRoot.get(e.id) : undefined);
  it('is not contradicted by the event as it was', () => every((x) => {
    const b = story(x), first = b && x.v.w.versions[b.thread]!.claim, now = b?.version.claim;
    return !!now && !!first && (now.act !== first.act || now.marvel !== null || !same(now.who, first.who) || !same(now.to, first.to));
  }, (x) => x.is !== 'known', 20));
  it('has taken in other events, which are not told beside it', () => every((x) => x.e.data['thing'] === undefined && !x.v.byRoot.has(x.e.id) && [...x.v.beliefs.values()].some((b) => b.version.roots.includes(x.e.id)), (x) => x.is !== 'known'));
});

describe('what is known of an object', () => {
  const lore = ({ v, e }: Asked) => (e.data['thing'] === undefined ? null : storyOfThing(v, Number(e.data['thing'])));
  it('does not show who truly found it by whose kin claimed it', () => every((x) => {
    const b = lore(x), first = b && x.v.w.versions[b.thread]!.claim;
    return !!b && !!first && x.e.type === 'thing-quarrel' && ['kin', 'field'].includes(String(x.e.data['over'])) && !same(b.version.claim.who, first.who);
  }, (x) => x.is !== 'known'));
  it('names nobody else for what the story says somebody did in that year', () => every((x) => {
    const t = lore(x)?.version.claim.lore?.turn;
    return !!t && t.year === x.e.year && t.who?.person !== undefined && !x.e.who.some((q) => q.person === t.who!.person);
  }, (x) => x.is !== 'known'));
  it('does not let the one who is said to have found it find it again', () => every((x) => {
    const b = lore(x);
    return !!b && x.e.type === 'find' && x.e.id > b.root.id && b.version.claim.who?.person === x.e.who[0]!.person;
  }, (x) => x.is !== 'known'));
});
