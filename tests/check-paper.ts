/** Checks every issue of one seed. Split over two test files so that they run side by side. */
import { expect } from 'vitest';
import type { Id, TrueEvent, WorldState } from '../src/engine/types.ts';
import { issueText } from '../src/news/text.ts';
import { ISSUES, nextIssue, openPress } from '../src/news/press.ts';
import type { Archive, Issue } from '../src/news/types.ts';

interface Snapshot { issue: Issue; world: WorldState }
/** Every issue with the world as it stood when it was printed. */
function follow(seed: number, look: (s: Snapshot, a: Archive) => void): Issue[] {
  const press = openPress(seed), out: Issue[] = [];
  while (press.issues.length < ISSUES) {
    const issue = nextIssue(press);
    if (!issue) continue;
    out.push(issue);
    look({ issue, world: press.world }, press.archive);
  }
  return out;
}
const pieces = (i: Issue): { lines: string[]; sources: Issue['stories'][number]['sources']; name: string }[] => [
  ...i.stories.map((s) => ({ lines: [s.kicker, s.headline, s.deck ?? '', ...s.paragraphs], sources: s.sources, name: `${i.number} ${s.id}` })),
  ...i.items.map((x) => ({ lines: [x.heading, ...x.lines], sources: x.sources, name: `${i.number} ${x.kind}` })),
];
const fullNames = (w: WorldState, id: Id): string => {
  const p = w.people[id]!;
  return `${p.name} ${w.families[p.family]!.name}`;
};

export function checkSeed(seed: number): void {
  const issues = follow(seed, ({ issue, world: w }) => {
    expect(issue.stories.length).toBeGreaterThanOrEqual(3);
    expect(issue.stories.length).toBeLessThanOrEqual(5);
    expect(new Set(issue.stories.map((s) => s.id)).size).toBe(issue.stories.length);
    for (const s of issue.stories) expect(s.paragraphs.length).toBeGreaterThan(0);

    const text = issueText(issue);
    for (const p of pieces(issue)) {
      for (const line of p.lines) {
        expect(line, p.name).not.toMatch(/[{}\u0001\u0002]|undefined|null|NaN|\[object/);
        // Slips that only show once the holes are filled.
        expect(line, p.name).not.toMatch(/\b(in|the|of|a|by|that|to|was|and) \1\b|\bone (person|death) (were|are|have)\b|\bthere (were|are) one\b|\b(no|first|a|this|every) the [A-Z]/);
        expect(line, p.name).not.toMatch(/ {2}|\.\.(?!\.)| [,.]|,,/);
      }
      expect(p.lines.slice(1).join(''), p.name).not.toBe('');
      checkSources(w, issue, p.sources, p.name);
    }
    // Nothing may tell the reader which version is true.
    expect(text).not.toMatch(/\b(in truth|in fact|the truth is|actually|really happened|false story|is untrue|the real (story|killer|thief|father)|myth|legend has it)\b/i);
    noSecrets(w, issue);
  });
  expect(issues).toHaveLength(ISSUES);
}

function checkSources(w: WorldState, issue: Issue, sources: Issue['stories'][number]['sources'], name: string): void {
  expect(sources.length, name).toBeGreaterThan(0);
  for (const s of sources) {
    if (s.kind === 'belief') {
      const v = w.versions[s.version]!;
      expect(v, name).toBeDefined();
      expect(v.roots.length, name).toBeGreaterThan(0);
      for (const r of v.roots) expect(w.events[r]!.year, name).toBeLessThanOrEqual(issue.year);
    } else if (s.kind === 'event') {
      expect(w.events[s.event]!.year, name).toBeLessThanOrEqual(issue.year);
    } else if (s.kind === 'person') expect(w.people[s.person], name).toBeDefined();
    else if (s.kind === 'custom') expect(w.customs[s.custom], name).toBeDefined();
    else expect(s.year, name).toBeLessThanOrEqual(issue.year);
  }
  if (issue.stories.some((s) => `${issue.number} ${s.id}` === name)) expect(sources.some((s) => s.kind !== 'year'), name).toBe(true);
}

/** Things the engine knows and the village does not. */
export function noSecrets(w: WorldState, issue: Issue): void {
  const told = new Set<Id>();
  for (const id of w.alive) for (const m of w.people[id]!.memory) told.add(m.version);
  const cited = pieces(issue).flatMap((p) => p.sources.flatMap((s) => (s.kind === 'event' ? [w.events[s.event]!] : [])));
  const hidden = (e: TrueEvent): boolean => ['affair', 'blackmail', 'jilted', 'loan', 'false-accusation'].includes(e.type)
    || (e.type === 'theft' && !e.data['caught']) || (e.type === 'moved-stones' && !e.data['noticed']) || (e.type === 'birth' && !!e.data['hidden']);
  for (const e of cited) expect(hidden(e), `${issue.year}: ${e.type} ${e.id}`).toBe(false);

  // A sentence that names a hidden killer beside the victim must come from a version people tell.
  const text = issueText(issue).replace(/\s+/g, ' ');
  for (const e of w.events) {
    if (e.type !== 'murder' || !e.data['hidden'] || issue.year - e.year > 100) continue;
    const killer = e.who.find((x) => x.role === 'killer')!.person, victim = e.who.find((x) => x.role === 'victim')!.person;
    const said = [...told].some((v) => { const c = w.versions[v]!.claim; return c.act === 'killed' && [c.who?.person, c.to?.person].includes(killer) && [c.who?.person, c.to?.person].includes(victim); })
      || w.events.some((x) => x.type === 'secret-out' && x.data['secret'] === 'murder' && x.year <= issue.year && x.who.some((q) => q.person === killer));
    if (said) continue;
    for (const line of text.split(/(?<=[.!?])\s/)) {
      if (line.includes(fullNames(w, killer)) && line.includes(fullNames(w, victim))) expect(line, `${issue.year}: names a hidden killer`).not.toMatch(/kill/i);
    }
  }
  // A liar who starts a slur is never cited as its author.
  for (const s of issue.stories) for (const src of s.sources) {
    if (src.kind !== 'event' || w.events[src.event]!.type !== 'plot') continue;
    const schemer = w.events[src.event]!.who.find((x) => x.role === 'schemer')!.person;
    expect([s.headline, ...s.paragraphs].join(' ')).not.toContain(fullNames(w, schemer));
  }
}
