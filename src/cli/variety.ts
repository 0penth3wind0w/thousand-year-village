/** Prints the papers of many seeds and reports how much they repeat themselves. `--objects 1` leaves objects too, and `--lang fr` prints in another language. */
import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker } from 'node:worker_threads';
import { printAll } from '../news/press.ts';
import { playGame } from '../news/play.ts';
import { overlap, variety, type Variety } from '../news/variety.ts';
import { args } from './args.ts';
import { chosenLanguage } from './lang.ts';

// A worker is started with the language alone, for `args` has taken the rest.
const L = chosenLanguage(), BANK = L.news.bank;

if (isMainThread) {
  const options = args({ runs: 100, from: 1, slots: 25, objects: 0 });
  report(await runAll(options.from, options.runs, options.objects), options.from, options.slots);
} else {
  parentPort!.on('message', ({ seed, objects }: { seed: number; objects: number }) => parentPort!.postMessage(variety(seed, objects ? playGame(seed, L).press.issues : printAll(seed, L))));
}

function runAll(from: number, runs: number, objects: number): Promise<Variety[]> {
  return new Promise((resolve, reject) => {
    const done: Variety[] = [];
    let next = from;
    for (let i = 0; i < Math.min(runs, availableParallelism()); i++) {
      const worker = new Worker(new URL(import.meta.url), { argv: ['--lang', L.about.code] });
      const give = (): void => { if (next < from + runs) worker.postMessage({ seed: next++, objects }); else void worker.terminate(); };
      worker.on('error', reject);
      worker.on('message', (m: Variety) => {
        done.push(m);
        if (done.length === runs) resolve(done.sort((a, b) => a.seed - b.seed));
        give();
      });
      give();
    }
  });
}

function report(all: Variety[], from: number, slots: number): void {
  const runs = all.length;
  const row = (name: string, f: (m: Variety) => number, digits = 0, unit = ''): void => {
    const v = all.map(f).sort((a, b) => a - b);
    console.log(`${name.padEnd(46)} ${[v[0]!, v[v.length >> 1]!, v[v.length - 1]!].map((x) => (x.toFixed(digits) + unit).padStart(8)).join('')}`);
  };
  const stories = all.flatMap((m) => m.stories), sum = (get: (m: Variety) => Record<string, number>): [string, number][] => {
    const t: Record<string, number> = {};
    for (const m of all) for (const [k, n] of Object.entries(get(m))) t[k] = (t[k] ?? 0) + n;
    return Object.entries(t).sort((a, b) => b[1] - a[1]);
  };
  const shares = (xs: [string, number][]): string => { const n = xs.reduce((s, x) => s + x[1], 0); return xs.map(([k, c]) => `${k} ${(100 * c / n).toFixed(1)}%`).join(', '); };
  console.log(`${runs} villages, seeds ${from}-${from + runs - 1}: ${all.reduce((n, m) => n + m.issues, 0)} issues, ${stories.length > 0 ? stories.reduce((a, b) => a + b, 0) : 0} stories\n`);
  console.log(`Issues with 3, 4, 5 stories                    ${[3, 4, 5].map((n) => stories.filter((x) => x === n).length).join(', ')}${stories.some((x) => x < 3 || x > 5) ? '   SOME ISSUES ARE OUT OF RANGE' : ''}\n`);
  console.log(`${'Per village, over ten issues'.padEnd(46)}   lowest  median highest`);
  row('Kinds of story', (m) => Object.keys(m.kinds).length);
  row('Kinds of lead', (m) => Object.keys(m.leads).length);
  row('Names the paper goes by', (m) => m.names);
  row('Stories that follow up an earlier one', (m) => m.followed);
  row('Words in an issue, on average', (m) => m.words.reduce((a, b) => a + b, 0) / Math.max(1, m.words.length));
  row('Fragments reused, stories', (m) => 100 * m.repeatStories, 1, '%');
  row('Fragments reused, small print', (m) => 100 * m.repeatItems, 1, '%');
  row('Fragments reused inside one issue (stories)', (m) => m.sameWithin);
  row('Same sentence word for word, stories', (m) => 100 * m.sameSentences, 1, '%');
  if (runs > 1) {
    const v = all.slice(1).map((m, i) => 100 * overlap(m, all[i]!)).sort((a, b) => a - b);
    console.log(`${'Lines already met in the village before'.padEnd(46)} ${[v[0]!, v[v.length >> 1]!, v[v.length - 1]!].map((x) => `${x.toFixed(1)}%`.padStart(8)).join('')}`);
  }
  console.log(`\nStories:  ${shares(sum((m) => m.kinds))}`);
  console.log(`Leads:    ${shares(sum((m) => m.leads))}`);
  console.log(`Voices:   ${shares(sum((m) => m.voices))}`);

  // Which slots run dry: repeats per village, against how many fragments the slot holds.
  const bySlot: Record<string, { uses: number; again: number }> = {}, everUsed = new Set<string>();
  for (const m of all) for (const [id, n] of Object.entries(m.used)) {
    everUsed.add(id);
    const s = bySlot[id.split('#')[0]!] ??= { uses: 0, again: 0 };
    s.uses += n; s.again += n - 1;
  }
  console.log(`\nSlots that repeat most${''.padEnd(16)} repeats per village   uses per village   fragments`);
  for (const [k, s] of Object.entries(bySlot).sort((a, b) => b[1].again - a[1].again).slice(0, slots)) {
    console.log(`  ${k.padEnd(36)} ${(s.again / runs).toFixed(2).padStart(19)} ${(s.uses / runs).toFixed(2).padStart(18)} ${String(BANK[k]!.length).padStart(11)}`);
  }
  const total = Object.values(BANK).reduce((n, x) => n + x.length, 0), quiet = Object.keys(BANK).filter((k) => !/^(kicker|paper|head)/.test(k) && !BANK[k]!.some((_, i) => everUsed.has(`${k}#${i}`)));
  console.log(`\nThe bank holds ${total} fragments in ${Object.keys(BANK).length} slots. ${everUsed.size} were printed at least once.`);
  if (quiet.length > 0) console.log(`Slots never printed (${quiet.length}): ${quiet.slice(0, slots * 3).join(', ')}${quiet.length > slots * 3 ? ', ...' : ''}`);
}
