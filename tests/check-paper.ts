/** Checks every issue of one seed. Split over two test files so that they run side by side. */
import { expect } from 'vitest';
import { readingOf } from '../src/engine/objects.ts';
import type { Id, TrueEvent, WorldState } from '../src/engine/types.ts';
import { issueText } from '../src/news/text.ts';
import { seedChoice } from '../src/news/offer.ts';
import { leave } from '../src/news/play.ts';
import { ISSUES, openPress } from '../src/news/press.ts';
import type { Archive, Issue } from '../src/news/types.ts';
import { nextIssue } from './en.ts';

interface Snapshot { issue: Issue; world: WorldState }
/** Every issue with the world as it stood when it was printed. */
function follow(seed: number, objects: boolean, look: (s: Snapshot, a: Archive) => void): { issues: Issue[]; over: number | null } {
  const press = openPress(seed), out: Issue[] = [];
  while (press.issues.length < ISSUES) {
    const issue = nextIssue(press);
    if (!issue) break;
    out.push(issue);
    look({ issue, world: press.world }, press.archive);
    if (objects && issue.number < ISSUES) leave(press.world, issue.number, seedChoice(press.world, issue.number));
  }
  return { issues: out, over: press.world.over };
}
const pieces = (i: Issue): { lines: string[]; sources: Issue['stories'][number]['sources']; name: string }[] => [
  ...i.stories.map((s) => ({ lines: [s.kicker, s.headline, s.deck ?? '', ...s.paragraphs], sources: s.sources, name: `${i.number} ${s.id}` })),
  ...i.items.map((x) => ({ lines: [x.heading, ...x.lines], sources: x.sources, name: `${i.number} ${x.kind}` })),
];
const fullNames = (w: WorldState, id: Id): string => {
  const p = w.people[id]!;
  return `${p.name} ${w.families[p.family]!.name}`;
};

