import { describe, expect, it } from 'vitest';
import { addInput, createWorld, load, runThrough, save, stepSeason } from '../src/engine/index.ts';
import { accountOf } from '../src/engine/memory/claims.ts';
import { objectKind, OBJECTS } from '../src/engine/objects.ts';
import type { WorldState } from '../src/engine/types.ts';
import { OBJECT_LINES } from '../src/news/bank/objects/index.ts';
import { HINTS } from '../src/news/bank/objects/hints.ts';
import { offer, readChoices, seedChoice, writeChoices, type Choice } from '../src/news/offer.ts';
import { leave, playGame, playWorld } from '../src/news/play.ts';
import { nextIssue, openPress, printAll } from '../src/news/press.ts';
import { holes } from '../src/news/write.ts';
import { fateOf } from '../src/report/fates.ts';
import { chainOf, traceable } from '../src/report/legend.ts';
import { MODERN } from './check-paper.ts';

const worlds = [42, 9311, 9312].map((seed) => playWorld(seed));

describe('objects as data', () => {
  it('are at least 24, each with four readings, uses, and words of their own', () => {
    expect(OBJECTS.length).toBeGreaterThanOrEqual(24);
    expect(new Set(OBJECTS.map((o) => o.id)).size).toBe(OBJECTS.length);
    const names = OBJECTS.flatMap((o) => o.readings.map((r) => r.name));
    expect(new Set(names).size).toBe(names.length);
    for (const o of OBJECTS) {
      expect(new Set(o.readings.map((r) => r.mood)).size, o.id).toBe(4);
      expect(o.uses.length, o.id).toBe(3);
      for (const part of ['short', 'look', 'quote']) expect(OBJECT_LINES[`thing.${o.id}.${part}`], `${o.id} ${part}`).toBeDefined();
      if (o.wakes) expect(OBJECT_LINES[`thing.${o.id}.woke`], o.id).toBeDefined();
      for (const r of o.readings) for (const part of ['fresh', 'old', 'tell']) expect(OBJECT_LINES[`thing.${o.id}.${r.key}.${part}`], `${o.id} ${r.key} ${part}`).toBeDefined();
      expect(MODERN[o.id], o.id).toBeDefined();
      expect(HINTS[o.id], o.id).toBeDefined();
    }
  });
  it('never use a modern name where the village can hear it', () => {
    for (const o of OBJECTS) for (const r of o.readings) for (const [id, word] of Object.entries(MODERN)) {
      expect([r.name, r.gloss, r.ban, r.duty, r.feast?.name, r.feast?.act, ...o.uses].join(' | '), id).not.toMatch(word);
    }
    for (const [slot, texts] of Object.entries(OBJECT_LINES)) for (const t of texts) for (const word of Object.values(MODERN)) expect(t, slot).not.toMatch(word);
  });
  it('have a line without a place or a time for every find, so that no story is left with a hole', () => {
    for (const o of OBJECTS) expect(OBJECT_LINES[`thing.${o.id}.look`]!.some((t) => !holes(t).includes('place')), o.id).toBe(true);
  });
});

