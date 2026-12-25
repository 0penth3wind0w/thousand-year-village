import { describe, expect, it } from 'vitest';
import { createWorld, runThrough, type Version } from '../src/engine/index.ts';
import { accountOf } from '../src/engine/memory/claims.ts';
import { work } from '../src/engine/systems/land.ts';
import { BAD_DEEDS } from '../src/engine/memory/claims.ts';
import { chainOf, legends, legendText, traceable, verdict } from '../src/report/legend.ts';
import { whyText } from '../src/report/tell.ts';
import { full } from '../src/report/words.ts';

const worlds = [1, 2, 3, 6].map((s) => runThrough(createWorld(s), 700));

describe('legend traceability', () => {
  it('traces every stored belief back to a true event', () => {
    for (const w of worlds) {
      const all = Object.values(w.versions);
      expect(all.length).toBeGreaterThan(20);
      for (const v of all) expect(traceable(w, v)).toBe(true);
    }
  });
  it('starts every chain with an honest account of its root event', () => {
    for (const w of worlds) for (const v of Object.values(w.versions)) {
      const first = chainOf(w, v)[0]!;
      const e = w.events[first.roots[0]!]!;
      expect(first.change).toBeNull();
      expect(first.claim.act).toBe(accountOf(w, e)!.act);
      expect(first.year).toBeGreaterThanOrEqual(e.year);
    }
  });
  it('records exactly one change, with a reason, at every retelling', () => {
    for (const w of worlds) for (const v of Object.values(w.versions)) {
      if (!v.change) { expect(v.parents).toEqual([]); continue; }
      expect(v.change.why.length).toBeGreaterThan(0);
      expect(v.parents.length).toBe(v.change.op === 'merge' ? 2 : 1);
      const old = w.versions[v.parents[0]!]!;
      expect(v.claim).not.toEqual(old.claim);
      expect(v.year).toBeGreaterThanOrEqual(old.year);
      expect(v.depth).toBe(old.depth + 1);
      for (const p of v.parents) for (const r of w.versions[p]!.roots) expect(v.roots).toContain(r);
      if (v.change.op === 'exaggerate') expect({ ...v.claim, count: 0 }).toEqual({ ...old.claim, count: 0 });
    }
  });
  it('keeps everything that people, families, customs and events refer to', () => {
    for (const w of worlds) {
      const has = (id: number): void => { expect(w.versions[id]).toBeDefined(); };
      for (const id of w.alive) for (const m of w.people[id]!.memory) { has(m.version); expect(w.versions[m.version]!.thread).toBe(m.thread); }
      for (const f of w.families) for (const m of f.lore) has(m.version);
      for (const c of w.customs) { has(c.founding); has(c.story); }
      for (const e of w.events) for (const c of e.causes) if (c.kind === 'belief') has(c.version);
    }
  });
  it('prints every legend, naming its true event and each step', () => {
    for (const w of worlds) for (const l of legends(w)) {
      const text = legendText(w, l);
      expect(text).toContain(`of year ${w.events[l.version.roots[0]!]!.year}`);
      expect(text.match(/Changed:/g)!.length).toBe(l.chain.length - 1);
      expect(text).not.toMatch(/undefined|NaN|\[object/);
    }
  });
});

describe('distortion', () => {
  it('uses all seven kinds of change', () => {
    const kinds = new Set(worlds.flatMap((w) => Object.values(w.versions)).map((v: Version) => v.change?.op));
    for (const k of ['swap-name', 'exaggerate', 'moral', 'merge', 'blame', 'marvel', 'turnabout']) expect(kinds).toContain(k);
  });
  it('blames only people the teller held a grudge against', () => {
    for (const w of worlds) for (const v of Object.values(w.versions)) {
      if (v.change?.op !== 'blame') continue;
      const why = v.change.why.find((x) => x.kind === 'grudge');
      expect(why).toBeDefined();
      if (why?.kind === 'grudge') expect(w.events[why.event]!.year).toBeLessThanOrEqual(v.year);
    }
  });
});

describe('customs', () => {
  it('grow from a believed story and are recorded as events', () => {
    for (const w of worlds) {
      expect(w.customs.length).toBeGreaterThan(0);
      for (const c of w.customs) {
        expect(w.versions[c.founding]!.claim.moral).not.toBeNull();
        expect(w.events[c.event]!.causes.some((x) => x.kind === 'belief')).toBe(true);
      }
    }
  });
  it('change later events', () => {
    const caused = worlds.flatMap((w) => w.events.filter((e) => e.causes.some((c) => c.kind === 'custom' || c.kind === 'belief') && !e.type.startsWith('custom')));
    expect(new Set(caused.map((e) => e.type)).size).toBeGreaterThan(4);
  });
  it('a taboo really closes a fishing ground', () => {
    const catchOf = (closed: boolean): number => {
      const w = runThrough(createWorld(4), 100);
      for (const p of w.places) if (['cove', 'reef'].includes(p.kind)) p.stock = p.name === w.places[3]!.name ? 1 : 0.2;
      w.customs = closed ? [{ id: 0, kind: 'taboo', moral: { kind: 'shun-place', place: 3 }, thread: 0, founding: 0, story: 0, begun: 90, ended: null, event: 0, was: [], season: 0, weak: 0, breaches: 0, parts: [], keeper: null, breach: null }] : [];
      const before = Object.values(w.households).reduce((n, h) => n + h.food, 0);
      work(w, 1);
      return Object.values(w.households).reduce((n, h) => n + h.food, 0) - before;
    };
    expect(catchOf(true)).toBeLessThan(catchOf(false));
  });
});

describe('verdicts and reasons', () => {
  it('clears a person who was falsely accused of a theft', () => {
    let seen = 0;
    for (const w of worlds) for (const v of Object.values(w.versions)) {
      const e = w.events[v.roots[0]!]!, id = v.claim.who?.person;
      if (e.type !== 'false-accusation' || v.roots.length > 1 || id === undefined) continue;
      const role = (r: string): number | undefined => e.who.find((x) => x.role === r)?.person;
      if (id !== role('accused')) continue;
      seen++;
      // Kin sometimes turn the theft into a kindness, but it still never happened.
      const clear = v.claim.act === 'took-for-poor' ? 'never took anything, for the poor or otherwise' : 'was innocent';
      expect(verdict(w, v)).toContain(`${full(w, id)} ${clear}. The thief was ${full(w, role('thief')!)}.`);
    }
    expect(seen).toBeGreaterThan(0);
  });
  it('gives a hero and a culprit different reasons for joining a disaster', () => {
    let good = 0, bad = 0;
    for (const w of worlds) for (const v of Object.values(w.versions)) {
      const why = v.change?.why.find((x) => x.kind === 'deserved');
      if (!why || !v.claim.because) continue;
      const guilty = BAD_DEEDS.has(v.claim.because.deed);
      if (guilty) bad++; else good++;
      expect(whyText(w, v, why)).toContain(guilty ? 'deserved it' : 'a hero');
    }
    expect(good).toBeGreaterThan(0);
    expect(bad).toBeGreaterThan(0);
  });
});
