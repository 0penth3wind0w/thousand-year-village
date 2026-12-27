import { describe, expect, it } from 'vitest';
import { createWorld, runThrough } from '../src/engine/index.ts';
import type { Claim, TrueEvent, WorldState } from '../src/engine/types.ts';
import { playGame as play, playWorld } from '../src/news/play.ts';
import { ISSUES, newArchive, openPress } from '../src/news/press.ts';
import { variety } from '../src/news/variety.ts';
import { holes } from '../src/lang/facts.ts';
import { isNamed } from '../src/news/write.ts';
import { EVERY } from '../src/lang/every.ts';
import type { Language } from '../src/lang/language.ts';
import type { Village } from '../src/news/known.ts';
import { noModernNames, noSecrets } from './check-paper.ts';
import { advance, BANK, en, nextIssue, playGame, printAll, printIssue } from './en.ts';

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

  it('prints the same in small steps as in whole centuries', () => {
    const press = openPress(11);
    while (press.issues.length < 3) advance(press, 7);
    const whole = openPress(11);
    for (let i = 0; i < 3; i++) nextIssue(whole);
    expect(press.issues).toEqual(whole.issues);
    expect(JSON.stringify(press.world)).toBe(JSON.stringify(whole.world));
  });

  it('quotes nobody as a witness to something before their time', () => {
    let checked = 0, later = 0;
    for (const seed of [3, 12]) {
      const press = openPress(seed);
      while (press.issues.length < ISSUES) {
        const issue = nextIssue(press), w = press.world;
        for (const s of issue?.stories ?? []) {
          const first = s.sources[0]!;
          if (first.kind !== 'belief' || !w.versions[first.version]) continue;
          const root = w.events[w.versions[first.version]!.roots[0]!]!;
          if (root.year <= issue!.year - 100) continue;
          if (s.fragments.some((f) => f.startsWith('quote.later'))) { later++; continue; }
          if (!s.fragments.some((f) => /^quote\.(disaster|crime|kindness|feat|blood)/.test(f))) continue;
          const said = s.paragraphs.join(' ').match(/ said [^.]*?, (\d+)/);
          if (!said) continue;
          checked++;
          expect(issue!.year - Number(said[1]), `${seed} ${issue!.year} ${s.headline}`).toBeLessThanOrEqual(root.year - 6);
        }
      }
    }
    expect(checked).toBeGreaterThan(5);
    expect(later).toBeGreaterThan(0);
  }, 20_000);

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

