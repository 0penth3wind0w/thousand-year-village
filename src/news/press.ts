/** Printing: one issue from the world as it stands, and all ten for a seed. */
import { createWorld, runThrough } from '../engine/index.ts';
import type { Id, Person, PlayerInput, WorldState, Version } from '../engine/types.ts';
import { angles, faithName, writeStory, type Angle, type Context } from './angles.ts';
import { writeItems } from './items.ts';
import { survey } from './known.ts';
import { MOST } from './things.ts';
import type { Archive, Issue, Story } from './types.ts';
import { chooseEditor, paperFor, temper } from './voice.ts';
import { Desk, hash } from './write.ts';
import type { Language } from '../lang/language.ts';

export const ISSUES = 10;
export const YEARS_PER_ISSUE = 100;
export const newArchive = (): Archive => ({ used: {}, printed: [], versions: {}, papers: [], open: [], buried: [], founding: null });

/**
 * Print the issue for the century that has just ended. The world must stand at the end of
 * year `issue` x 100. The world is only read; the archive is updated. Null if nobody is left to print it.
 */
export function printIssue(w: WorldState, archive: Archive, issue: number, L: Language): Issue | null {
  const year = issue * YEARS_PER_ISSUE;
  if (w.census.length !== year && w.over === null) throw new Error(`The world is at year ${w.census.length}, not ${year}`);
  const editor = w.over === null ? chooseEditor(w, year) : null;
  if (!editor) return null;
  const v = survey(w, year, editor, L);
  const voice = temper(v, archive);
  const desk = new Desk(v, archive, issue, voice, { village: L.names.village(w.village), island: L.names.island(w.island), faith: faithName(v) });
  const paper = paperFor(v, desk);

  const quoted = new Set<Id>([editor.id]);
  const inPrint = new Set<Id>();
  const speakers = (want: (p: Person) => boolean, salt: string): Person | null => {
    const pool = v.adults.filter((p) => !quoted.has(p.id) && !inPrint.has(p.id) && year - p.born >= 16 && want(p));
    // Rather not another Getarr in a story about Gerrit.
    const like = (x: Person): number => [...inPrint].filter((id) => w.people[id]!.name.slice(0, 2) === x.name.slice(0, 2)).length;
    const p = pool.sort((a, b) => like(a) - like(b) || hash(w.seed, year, salt, a.id) - hash(w.seed, year, salt, b.id))[0] ?? null;
    if (p) quoted.add(p.id);
    return p;
  };
  let objects = 0;
  const about = new Set<Id>(), taken = new Set<Id>(), threads = new Set<Id>(), marvels = new Set<string>(), kinds: Record<string, number> = {}, topics: Record<string, number> = {};
  const lastKinds = new Set(archive.printed.filter((p) => p.issue === issue - 1).map((p) => p.kind));
  const lastLead = archive.printed.filter((p) => p.lead).at(-1);
  // What has led before, and what has run often, makes way for the rest.
  const led: Record<string, number> = {}, ran: Record<string, number> = {};
  for (const p of archive.printed) { ran[p.kind] = (ran[p.kind] ?? 0) + 1; if (p.lead) led[p.kind] = (led[p.kind] ?? 0) + 1; }
  const pool = angles(v, archive, voice, issue), stories: Story[] = [], families = new Set<Id>();
  const worth = (a: Angle): number => (a.score - (kinds[a.kind] ?? 0) * 2.2 - (topics[a.topic] ?? 0) * 0.9 - (lastKinds.has(a.kind) ? (a.topic === 'disaster' ? 1.6 : 0.5) : 0)
    - (stories.length === 0 ? (led[a.kind] ?? 0) * 0.9 : 0) - (ran[a.kind] ?? 0) * 0.12 - (stories.length === 0 && lastLead?.kind === a.kind ? 1.6 : 0) - (stories.length === 0 && a.id === lastLead?.id ? 3 : 0) - (stories.length === 0 && a.kind === 'storm' ? 1.5 : 0)
    // Talk about the elder is a fair second story and a thin first one.
    - (stories.length === 0 && a.kind === 'politics' ? 1.5 : 0)
    // Something this village has never read about gets a hearing.
    + (stories.length > 0 && !ran[a.kind] ? 0.7 : 0)
    // What was left on the island since the last number is what the reader opened this one for.
    + (stories.length > 0 && a.waited ? 2.4 : 0)
    // The last number should close on something readers have followed.
    + (issue === ISSUES && archive.printed.some((p) => p.id === a.id) ? 1.2 : 0) + (a.families.some((f) => families.has(f)) ? 0.35 : 0));

  while (stories.length < 5 && pool.length > 0) {
    let best = 0;
    pool.forEach((a, i) => { if (worth(a) > worth(pool[best]!)) best = i; });
    const a = pool.splice(best, 1)[0]!;
    if (a.roots.some((r) => taken.has(r)) || (a.thread !== null && threads.has(a.thread)) || (a.marvel && marvels.has(a.marvel)) || (a.thing !== undefined && (objects === MOST || about.has(a.thing)))) continue;
    // Three stories always; a fourth and fifth only if they earn their place.
    if (stories.length >= 3 && worth(a) < (stories.length === 3 ? 5.6 : 6.2)) break;
    for (const r of a.roots) taken.add(r);
    for (const p of a.people) inPrint.add(p);
    const ctx: Context = { desk, lead: stories.length === 0, speakers, taken, use: (e) => { taken.add(e.id); for (const x of e.who) if (!['founder'].includes(x.role)) inPrint.add(x.person); } };
    const story = writeStory(v, a, ctx);
    if (!story) continue;
    if (a.thread !== null) threads.add(a.thread);
    if (a.marvel) marvels.add(a.marvel);
    if (a.thing !== undefined) { objects++; about.add(a.thing); }
    kinds[a.kind] = (kinds[a.kind] ?? 0) + 1;
    topics[a.topic] = (topics[a.topic] ?? 0) + 1;
    for (const f of a.families) families.add(f);
    stories.push(story);
    archive.printed.push({ id: a.id, kind: a.kind, issue, year, headline: story.headline, version: a.version, roots: a.roots, families: a.families, lead: stories.length === 1, ...(a.thing === undefined ? {} : { thing: a.thing }), ...(a.lore ? { lore: a.lore } : {}) });
  }
  archive.open = [];
  const items = writeItems(v, desk, stories, paper, speakers);
  archive.papers.push(paper);
  for (const x of [...stories, ...items]) for (const s of x.sources) {
    if (s.kind === 'belief') remember(w, archive, s.version);
    // A rule can outlive the story behind it. The finale has to say what both were.
    if (s.kind === 'custom') { const c = w.customs[s.custom]!; remember(w, archive, c.founding); remember(w, archive, c.story); }
  }
  return { number: issue, year, village: L.names.village(w.village), island: L.names.island(w.island), paper, stories, items };
}

