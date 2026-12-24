import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { addInput, createWorld, engineOf, load, replay, runThrough, save, saveRecipe, stepSeason, type WorldState } from '../src/engine/index.ts';
import { kindly } from '../src/engine/names.ts';
import { random, seedRng } from '../src/engine/rng.ts';
import { chronicle } from '../src/report/chronicle.ts';
import { measure } from '../src/report/metrics.ts';

const run = (seed: number, years: number): WorldState => runThrough(createWorld(seed), years);

describe('generator', () => {
  it('stays in range and is evenly spread', () => {
    const s = seedRng(7);
    const bins = new Array<number>(10).fill(0);
    for (let i = 0; i < 20000; i++) { const r = random(s); expect(r >= 0 && r < 1).toBe(true); bins[Math.floor(r * 10)]!++; }
    for (const b of bins) expect(Math.abs(b - 2000)).toBeLessThan(200);
  });
});

describe('determinism', () => {
  it('gives an identical history for the same seed', () => {
    expect(save(run(42, 400))).toBe(save(run(42, 400)));
  });
  it('is not disturbed by reading or by another world running alongside', () => {
    const a = createWorld(5), b = createWorld(6);
    for (let i = 0; i < 800; i++) { stepSeason(a); stepSeason(b); if (i % 200 === 0) { chronicle(a); measure(a); } }
    expect(save(a)).toBe(save(run(5, 200)));
  });
  it('gives clearly different histories for different seeds', () => {
    const texts = [1, 2, 3, 4, 5, 6].map((s) => {
      const w = run(s, 300);
      return w.events.filter((e) => e.weight >= 3.5).map((e) => `${e.year}:${e.type}`);
    });
    for (let i = 0; i < texts.length; i++) for (let j = 0; j < i; j++) {
      const shared = texts[i]!.filter((x) => texts[j]!.includes(x)).length;
      expect(shared / texts[i]!.length).toBeLessThan(0.15);
    }
  });
});

describe('save and resume', () => {
  it('continues exactly, even from the middle of a year', () => {
    const whole = run(9, 500);
    let part = createWorld(9);
    for (let i = 0; i < 733; i++) stepSeason(part);
    part = load(save(part));
    expect(save(runThrough(part, 500))).toBe(save(whole));
  });
  it('resumes at every century boundary, as the game will', () => {
    let w = createWorld(11);
    for (let day = 1; day <= 5; day++) w = load(save(runThrough(w, day * 100)));
    expect(save(w)).toBe(save(run(11, 500)));
  });
  it('rebuilds a game exactly from its short recipe', () => {
    const w = runThrough(createWorld(12), 300);
    addInput(w, { year: 320, kind: 'object', object: 'mirror' });
    runThrough(w, 450);
    stepSeason(w); stepSeason(w);
    const recipe = saveRecipe(w);
    expect(recipe.length).toBeLessThan(500);
    expect(save(replay(recipe))).toBe(save(w));
    expect(save(runThrough(replay(recipe), 600))).toBe(save(runThrough(w, 600)));
    expect(engineOf(recipe)).toBe(w.engine);
    expect(() => replay(recipe.replace(w.engine, '0.0.1'))).toThrow(/engine 0.0.1/);
  });
  it('refuses a save from another engine version', () => {
    const w = createWorld(1);
    w.engine = '0.0.0';
    expect(() => load(JSON.stringify(w))).toThrow(/engine/);
  });
});

describe('player inputs', () => {
  it('accepts dated inputs up front or later, with the same result', () => {
    const input = { year: 101, kind: 'object', object: 'a brass compass' } as const;
    const early = runThrough(createWorld(3, [input]), 200);
    const late = runThrough(createWorld(3), 100);
    addInput(late, input);
    runThrough(late, 200);
    expect(save(late)).toBe(save(early));
    expect(early.events.filter((e) => e.type === 'input').map((e) => e.year)).toEqual([101]);
    expect(() => addInput(late, input)).toThrow(/already passed/);
  });
});