/** The village as it stood when this issue was printed. */
const villageAt = (seed: number, issue: number): WorldState => { let w: WorldState | null = null; playWorld(seed, issue * 100, undefined, (x, n) => { if (n === issue) w = structuredClone(x); }); return w!; };
/** These cases are too rare to wait for, so each is arranged. Every one of them goes wrong when the line that prevents it is taken away. */
describe('one issue', () => {
  it('has a wonder once, even if it is told of three disasters', () => {
    const w = villageAt(7, 3), a = newArchive(), held = new Set(w.alive.flatMap((id) => w.people[id]!.memory.map((m) => m.version)));
    const same = [...held].map((id) => w.versions[id]!).filter((v) => ['plague', 'storm'].includes(v.claim.act));
    for (const v of same) v.claim.marvel = 'bell';
    expect(new Set(same.map((v) => v.thread)).size).toBeGreaterThan(1);
    printIssue(w, a, 3);
    expect(a.printed.filter((x) => x.version !== null && a.versions[x.version]!.claim.marvel === 'bell')).toHaveLength(1);
  });
  it('has an object once, even if there is a faith about it and nobody knows its story any more', () => {
    const w = villageAt(22, 3), a = newArchive(), faith = w.customs.find((c) => c.kind === 'religion' && c.ended === null && w.versions[c.story]!.claim.lore)!;
    const t = w.things[w.versions[faith.story]!.claim.lore!.thing]!;
    for (const id of w.alive) w.people[id]!.memory = w.people[id]!.memory.filter((m) => w.versions[m.version]!.claim.lore?.thing !== t.id);
    // It stands where everybody can see it, and is new.
    Object.assign(t, { state: 'common', hidden: null, holder: null, place: 0 });
    w.events[t.left]!.year = 201;
    printIssue(w, a, 3);
    expect(a.printed.filter((x) => x.thing === t.id).map((x) => x.id)).toEqual([`faith-${faith.id}`]);
  });
  it('tells of the fights of a feud, unless nobody remembers them as they were', () => {
    let told = 0;
    for (const seed of [3, 42]) {
      const press = openPress(seed);
      for (let issue = nextIssue(press); issue; issue = press.issues.length < ISSUES ? nextIssue(press) : null) for (const s of issue.stories) if (s.id.startsWith('feud-')) {
        const [start, ...fights] = press.archive.printed.find((x) => x.issue === issue!.number && x.id === s.id)!.roots;
        const cited = new Set(s.sources.map((x) => (x.kind === 'event' ? x.event : x.kind === 'belief' ? press.world.versions[x.version]?.roots[0] : undefined)));
        expect(cited.has(start)).toBe(true);
        if (fights.length === 0) continue;
        told++;
        expect(fights.some((x) => cited.has(x)), `seed ${seed}, ${issue.year}: ${s.id}`).toBe(true);
      }
    }
    expect(told).toBeGreaterThan(1);
  }, 20_000);
  /** Nobody ever found out who did it. With `one`, a single person still talks of it, or it would have a story of its own. */
  const unsolved = (w: WorldState, e: TrueEvent, one: boolean): void => {
    expect(e.type).toBe('murder');
    e.data['hidden'] = 1;
    const threads = new Set<number>();
    for (const v of Object.values(w.versions)) if (v.roots[0] === e.id && v.claim.act === 'killed') { Object.assign(v.claim, { who: null, marvel: null }); threads.add(v.thread); }
    let left = one ? 1 : Infinity;
    for (const id of w.alive) { const p = w.people[id]!; p.memory = p.memory.filter((m) => !threads.has(m.thread) || (w.year - p.born >= 20 && left-- > 0)); }
  };
  const feudOf = (w: WorldState, e: TrueEvent): string => `feud-${e.who.map((x) => w.people[x.person]!.family).sort((a, b) => a - b).join('-')}`;
  it('does not count a murder that nobody has solved among the fights of a feud', () => {
    const roots = (hide: boolean): number[] => {
      const w = villageAt(11, 1), e = w.events[527]!, a = newArchive();
      if (hide) unsolved(w, e, true);
      printIssue(w, a, 1);
      return a.printed.find((x) => x.id === feudOf(w, e))!.roots;
    };
    expect(roots(false)).toContain(527);
    expect(roots(true)).not.toContain(527);
  });
  it('does not say that two houses are at it again because of a murder that nobody has solved', () => {
    const w = villageAt(13, 2), e = w.events[1452]!;
    for (const x of w.events) if (x.type === 'murder' && x.year > 100) unsolved(w, x, false);
    const feud = printIssue(w, newArchive(), 2)!.stories.find((s) => s.id === feudOf(w, e))!;
    expect(feud).toBeDefined();
    expect(feud.sources.some((s) => (s.kind === 'event' ? s.event === e.id : s.kind === 'belief' && w.versions[s.version]!.roots[0] === e.id))).toBe(false);
  });
});

it('the check for modern names finds one, and lets a villager be called Tape', () => {
  const w = villageAt(42, 1), issue = printIssue(w, newArchive(), 1)!;
  const says = (line: string): (() => void) => () => noModernNames(w, { ...issue, stories: [{ ...issue.stories[0]!, paragraphs: [line] }, ...issue.stories.slice(1)] });
  expect(says('Nobody spoke.')).not.toThrow();
  for (const x of ['It was an umbrella.', 'Umbrella, they said.', 'They found a tape in the field.', 'The dog had the rubber duck.']) expect(says(x), x).toThrow(/names the/);
  expect(says('Who killed Tape Nouskow?')).toThrow(/names the tape/);
  w.people[0]!.name = 'Tape';
  expect(says('Who killed Tape Nouskow?')).not.toThrow();
  expect(says('Tape found an umbrella.')).toThrow(/names the umbrella/);
});

