/** Plays many villages with objects chosen by the seed, one worker per core, and reports what became of them. */
import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker } from 'node:worker_threads';
import { OBJECTS } from '../engine/objects.ts';
import type { WorldState } from '../engine/types.ts';
import { ISSUES, YEARS_PER_ISSUE } from '../news/press.ts';
import { playWorld } from '../news/play.ts';
import { fateOf, FATES, type Fate, type ThingFate } from '../report/fates.ts';
import { args } from './args.ts';

interface Result { seed: number; fates: ThingFate[]; alive: number; high: number; objectMemory: number; objectCustoms: number; customs: number }

function play(seed: number): Result {
  let share = 0, looks = 0;
  const w = playWorld(seed, undefined, undefined, (x, n) => { if (n > 1) { share += memoryShare(x); looks++; } });
  const about = w.customs.filter((c) => c.moral.thing !== undefined || w.versions[c.founding]?.claim.lore);
  return { seed, fates: w.things.map((t) => fateOf(w, t)), alive: w.alive.length, high: Math.max(...w.census), objectMemory: looks > 0 ? share / looks : 0, objectCustoms: about.length, customs: w.customs.length };
}
/** How much of what the village remembers is about objects. */
function memoryShare(w: WorldState): number {
  let all = 0, things = 0;
  for (const id of w.alive) for (const m of w.people[id]!.memory) { all++; if (w.versions[m.version]!.claim.lore) things++; }
  return all > 0 ? things / all : 0;
}

if (isMainThread) {
  const o = args({ runs: 100, from: 1 });
  report(await playAll(o.from, o.runs), o.from);
} else parentPort!.on('message', (seed: number) => parentPort!.postMessage(play(seed)));

function playAll(from: number, runs: number): Promise<Result[]> {
  return new Promise((resolve, reject) => {
    const done: Result[] = [];
    let next = from;
    for (let i = 0; i < Math.min(runs, availableParallelism()); i++) {
      const worker = new Worker(new URL(import.meta.url));
      const give = (): void => { if (next < from + runs) worker.postMessage(next++); else void worker.terminate(); };
      worker.on('error', reject);
      worker.on('message', (r: Result) => { done.push(r); if (done.length === runs) resolve(done.sort((a, b) => a.seed - b.seed)); give(); });
      give();
    }
  });
}

function report(all: Result[], from: number): void {
  const things = all.flatMap((r) => r.fates), found = things.filter((t) => t.found !== null);
  const pct = (n: number, of: number): string => `${of === 0 ? 0 : Math.round((n / of) * 100)}%`.padStart(4);
  const last = ISSUES * YEARS_PER_ISSUE;
  console.log(`${all.length} villages, seeds ${from}-${from + all.length - 1}, objects and places chosen by the seed\n`);
  console.log(`Survived, never above 200 people         ${all.filter((r) => r.alive > 0 && r.high <= 200).length}/${all.length}`);
  console.log(`Objects left                             ${things.length}`);
  console.log(`Found                                   ${pct(found.length, things.length)}`);
  const wait = found.map((t) => t.found! - t.left).sort((a, b) => a - b);
  console.log(`Years until found, middle one            ${wait[wait.length >> 1]}`);
  for (const years of [100, 300, 500]) {
    const could = found.filter((t) => t.found! + years <= last);
    console.log(`Still talked about ${years} years later       ${pct(could.filter((t) => t.heard !== null && t.heard >= t.found! + years).length, could.length)}  of ${could.length}`);
  }
  // Nothing left in the last centuries has had time to become much.
  const old = things.filter((t) => t.left <= 601);
  console.log(`\nWhat they became, for the ${old.length} left by year 601 (strongest, and at any time)`);
  for (const f of FATES) console.log(`  ${f.padEnd(14)} ${pct(old.filter((t) => t.fate === f).length, old.length)} ${pct(old.filter((t) => t.all.includes(f)).length, old.length)}`);
  const share = all.map((r) => r.objectMemory).sort((a, b) => a - b);
  console.log(`\nObject stories among all memories        ${pct(share[share.length >> 1]!, 1)}  (highest${pct(share.at(-1)!, 1)})`);
  console.log(`Customs about objects                    ${all.reduce((n, r) => n + r.objectCustoms, 0)} of ${all.reduce((n, r) => n + r.customs, 0)}`);

  console.log('\nHow each object ends, at any time (all centuries)');
  console.log(`${''.padEnd(11)}left ${FATES.map((f) => f.slice(0, 9).padStart(10)).join('')}   kinds`);
  const poor: string[] = [];
  for (const o of OBJECTS) {
    const mine = things.filter((t) => t.kind === o.id), n = (f: Fate): number => mine.filter((t) => t.all.includes(f)).length;
    const kinds = FATES.filter((f) => f !== 'never found' && n(f) > 0).length;
    if (kinds < 3) poor.push(o.id);
    console.log(`${o.id.padEnd(11)}${String(mine.length).padStart(4)} ${FATES.map((f) => String(n(f) || '.').padStart(10)).join('')}   ${kinds}`);
  }
  console.log(poor.length === 0 ? '\nEvery object has at least 3 different fates.' : `\nFewer than 3 different fates: ${poor.join(', ')}`);
}
