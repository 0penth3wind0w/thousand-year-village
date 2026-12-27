import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { OBJECTS } from '../src/engine/objects.ts';
import { allLines, finished } from '../src/finale/index.ts';
import { openPress } from '../src/news/press.ts';
import { faults, step } from '../src/finale/retold.ts';
import { judge } from '../src/finale/secrets.ts';
import { factsOf } from '../src/finale/things.ts';
import { checkFinale, finaleFor } from './check-finale.ts';
import { en, finaleOf, LINES, MARVELS, nextIssue, Pen, TRUTHS } from './en.ts';

const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(join(dir, f.name)) : [join(dir, f.name)]));

describe('the finale', () => {
  it('is known to nobody who writes the paper, the engine or the reports', () => {
    for (const dir of ['src/news', 'src/engine', 'src/report', 'src/island']) for (const f of files(dir)) expect(readFileSync(f, 'utf8'), f).not.toMatch(/from '[^']*finale/);
  });
  it('is not there before the last issue has been printed', () => {
    const p = openPress(48001);
    nextIssue(p);
    expect(finished(p)).toBe(false);
    expect(() => finaleOf(p)).toThrow('not been printed');
  });
  it('knows what every object was and what is to be said of every reading', () => {
    for (const o of OBJECTS) {
      expect(TRUTHS[o.id], o.id).toBeDefined();
      expect(Object.keys(TRUTHS[o.id]!.near).sort(), o.id).toEqual(o.readings.map((r) => r.key).sort());
      if (o.wakes) expect(TRUTHS[o.id]!.woke, o.id).toBeDefined();
    }
  });
  it('is written without em dashes, straight dashes for them, or the word "legend"', () => {
    const all = [...Object.values(LINES).flat(), ...Object.values(MARVELS).flat(), ...Object.values(TRUTHS).flatMap((t) => [t.head, ...t.what, ...Object.values(t.near), t.stays])];
    for (const t of all) expect(t).not.toMatch(/\u2014|\u2013| - |\blegend/i);
  });
  it('does not read or change anything it should leave alone, and is the same twice', () => {
    const { press, f } = finaleFor(48002), was = JSON.stringify(press);
    expect(finaleOf(press)).toEqual(f);
    expect(JSON.stringify(press)).toBe(was);
    // The world has forgotten most beliefs. The finale works without any of them.
    expect(finaleOf({ ...press, world: { ...press.world, versions: {} } })).toEqual(f);
  });
  it('would not get a lie past these tests', () => {
    const { press, f } = finaleFor(48002), entry = f.sections[0]!.entries.find((e) => e.id.startsWith('thing-') && e.blocks[0]!.type === 'text')!, b = entry.blocks[0]!;
    if (b.type !== 'text') throw new Error('No text');
    const line = b.lines.find((l) => l.kind === 'true' && l.people.length > 0)!, text = line.text, people = line.people;
    line.people = [...people, press.world.people.length - 1];
    expect(() => checkFinale(press, f)).toThrow();
    line.people = people; line.text = `${text} That was in year 1.`;
    expect(() => checkFinale(press, f)).toThrow();
    line.text = text;
    checkFinale(press, f);
  });
  it('has a proper end for a village that died out', () => {
    const { press, f } = finaleFor(43001), last = press.world.events.findLast((e) => e.type === 'death')!;
    expect(f.over).toBe(616);
    checkFinale(press, f);
    expect(f.ending.paragraphs[0]![0]!.events).toContain(last.id);
    expect(f.sections.some((s) => s.id === 'things')).toBe(true);
    expect(JSON.stringify(f.sections)).not.toMatch(/still going|To this day/);
  });
  it('has headlines that were wrong beside those that were right', () => {
    const ids = finaleFor(48003).f.sections.flatMap((x) => x.entries.map((e) => e.id));
    expect(ids).toContain('heads-wrong');
    expect(ids).toContain('heads-right');
  });
  it('has something to say to a player who left nothing', () => {
    const { press, f } = finaleFor(48003, () => null);
    checkFinale(press, f);
    expect(f.sections[0]!.id).toBe('legends');
    expect(f.sections[0]!.entries.length).toBe(4);
    expect(f.marks.every((m) => /^[A-Z]$/.test(m.label))).toBe(true);
    expect(f.ending.paragraphs.length).toBeGreaterThan(1);
  });
  it('has something to say about a thing that was left too late to be found', () => {
    const { press, f } = finaleFor(48004, (w, n) => (n === 9 ? { object: 'duck', place: w.places.find((p) => p.kind === 'marsh' || p.kind === 'cliff')!.id } : null));
    checkFinale(press, f);
    const e = f.sections.flatMap((s) => s.entries).find((x) => x.id === 'thing-0')!;
    expect(e.title.text).toBe('It was a duck.');
    expect(f.ending.paragraphs.flat().some((l) => l.kind === 'true')).toBe(true);
  });
  it('does not count a slander of the elder as a true story', () => {
    const { press, f } = finaleFor(912304), p = new Pen(press.world, press.archive, press.issues);
    const lies = press.archive.printed.filter((x) => x.version === null && press.world.events[x.roots[0]!]!.type === 'plot');
    expect(lies.length).toBe(1);
    expect(judge(p, lies[0]!)).toBe('wrong');
    checkFinale(press, f);
  });
  it('finds no fault with a first account of anything', () => {
    const { press } = finaleFor(48002), p = new Pen(press.world, press.archive, press.issues);
    for (const v of Object.values(press.archive.versions)) if (v.parents.length === 0 && !v.claim.lore) expect(faults(p, v), String(v.id)).toEqual([]);
  });
  it('does not count somebody who saw a thing on a visit among those who found it', () => {
    const { press } = finaleFor(48002), p = new Pen(press.world, press.archive, press.issues);
    const visits = press.world.events.filter((e) => e.type === 'find' && e.data['why'] === 'visiting');
    expect(visits.length).toBeGreaterThan(0);
    const finds = press.world.things.flatMap((t) => factsOf(p, t).finds);
    expect(finds.length).toBeGreaterThan(0);
    for (const e of visits) expect(finds).not.toContain(e);
  });
  it('blames nobody for a story that only went on', () => {
    const { press } = finaleFor(48002), p = new Pen(press.world, press.archive, press.issues);
    const later = Object.values(press.archive.versions).filter((v) => v.change?.op === 'sequel' && v.parents.some((x) => press.archive.versions[x]));
    expect(later.length).toBeGreaterThan(0);
    for (const v of later) expect(step(p, v), String(v.id)).toBeNull();
  });
});