describe('names in print', () => {
  it('are found as they are printed, and only as whole words', () => {
    expect(en.news.uses('It costs nothing to keep the Sun\u2019s Thumb covered.', "the Sun's Thumb")).toBe(true);
    expect(en.news.uses('The Sun\u2019s Thumb is gone.', "the Sun's Thumb")).toBe(true);
    expect(en.news.uses('A villager called Skinda was seen.', 'the Skin')).toBe(false);
    expect(en.news.uses('A villager called Skinda was seen.', 'Skin')).toBe(false);
  });
  it('are not found inside the name of somebody else', () => {
    const all = ['Ira Drarrand', 'Ira Drarrand the Second'];
    expect(isNamed('Ira Drarrand the Second came home.', all[0]!, all)).toBe(false);
    expect(isNamed('Ira Drarrand the Second came home, and Ira Drarrand did not.', all[0]!, all)).toBe(true);
    expect(isNamed('Ira Drarrand the Second came home.', all[1]!, all)).toBe(true);
  });
  it('stand between single quotes in a headline that is quoted', () => {
    const { issues } = playGame(112813).press, issue = issues.find((i) => i?.stories.some((s) => s.paragraphs.some((p) => /\u201c[^\u201d]*\u2018/.test(p))));
    expect(issue).toBeDefined();
    for (const i of issues) for (const s of i?.stories ?? []) for (const p of s.paragraphs) expect(p).not.toMatch(/\u201c[^\u201d]*\u201c/);
  }, 20_000);
});

describe('an obituary', () => {
  // In Japanese and Chinese these deeds do not begin with whoever did them.
  it('has room for every bad deed in every language', () => {
    const w = createWorld(1), [a, b] = w.people, at = { act: 'seized', who: { person: a!.id }, to: { person: b!.id }, place: null, thing: 'land', count: null, because: null, moral: null, marvel: null } as unknown as Claim;
    const deed = (L: Language, c: Partial<Claim>): string | null | undefined => L.news.hole('deed', { deed: { is: 'deed', claim: { ...at, ...c }, person: a!.id } }, { w, L } as unknown as Village);
    for (const L of Object.values(EVERY)) for (const c of [{}, { thing: 'stones' }, { act: 'hoarded', to: null }, { act: 'betrayed' }, { act: 'betrayed', to: null }, { act: 'founded', to: null, count: 20 }] as Partial<Claim>[]) {
      const said = deed(L, c), at = `${L.about.code} ${JSON.stringify(c)}: ${said}`;
      expect(said, at).toBeTruthy();
      expect(said, at).not.toContain(`\u0001${a!.id}\u0002`);
    }
  });
  it('says where it has a deed from', () => {
    const notes = playGame(127001).press.issues.flatMap((i) => i?.items ?? []).filter((x) => x.kind === 'obituary' && x.fragments.some((y) => y.startsWith('obit.deed')));
    expect(notes.length).toBeGreaterThan(0);
    for (const x of notes) expect(x.sources.some((y) => y.kind === 'belief'), x.lines.join(' ')).toBe(true);
  }, 20_000);
});

describe('an issue that repeats nothing', () => {
  it.each([[EVERY.en, 114009, 500], [EVERY.en, 114018, 500], [EVERY.ja, 135007, 800], [EVERY.ja, 114214, 300]] as const)('has no sentence of one note in another: case %#', (L, seed, year) => {
    const i = play(seed, L).press.issues.find((x) => x?.year === year)!, notes = i.items.flatMap((x) => x.lines).concat(i.stories.flatMap((s) => s.paragraphs));
    // A word or two may come again.
    const all = notes.flatMap((t) => [...new Set(L.news.sentences(t))]).filter((x) => x.length > (L.about.code === 'ja' ? 8 : 24));
    expect(all.filter((x, n) => all.indexOf(x) !== n)).toEqual([]);
  }, 20_000);
  it('quotes an old headline once', () => {
    const { issues } = playGame(132022).press;
    for (const i of issues) {
      const text = (i?.stories ?? []).map((s) => s.paragraphs.join(' ')).join(' ');
      for (const old of issues) for (const s of old && i && old.year < i.year ? old.stories : []) if (en.news.cites(text, s.headline)) expect(text.split(s.headline.replace(/\u201c/g, '\u2018').replace(/\u201d/g, '\u2019')).length, `${i!.year}: ${s.headline}`).toBe(2);
    }
  }, 20_000);
});