describe('an object on the island', () => {
  it('can be found and believed, whichever it is', () => {
    const at = save(runThrough(createWorld(9310), 100));
    for (const o of OBJECTS) {
      const w = load(at);
      addInput(w, { year: 101, kind: 'object', object: o.id, place: w.places.find((p) => p.kind === 'field')!.id });
      while (w.things[0]?.thread == null && w.year < 260) stepSeason(w);
      const t = w.things[0]!;
      expect(t.thread, o.id).not.toBeNull();
      const v = Object.values(w.versions).find((x) => x.thread === t.thread)!;
      expect(w.events[v.roots[0]!]!.type, o.id).toBe('find');
      expect(v.claim.lore!.thing, o.id).toBe(t.id);
    }
  }, 30_000);
  it('has a story that goes back to the true find and to the day it was left', () => {
    let seen = 0;
    for (const w of worlds) for (const v of Object.values(w.versions)) {
      expect(traceable(w, v)).toBe(true);
      if (!v.claim.lore) continue;
      seen++;
      const root = w.events[v.roots[0]!]!;
      expect(root.type).toBe('find');
      expect(root.data['thing']).toBe(v.claim.lore.thing);
      expect(chainOf(w, v)[0]!.claim.act).toBe(accountOf(w, root)!.act);
      let e = root;
      for (let i = 0; i < 400 && e.type !== 'input'; i++) { const c = e.causes.find((x) => x.kind === 'event' && w.events[x.event]!.data['thing'] === v.claim.lore!.thing); expect(c).toBeDefined(); e = w.events[(c as { event: number }).event]!; }
      expect(e.type).toBe('input');
      expect(e.data['object']).toBe(w.things[v.claim.lore.thing]!.kind);
    }
    expect(seen).toBeGreaterThan(40);
  });
  it('changes one thing at a time, and says why', () => {
    const ops = new Set<string>();
    for (const w of worlds) for (const v of Object.values(w.versions)) {
      if (!v.claim.lore || !v.change) continue;
      ops.add(v.change.op);
      expect(v.change.why.length).toBeGreaterThan(0);
      const old = w.versions[v.parents[0]!]!;
      expect(v.claim).not.toEqual(old.claim);
      // News about the object is added to its story. It is not a distortion.
      expect(v.depth).toBe(v.change.op === 'sequel' ? old.depth : old.depth + 1);
      if (v.change.op !== 'merge') expect(v.parents.length).toBe(1);
    }
    expect([...ops].sort()).toEqual(expect.arrayContaining(['marvel', 'sequel', 'turnabout']));
  });
  it('is only an object: marvels stay in the stories', () => {
    for (const w of worlds) {
      expect(JSON.stringify(w.events)).not.toContain('"marvel"');
      expect(JSON.stringify(w.things)).not.toContain('marvel');
    }
  });
  it('is in one place at a time, and in no more than one house', () => {
    for (const w of worlds) for (const t of w.things) {
      const houses = Object.values(w.households).filter((h) => h.items.some((i) => i.thing === t.id));
      expect(houses.length).toBe(t.state === 'held' ? 1 : 0);
      expect(fateOf(w, t).fate).toBeTruthy();
    }
  });
  it('changes nothing when none is left', () => {
    const w = playWorld(9313, 300, () => null), plain = runThrough(createWorld(9313), 300);
    expect(JSON.stringify(w)).toBe(JSON.stringify(plain));
    expect(w.things).toEqual([]);
  });
});

describe('choices', () => {
  it('offer three objects and four places, never the same object twice in a game', () => {
    for (const w of [createWorld(1), createWorld(9314)]) {
      const seen = new Set<string>();
      for (let n = 1; n <= 9; n++) {
        const o = offer(w, n);
        expect(o.objects.length).toBe(3); expect(o.places.length).toBe(4);
        expect(new Set(o.places.map((p) => p.id)).size).toBe(4);
        for (const x of o.objects) { expect(seen.has(x.id)).toBe(false); seen.add(x.id); }
      }
    }
  });
  it('are written in the address and read back, and nonsense is left out', () => {
    const all: Choice[] = [{ object: 'umbrella', place: 3 }, null, { object: 'clock', place: 0 }];
    expect(writeChoices(all)).toBe('umbrella.3,-,clock.0');
    expect(readChoices(writeChoices(all), 9)).toEqual(all);
    expect(readChoices('', 9)).toEqual([]);
    expect(readChoices('umbrella.3,sword.1,clock.2', 9)).toEqual([all[0]]);
    expect(readChoices('-,-,-', 2)).toEqual([null, null]);
  });
  it('give the same papers every time', () => {
    const a = playGame(9315), b = playGame(9315, (_, n) => a.choices[n - 1]!);
    expect(JSON.stringify(b.press.issues)).toBe(JSON.stringify(a.press.issues));
    expect(JSON.stringify(b.press.world)).toBe(JSON.stringify(a.press.world));
    // Known from the start, as when a shared address is opened, or told one century at a time: the same game.
    expect(JSON.stringify(printAll(9315, a.press.world.inputs))).toBe(JSON.stringify(a.press.issues));
  }, 20_000);
  it('leave every issue already printed as it was', () => {
    const never = playGame(9316, () => null).press.issues, first = playGame(9316).press.issues;
    const late = playGame(9316, (w, n) => (n === 5 ? { object: offer(w, n).objects[0]!.id, place: offer(w, n).places[0]!.id } : null)).press.issues;
    expect(JSON.stringify(late.slice(0, 5))).toBe(JSON.stringify(never.slice(0, 5)));
    expect(JSON.stringify(first[0])).toBe(JSON.stringify(never[0]));
    expect(JSON.stringify(late.slice(5))).not.toBe(JSON.stringify(never.slice(5)));
  }, 20_000);
  it('go into a saved game', () => {
    const press = openPress(9317);
    nextIssue(press);
    leave(press.world, 1, seedChoice(press.world, 1) ?? { object: 'clock', place: 1 });
    const again = JSON.parse(JSON.stringify(press)) as typeof press;
    expect(nextIssue(again)).toEqual(nextIssue(press));
    const w: WorldState = press.world;
    expect(objectKind(w.things[0]!.kind)).toBeDefined();
  });
});