export function checkSeed(seed: number, objects = false): void {
  const { issues, over } = follow(seed, objects, ({ issue, world: w }, archive) => {
    expect(issue.stories.length).toBeGreaterThanOrEqual(3);
    expect(issue.stories.length).toBeLessThanOrEqual(5);
    expect(new Set(issue.stories.map((s) => s.id)).size).toBe(issue.stories.length);
    for (const s of issue.stories) expect(s.paragraphs.length).toBeGreaterThan(0);

    const text = issueText(issue);
    for (const p of pieces(issue)) {
      for (const line of p.lines) {
        expect(line, p.name).not.toMatch(/[{}\u0001\u0002]|undefined|null|NaN|\[object/);
        // Slips that only show once the holes are filled.
        expect(line, p.name).not.toMatch(/\b(in|the|of|a|by|that|to|was|and) \1\b|\bone (person|death) (were|are|have)\b|\bthere (were|are) one\b|\b(no|first|a|this|every) the [A-Z]|\b[Aa] (?!One)[AEIOU][a-z]|\b[Aa]n [BCDFGHJKLMNPQRSTVWXYZ][a-z]/);
        expect(line, p.name).not.toMatch(/ {2}|\.\.(?!\.)| [,.]|,,|\.\u201d? [a-z]/);
      }
      expect(p.lines.slice(1).join(''), p.name).not.toBe('');
      checkSources(w, issue, p.sources, p.name);
    }
    // Nothing may tell the reader which version is true.
    expect(text).not.toMatch(/\b(in truth|in fact|the truth is|actually|really happened|false story|is untrue|the real (story|killer|thief|father)|myth|legend has it)\b/i);
    noSecrets(w, issue);
    noTwice(w, issue, archive);
    noModernNames(w, issue);
    noFinders(w, issue);
    noLateDates(issue);
    noGhosts(w, issue);
    // A duty names its thing only where there is one to name.
    expect(text).not.toMatch(/\buntil the [A-Z][^.]* hurts\b|\btheir\b[^.]{0,60}: it is the rule now/);
    expect(issue.stories.filter((s) => s.id.startsWith('thing-')).length).toBeLessThanOrEqual(2);
  });
  // A village can die out. Its paper then stops, and the issue before was the last.
  expect(issues).toHaveLength(over === null ? ISSUES : Math.floor(over / 100));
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

const NUMBERS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
/** Counting on from the last year named, "five years after that" may not lead beyond the day the paper came out. */
export function noLateDates(issue: Issue): void {
  for (const s of issue.stories) for (const p of s.paragraphs) {
    let year = 0;
    for (const m of p.matchAll(/ of year (\d+)|\b(\w+) years (?:after that|later)\b/g)) {
      if (m[1]) year = Number(m[1]); else if (year > 0) year += Math.max(0, NUMBERS.indexOf(m[2]!.toLowerCase()));
      expect(year, `${s.headline}: ${p}`).toBeLessThanOrEqual(issue.year);
    }
  }
}

/** The dead, and those who rowed away, say nothing today and no longer do anything. */
export function noGhosts(w: WorldState, issue: Issue): void {
  for (const s of issue.stories) {
    const text = s.paragraphs.join('\n').replace(/\u201c[^\u201d]*\u201d/g, '\u201c\u201d');
    const named = w.people.filter((p) => text.includes(fullNames(w, p.id)));
    for (const p of named) {
      if (p.died === null && p.left === null) continue;
      if (named.some((x) => x.id !== p.id && x.name === p.name)) continue;
      expect(text, `${issue.year} ${s.headline}: ${p.name} is ${p.died === null ? 'gone' : `dead since ${p.died}`}`)
        .not.toMatch(new RegExp(`\\b${p.name}(?: ${w.families[p.family]!.name})?(?: the [A-Z]\\w+)?(?:, who)? (?:says?|now walks|is firm|has stopped|has been asked|has asked|has noticed|does not like)\\b`));
    }
  }
  // Nobody is both named and unknown.
  const open = issue.items.filter((i) => i.kind === 'unsettled').flatMap((i) => i.lines).join(' ');
  // Nor is anybody unknown whose name has come out.
  for (const e of w.events) if (e.type === 'secret-out' && e.data['secret'] === 'murder') for (const x of e.who) if (x.role === 'other') expect(open, `${issue.year}: it came out in ${e.year}`).not.toMatch(new RegExp(`${fullNames(w, x.person)}(?!\\w| the [A-Z])[^.]*killer|(?:[Kk]illed|owned up to|the night) ${fullNames(w, x.person)}(?!\\w| the [A-Z])`));
  for (const s of issue.stories) for (const x of s.sources) {
    if (x.kind !== 'belief') continue;
    const c = w.versions[x.version]?.claim;
    if (c?.act === 'killed' && c.who && c.to?.person !== undefined) expect(open, `${issue.year}: the killer is known`).not.toMatch(new RegExp(`(?:killer|killed|owned up)[^.]*${fullNames(w, c.to.person)}|${fullNames(w, c.to.person)}[^.]*killer`));
  }
}

/** What we would call each object. A Mirrora is a person, and to whistle by the sea is an old habit. None of these words may be printed, in any story. */
export const MODERN: Record<string, RegExp> = {
  umbrella: /umbrella|parasol/i, mirror: /\bmirrors?\b|looking[- ]glass/i, clock: /clock|\balarm/i, shoe: /\bshoes?\b|sneaker/i, globe: /globe/i, duck: /\bducks?\b|bath toy/i, glasses: /\bglasses\b|spectacles|\blens/i,
  whistle: /\bwhistles?\b(?! by the sea)|referee/i, lens: /magnif|\blens/i, musicbox: /music(al)?[- ]box/i, bear: /\bteddy|\b(a|the|toy) bears?\b/i, cards: /\bcards?\b/i, ball: /bowling/i, gnome: /gnome/i, teeth: /denture|false teeth/i,
  colander: /colander|sieve|strainer/i, key: /\bkeys?\b/i, cone: /\bcones?\b|traffic/i, compass: /compass/i, cube: /\bcubes?\b|puzzle|\brubik/i, photo: /photo/i, sign: /stop sign|traffic|octagon/i, suitcase: /suitcase|luggage/i,
  phone: /phone|\bscreen|battery/i, tape: /\btape\b|\brulers?\b/i, cushion: /whoopee|cushion|rubber/i, flower: /plastic|artificial/i, plunger: /plunger|toilet/i,
};
export function noModernNames(w: WorldState, issue: Issue): void {
  // A villager may well be called Tape, or Brubik.
  const names = new Set([...w.people.map((p) => p.name), ...w.families.map((f) => f.name)]);
  const text = issueText(issue).replace(/\s+/g, ' ').replace(/\p{L}+/gu, (x) => (names.has(x) ? '' : x));
  for (const [id, word] of Object.entries(MODERN)) expect(text, `${issue.year}: names the ${id}`).not.toMatch(word);
}

/** If the village gives the finding to somebody else, nobody may read who it was. The same goes for a thief who was not caught. */
export function noFinders(w: WorldState, issue: Issue): void {
  // A new section starts a new sentence, also when the last one ended on a headline without a full stop.
  const text = issueText(issue).replace(/\s+/g, ' ').split(/(?<=[.!?]\u201d?)\s|\s(?=-- )/);
  const all = [...new Set([...w.alive.flatMap((id) => w.people[id]!.memory.map((m) => m.version)), ...w.customs.map((c) => c.story)])].flatMap((id) => w.versions[id] ?? []);
  const held = all.filter((v) => v.claim.lore);
  for (const t of w.things) {
    const told = held.filter((v) => v.claim.lore!.thing === t.id), about = told.map((v) => v.claim);
    if (about.length === 0) continue;
    const names = [...new Set(about.map((c) => readingOf(t.kind, c.lore!.reading).name))];
    // A story about something else may name who brought the thing home, and be believed.
    const people = new Set([...about.flatMap((c) => [c.who?.person, c.lore!.turn?.who?.person]), ...all.flatMap(({ claim: c }) => (c.because?.thing === t.id ? [c.because.who.person] : []))]);
    const never = (id: Id, what: RegExp): void => {
      // A namesake of somebody who is credited gives nobody away.
      if (people.has(id) || [...people].some((x) => x !== undefined && fullNames(w, x) === fullNames(w, id))) return;
      for (const line of text) if (line.includes(fullNames(w, id)) && names.some((n) => line.includes(n))) expect(line, `${issue.year}: gives somebody away`).not.toMatch(what);
    };
    // Whoever found it again later is no secret. Whoever the story began with may be.
    for (const root of new Set(told.map((v) => v.roots[0]!))) never(w.events[root]!.who[0]!.person, /\b(finds?|found|came across|brought (it )?home|picked)\b/);
    if (t.hidden !== null) never(w.events[t.hidden]!.who.find((x) => x.role === 'thief')!.person, /./);
  }
}

/** Things the engine knows and the village does not. */
/** One matter, one story and one speaker at a time: no two stories of an issue share any of them. */
function noTwice(w: WorldState, issue: Issue, a: Archive): void {
  const here = a.printed.filter((x) => x.issue === issue.number), claims = here.flatMap((x) => (x.version === null ? [] : [a.versions[x.version]!]));
  const said = issue.stories.flatMap((s) => s.paragraphs.flatMap((l) => [...l.matchAll(/\u201d (?:says|said) ([A-Z]\S+ [A-Z][a-z\u2019']+)/g)].map((m) => m[1]!)));
  for (const [what, xs] of Object.entries<(string | number)[]>({ story: claims.map((v) => v.thread), wonder: claims.flatMap((v) => v.claim.marvel ?? []), object: here.flatMap((x) => x.thing ?? []), speaker: said })) {
    expect(xs.filter((x, i) => xs.indexOf(x) !== i), `${issue.year}: the same ${what} twice`).toEqual([]);
  }
  // Nor may a feud have a murder for its own that nobody has solved: that would say which families it was between.
  for (const x of here) if (x.kind === 'feud') expect(x.roots.filter((r) => w.events[r]!.type === 'murder' && w.events[r]!.data['hidden']), `${issue.year}: ${x.id}`).toEqual([]);
  // What a story has mentioned is no longer news further down. A broken taboo still can be: see the known problems in ROADMAP.md.
  const told = new Set<Id>();
  for (const s of issue.stories) {
    const roots = here.find((x) => x.id === s.id)!.roots;
    expect(roots.filter((r) => told.has(r) && w.events[r]!.type !== 'taboo-broken'), `${issue.year}: ${s.id} had been told already`).toEqual([]);
    for (const r of [...roots, ...s.sources.flatMap((x) => (x.kind === 'event' ? [x.event] : []))]) told.add(r);
  }
}
export function noSecrets(w: WorldState, issue: Issue): void {
  const told = new Set<Id>();
  for (const id of w.alive) for (const m of w.people[id]!.memory) told.add(m.version);
  const cited = pieces(issue).flatMap((p) => p.sources.flatMap((s) => (s.kind === 'event' ? [w.events[s.event]!] : [])));
  const hidden = (e: TrueEvent): boolean => ['affair', 'blackmail', 'jilted', 'loan', 'false-accusation'].includes(e.type)
    || (e.type === 'theft' && !e.data['caught']) || (e.type === 'moved-stones' && !e.data['noticed']) || (e.type === 'birth' && !!e.data['hidden']);
  for (const e of cited) expect(hidden(e), `${issue.year}: ${e.type} ${e.id}`).toBe(false);

  // A sentence that names a hidden killer beside the victim must come from a version people tell.
  const sentences = pieces(issue).flatMap((p) => p.lines).flatMap((l) => l.split(/(?<=[.!?])\s/));
  for (const e of w.events) {
    if (e.type !== 'murder' || !e.data['hidden'] || issue.year - e.year > 100) continue;
    const killer = e.who.find((x) => x.role === 'killer')!.person, victim = e.who.find((x) => x.role === 'victim')!.person;
    const said = [...told].some((v) => { const c = w.versions[v]!.claim; return c.act === 'killed' && [c.who?.person, c.to?.person].includes(killer) && [c.who?.person, c.to?.person].includes(victim); })
      || w.events.some((x) => x.type === 'secret-out' && x.data['secret'] === 'murder' && x.year <= issue.year && x.who.some((q) => q.person === killer));
    if (said) continue;
    for (const line of sentences) {
      if (line.includes(fullNames(w, killer)) && line.includes(fullNames(w, victim))) expect(line, `${issue.year}: names a hidden killer`).not.toMatch(/kill/i);
    }
  }
  // To count it among the fights of a feud would say which family it was.
  for (const s of issue.stories) if (s.id.startsWith('feud-')) for (const src of s.sources) {
    const e = src.kind === 'event' ? w.events[src.event]! : src.kind === 'belief' ? w.events[w.versions[src.version]!.roots[0]!]! : null;
    expect(e?.type === 'murder' && !!e.data['hidden'], `${issue.year}: ${s.id} counts a murder nobody has solved`).toBe(false);
  }
  // A liar who starts a slur is never cited as its author.
  for (const s of issue.stories) for (const src of s.sources) {
    if (src.kind !== 'event' || w.events[src.event]!.type !== 'plot') continue;
    const schemer = w.events[src.event]!.who.find((x) => x.role === 'schemer')!.person;
    expect([s.headline, ...s.paragraphs].join(' ')).not.toContain(fullNames(w, schemer));
  }
}