describe('the lines of the finale', () => {
  const src = files('src/finale').map((f) => readFileSync(f, 'utf8')).join('\n'), begun = [...src.matchAll(/`([a-z][\w.-]*)\$\{/g)].map((m) => m[1]!);
  it('are all asked for by some code', () => {
    for (const slot of Object.keys(LINES)) expect(src.includes(`'${slot}'`) || begun.some((x) => slot.startsWith(x)), slot).toBe(true);
  });
  const text = (seed: number): string => { const { press, f } = finaleFor(seed); checkFinale(press, f); return allLines(f).map((l) => l.text).join('\n'); };
  it('say when the paper left out a name it did not have', () => expect(text(124410)).toMatch(/This paper left the name out, because it did not have it|The paper could not say who it was/), 20_000);
  it('are not repeated under the headlines', () => { const { press, f } = finaleFor(136023); checkFinale(press, f); }, 20_000);
  // Here a story did have a name in it, and it was not the right one.
  it('and do not say it otherwise', () => expect(text(134110)).toMatch(/It was Aca Laekar\.(?![^\n]*\n?.*(?:left the name out|could not say who))/), 20_000);
  it('say when a killer was thanked for something else', () => expect(text(124407)).toMatch(/Chelaka is remembered, for something else/), 20_000);
  it('introduce the shorter entries, and give no reason where there is no short name for one', () => {
    const { press, f } = finaleFor(124407), w = press.world, elder = w.events.find((e) => e.type === 'elder')!, harvest = w.events.find((e) => e.type === 'harvest-failure')!;
    expect(LINES['things.rest']).toContain(f.sections.find((s) => s.id === 'things-rest')!.intro[0]!.text);
    expect(en.report.brief(w, elder)).toBeNull();
    expect(en.report.brief(w, harvest)).toMatch(/failed harvest/);
  }, 20_000);
  it('tell of a copy', () => expect(text(129001)).toMatch(/Irka Mevar (carved a likeness|made another)/), 20_000);
  it('know a name with an apostrophe when they see it in print', () => {
    const { f } = finaleFor(112831), x = f.sections.flatMap((s) => s.entries).find((e) => /Sun.s Thumb/.test(e.kicker))!;
    const rows = x.blocks.flatMap((b) => (b.type === 'rows' ? b.rows : [])), row = rows.find((r) => r.from <= 1000 && r.to >= 1000)!;
    expect(row.lines.map((l) => l.text).join()).not.toMatch(new RegExp(LINES['silence']!.map((l) => l.replace(/\./g, '\\.')).join('|')));
  }, 20_000);
  it('do not say that a thing was passed over when another story named it', () => {
    const { f } = finaleFor(500001), x = f.sections.flatMap((s) => s.entries).find((e) => /Round Cricket/.test(e.kicker))!, rows = x.blocks.flatMap((b) => (b.type === 'rows' ? b.rows : []));
    expect(LINES['passing']).toContain(rows.at(-1)!.lines[0]!.text);
  }, 20_000);
  it('and the paper write a name with a curly apostrophe', () => {
    const { press, f } = finaleFor(112831);
    expect(f.sections.flatMap((s) => s.entries.map((e) => e.kicker)).concat(f.marks.map((m) => m.says), press.issues.map((i) => i?.paper.name ?? '')).join()).not.toMatch(/'/);
  }, 20_000);
});
