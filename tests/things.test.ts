import { speakerVars } from '../src/news/chain.ts';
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

describe('the paper about an object', () => {
  const games = [9318, 9319, 9320].map((seed) => playGame(seed).press);
  const thingOf = (id: string): number => Number(id.replace('thing-', ''));

  it('always has something to say of what was left since the last number', () => {
    let seen = 0;
    for (const { world: w, issues } of games) for (const t of w.things) {
      const left = w.events[t.left]!.year, issue = issues[Math.ceil(left / 100) - 1];
      if (!issue) continue;
      const kind = objectKind(t.kind)!, find = w.events.find((e) => e.type === 'find' && e.data['thing'] === t.id);
      if (!find || find.year > issue.year) continue;
      seen++;
      if (issue.stories.some((x) => x.id === `thing-${t.id}`)) continue;
      // It can be known by its looks, or by a name or a meaning the village gives it.
      const text = JSON.stringify(issue).replaceAll('\u2019', "'"), signs = [...OBJECT_LINES[`thing.${t.kind}.short`]!, ...kind.readings.flatMap((r) => [r.name, r.gloss])];
      expect(signs.some((x) => text.includes(x)), `${w.seed}: the ${t.kind}, year ${issue.year}`).toBe(true);
    }
    expect(seen).toBeGreaterThan(20);
  });
  it('does not put a big thing where only a small one fits', () => {
    for (const { world: w, issues } of games) for (const i of issues) for (const s of i?.stories ?? []) {
      if (!s.id.startsWith('thing-') || objectKind(w.things[thingOf(s.id)]!.kind)!.size !== 'tall') continue;
      expect(s.paragraphs.join(' ')).not.toMatch(/on the shelf where|behind the flour|under (one|his|her|the left) arm|a heavy coat/);
    }
    for (const texts of Object.values(OBJECT_LINES)) for (const t of texts) expect(t).not.toMatch(/behind the flour|under (one|\{ahis\}|the left) arm|under \{ahis\} coat|its shelf/);
  });
  it('does not visit a thing that is gone', () => {
    let gone = 0;
    for (const seed of [9318, 9321]) {
      const p = openPress(seed);
      while (p.issues.length < 10) {
        const i = nextIssue(p);
        if (!i) break;
        for (const s of i.stories) {
          const t = s.id.startsWith('thing-') ? p.world.things[thingOf(s.id)]! : null;
          if (!t || t.state === 'held' || t.state === 'common' || t.hidden !== null) continue;
          gone++;
          for (const f of s.fragments) expect(f, `${seed} ${i.year}`).not.toMatch(/^thing\.(now\.(house|elder|stands)|used|looks)|^quote\.thing\.(use|awe|dread|delight)/);
          for (const f of s.fragments.filter((x) => /^(thing|close)\./.test(x))) expect(holes(OBJECT_LINES[f.split('#')[0]!]?.[Number(f.split('#')[1])] ?? ''), f).not.toContain('it');
        }
        if (i.number < 10) leave(p.world, i.number, seedChoice(p.world, i.number));
      }
    }
    expect(gone).toBeGreaterThan(2);
  }, 20_000);
  it('names the thing in its rules, and only gives a family to speakers who have one', () => {
    let rules = 0;
    for (const { issues } of games) for (const i of issues) for (const s of i?.stories ?? []) {
      const text = s.paragraphs.join(' ');
      if (/the rule that (no one may|everyone must)/.test(text)) { rules++; expect(text).not.toMatch(/the rule that (no one may|everyone must) \w+ (it|him|them)\b/); }
    }
    expect(rules).toBeGreaterThan(5);
    const p = openPress(9318);
    nextIssue(p);
    const w = p.world, v = { w, year: w.year } as Parameters<typeof speakerVars>[0];
    for (const id of w.alive) {
      const x = w.people[id]!, k = speakerVars(v, x);
      if (x.spouse === null) expect([k['wife'], k['husband'], k['inlaw']]).toEqual([undefined, undefined, undefined]);
      if (x.children.length === 0) expect([k['children'], k['son'], k['granddaughter']]).toEqual([undefined, undefined, undefined]);
    }
  });
  it('leaves behind everything the finale needs to set it beside the truth', () => {
    let beliefs = 0, lost = 0;
    for (const { world: w, archive: a } of games) {
      for (const p of a.printed) {
        for (const r of p.roots) expect(w.events[r], p.headline).toBeDefined();
        if (p.id.startsWith('thing-')) expect(p.thing).toBe(thingOf(p.id));
        if (p.version === null) continue;
        beliefs++;
        if (!w.versions[p.version]) lost++;
        // From the version in print, one retelling at a time, back to the first account and the true event.
        let v = a.versions[p.version]!;
        expect(v, p.headline).toBeDefined();
        for (const r of v.roots) expect(w.events[r]).toBeDefined();
        while (v.parents.length > 0) { expect(v.change).not.toBeNull(); v = a.versions[v.parents[0]!]!; expect(v).toBeDefined(); }
        expect(v.id).toBe(v.thread);
      }
      expect(JSON.parse(JSON.stringify(a))).toEqual(a);
    }
    expect(beliefs).toBeGreaterThan(80);
    // The world alone would not do: it has dropped many of them by the end.
    expect(lost).toBeGreaterThan(20);
  });
});