/** Keep a version, and all it grew from. Copies, since the world goes on changing its own. */
function remember(w: WorldState, archive: Archive, id: Id): void {
  if (archive.versions[id]) return;
  const v = w.versions[id]!;
  archive.versions[id] = JSON.parse(JSON.stringify(v)) as Version;
  for (const p of v.parents) remember(w, archive, p);
}

/** A game in progress: ask for the next issue and the world moves on a century. */
export interface Press { world: WorldState; archive: Archive; issues: (Issue | null)[]; /** Last finished year. */ reached: number }
export const openPress = (seed: number, inputs: readonly PlayerInput[] = []): Press => ({ world: createWorld(seed, inputs), archive: newArchive(), issues: [], reached: 0 });

/**
 * Move at most this many years towards the next issue, and print it on arrival. True once it is printed.
 * Small steps let a slow phone keep answering its buttons. The history is the same either way.
 */
export function advance(p: Press, years: number, L: Language): boolean {
  const n = p.issues.length + 1, due = n * YEARS_PER_ISSUE;
  p.reached = Math.min(due, p.reached + years);
  runThrough(p.world, p.reached);
  if (p.reached < due) return false;
  p.issues.push(printIssue(p.world, p.archive, n, L));
  return true;
}
export function nextIssue(p: Press, L: Language): Issue | null {
  advance(p, YEARS_PER_ISSUE, L);
  return p.issues.at(-1)!;
}
export function printAll(seed: number, L: Language, inputs: readonly PlayerInput[] = []): (Issue | null)[] {
  const p = openPress(seed, inputs);
  while (p.issues.length < ISSUES) nextIssue(p, L);
  return p.issues;
}
