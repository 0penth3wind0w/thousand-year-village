import { describe, expect, it } from 'vitest';
import { createWorld, runThrough } from '../src/engine/index.ts';
import type { TrueEvent } from '../src/engine/types.ts';
import { BANK } from '../src/news/bank/index.ts';
import { newArchive, nextIssue, openPress, printAll, printIssue } from '../src/news/press.ts';
import { variety } from '../src/news/variety.ts';
import { holes } from '../src/news/write.ts';
import { noSecrets } from './check-paper.ts';

describe('the newspaper', () => {
  it('prints the same ten issues for the same seed', () => {
    const first = printAll(42);
    expect(JSON.stringify(printAll(42))).toBe(JSON.stringify(first));
    expect(first[0]!.stories[0]!.headline).not.toBe(nextIssue(openPress(43))!.stories[0]!.headline);
  }, 20_000);

  it('prints the same after the archive and the world have been saved and loaded', () => {
    const press = openPress(7);
    for (let i = 0; i < 4; i++) nextIssue(press);
    const again = JSON.parse(JSON.stringify(press)) as typeof press;
    expect(nextIssue(again)).toEqual(nextIssue(press));
  });

  it('only reads the world', () => {
    const w = runThrough(createWorld(42), 300), before = JSON.stringify(w);
    const archive = newArchive();
    printIssue(w, archive, 3);
    expect(JSON.stringify(w)).toBe(before);
  });

  it('refuses to print a century that has not been lived', () => {
    expect(() => printIssue(runThrough(createWorld(42), 120), newArchive(), 2)).toThrow();
  });

  it('prints no paper when nobody is left', () => {
    const w = runThrough(createWorld(42), 100);
    w.over = 90;
    expect(printIssue(w, newArchive(), 1)).toBeNull();
  });

  it('changes its name and voice with the village, and follows its stories', () => {
    for (const seed of [42, 7, 101]) {
      const run = printAll(seed), v = variety(seed, run);
      expect(v.names).toBeGreaterThanOrEqual(3);
      expect(Object.keys(v.voices).length).toBeGreaterThanOrEqual(2);
      expect(v.followed).toBeGreaterThanOrEqual(2);
      expect(Object.keys(v.kinds).length).toBeGreaterThanOrEqual(10);
      expect(v.repeatStories).toBeLessThan(0.2);
    }
  }, 30_000);

  it('has a leak check that can catch a leak', () => {
    // Find a killing nobody has solved, and print the killer's name beside the victim's.
    const w = runThrough(createWorld(42), 100), issue = printIssue(w, newArchive(), 1)!;
    const [a, b] = [w.people[1]!, w.people[2]!];
    w.events.push({ ...w.events[0]!, id: w.events.length, type: 'murder', year: 95, data: { hidden: 1 }, who: [{ role: 'killer', person: a.id }, { role: 'victim', person: b.id }] } satisfies TrueEvent);
    expect(() => noSecrets(w, issue)).not.toThrow();
    const name = (p: typeof a): string => `${p.name} ${w.families[p.family]!.name}`;
    issue.stories[0]!.paragraphs.push(`${name(a)} killed ${name(b)}.`);
    expect(() => noSecrets(w, issue)).toThrow();
  });

  it('keeps every fragment tidy', () => {
    for (const [slot, texts] of Object.entries(BANK)) {
      expect(texts.length, slot).toBeGreaterThan(0);
      expect(new Set(texts).size, `${slot} says the same thing twice`).toBe(texts.length);
      for (const t of texts) {
        expect(t.trim(), slot).toBe(t);
        expect(t.replace(/\{\w+\}/g, 'x'), slot).not.toMatch(/[{}]|\u2014| {2}/);
        expect((t.match(/"/g) ?? []).length % 2, `${slot}: ${t}`).toBe(0);
        for (const h of holes(t)) expect(h, slot).toMatch(/^[a-z]+[A-Za-z0-9]*$/);
      }
    }
  });
});