describe('people', () => {
  const worlds = [1, 2, 3, 4].map((s) => run(s, 600));
  it('starts with 20 founders', () => { expect(createWorld(8).alive.length).toBe(20); });
  it('gives nobody a name that would spoil the page', () => {
    for (const [is, want] of [['Fukal', 'Fokal'], ['Vesa', 'Vesa'], ['Pusha', 'Pusha']] as const) expect(kindly(is)).toBe(want);
  });
  it('has valid family trees', () => {
    for (const w of worlds) for (const p of w.people) {
      expect(p.id).toBe(w.people.indexOf(p));
      expect(new Set(p.traits).size).toBe(3);
      expect(p.want && p.secret).toBeTruthy();
      if (p.origin === 'born') { expect(p.mother).not.toBeNull(); expect(p.father).not.toBeNull(); }
      for (const [id, sex] of [[p.mother, 'f'], [p.father, 'm']] as const) {
        if (id === null) continue;
        const parent = w.people[id]!;
        expect(parent.sex).toBe(sex);
        expect(parent.children).toContain(p.id);
        const age = p.born - parent.born;
        expect(age).toBeGreaterThanOrEqual(14);
        expect(age).toBeLessThanOrEqual(sex === 'f' ? 50 : 75);
        if (parent.died !== null) expect(p.born).toBeLessThanOrEqual(parent.died);
      }
      if (p.died !== null) expect(p.died).toBeGreaterThanOrEqual(p.born);
      expect((p.died ?? p.left ?? w.year) - p.born).toBeLessThan(115);
    }
  });
  it('never lets close kin have children', () => {
    for (const w of worlds) for (const p of w.people) {
      if (p.mother === null || p.father === null) continue;
      const m = w.people[p.mother]!, f = w.people[p.father]!;
      const up = (x: typeof m): number[] => [x.mother, x.father].filter((i): i is number => i !== null);
      expect(up(m).some((x) => up(f).includes(x))).toBe(false);
      expect(up(m).includes(f.id) || up(f).includes(m.id)).toBe(false);
    }
  });
  it('keeps households and marriages consistent', () => {
    for (const w of worlds) {
      const housed = Object.values(w.households).flatMap((h) => h.members);
      expect([...housed].sort((a, b) => a - b)).toEqual([...w.alive].sort((a, b) => a - b));
      for (const h of Object.values(w.households)) expect(h.members).toContain(h.head);
      for (const id of w.alive) {
        const p = w.people[id]!;
        expect(p.died === null && p.left === null).toBe(true);
        if (p.spouse !== null) expect(w.people[p.spouse]!.spouse).toBe(id);
      }
    }
  });
  it('leaves exactly the living, the dead and the departed', () => {
    for (const w of worlds) expect(w.people.filter((p) => p.died === null && p.left === null).length).toBe(w.alive.length);
  });
});

describe('events', () => {
  it('only point back to earlier events, and are linked both ways', () => {
    const w = run(2, 600);
    for (const e of w.events) for (const c of e.causes) {
      if (c.kind !== 'event') continue;
      expect(c.event).toBeLessThan(e.id);
      expect(w.events[c.event]!.consequences).toContainEqual({ kind: 'event', event: e.id });
    }
  });
  it('have a cause for every notable event except the founding', () => {
    const w = run(2, 600);
    expect(w.events.filter((e) => e.weight >= 3 && e.type !== 'founding' && e.causes.length === 0)).toEqual([]);
  });
});

describe('purity', () => {
  it('uses nothing outside the engine and no engine-dependent maths', () => {
    const files = ['src/engine', 'src/engine/systems', 'src/engine/memory', 'src/report', 'src/news'].flatMap((d) => {
      try { return readdirSync(d).filter((f) => f.endsWith('.ts')).map((f) => `${d}/${f}`); } catch { return []; }
    });
    expect(files.length).toBeGreaterThan(12);
    for (const f of files) {
      const text = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
      expect(text, f).not.toMatch(/Math\.(random|pow|exp|log|sin|cos|tan|cbrt|hypot)|\*\*|\bDate\b|performance|localeCompare|toLocale|\bfetch\b|\bprocess\b|\bwindow\b|\bdocument\b|from 'node:/);
    }
  });
});
