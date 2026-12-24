import { describe, expect, it } from 'vitest';
import { createWorld, runThrough, type TrueEvent } from '../src/engine/index.ts';
import { marvelsFor } from '../src/engine/memory/marvels.ts';
import { lifeLines, lives } from '../src/report/lives.ts';
import { MARVEL_FAITH, marvelText } from '../src/report/marvels.ts';
import { chainOf } from '../src/report/legend.ts';
import { describe as say } from '../src/report/words.ts';

const worlds = [11, 12, 13].map((s) => runThrough(createWorld(s), 700));
const events = (type: string): TrueEvent[] => worlds.flatMap((w) => w.events.filter((e) => e.type === type));

describe('marvels and turnabouts', () => {
  it('keep marvels out of the true record', () => {
    for (const w of worlds) {
      expect(JSON.stringify(w.events)).not.toContain('"marvel"');
      for (const v of Object.values(w.versions)) if (!v.change) expect(v.claim.marvel).toBeNull();
    }
  });
  it('add one fitting marvel, and word it', () => {
    let seen = 0;
    for (const w of worlds) for (const v of Object.values(w.versions)) {
      if (v.change?.op !== 'marvel') continue;
      seen++;
      const before = w.versions[v.parents[0]!]!.claim;
      expect(before.marvel).toBeNull();
      expect(marvelsFor(w, before)).toContain(v.claim.marvel);
      expect(MARVEL_FAITH[v.claim.marvel!]).toBeDefined();
      expect(marvelText(w, v.claim, 'A', 'B')).not.toContain('nobody could explain');
      expect(chainOf(w, v).filter((x) => x.change?.op === 'marvel').length).toBe(1);
    }
    expect(seen).toBeGreaterThan(10);
  });
  it('change what happened only for kin, for a rival, or after a very long time', () => {
    let seen = 0;
    for (const w of worlds) for (const v of Object.values(w.versions)) {
      if (v.change?.op !== 'turnabout') continue;
      seen++;
      for (const y of v.change.why) {
        expect(['ancestor', 'family', 'grudge', 'age']).toContain(y.kind);
        if (y.kind === 'age') expect(y.years).toBeGreaterThan(130);
        if (y.kind === 'family') expect(w.people[y.person]!.family).toBe(w.people[v.teller!]!.family);
      }
    }
    expect(seen).toBeGreaterThan(0);
  });
});

describe('causes and motives', () => {
  it('names more than crowding behind famine and sickness', () => {
    for (const type of ['famine', 'plague']) {
      const kinds = new Set(worlds.flatMap((w) => w.events.filter((e) => e.type === type).flatMap((e) => e.causes.map((c) => (c.kind === 'condition' ? c.is : c.kind === 'event' ? w.events[c.event]!.type : c.kind)))));
      expect(kinds.size).toBeGreaterThan(3);
    }
  });
  it('gives every insult a subject', () => {
    const about = new Set(events('quarrel').map((e) => e.data['about']));
    expect(about).not.toContain(undefined);
    expect(about.size).toBeGreaterThan(6);
  });
  it('lets only a witness with a real secret blackmail someone', () => {
    const all = events('blackmail');
    expect(all.length).toBeGreaterThan(0);
    for (const w of worlds) for (const e of w.events) {
      if (e.type !== 'blackmail') continue;
      const src = e.causes.find((c) => c.kind === 'event');
      const squeezed = e.who.find((x) => x.role === 'squeezed')!.person;
      expect(src?.kind === 'event' && w.events[src.event]!.who.some((x) => x.person === squeezed)).toBe(true);
    }
  });
});

describe('lives', () => {
  it('follow one person from birth to death and print cleanly', () => {
    for (const w of worlds) for (const l of lives(w).slice(0, 40)) {
      const p = w.people[l.person]!, end = p.died ?? p.left ?? w.census.length;
      for (const e of l.events) {
        expect(e.who.some((x) => x.person === l.person)).toBe(true);
        expect(e.year).toBeGreaterThanOrEqual(p.born);
        expect(e.year).toBeLessThanOrEqual(end);
      }
      expect(lifeLines(w, l).join('\n')).not.toMatch(/undefined|NaN|\[object/);
    }
  });
  it('can word every true event', () => {
    for (const w of worlds) for (const e of w.events) expect(say(w, e)).not.toMatch(/undefined|NaN|\[object/);
  });
});
