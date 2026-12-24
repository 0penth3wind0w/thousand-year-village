/** Runs many seeds, one worker per processor core, and reports how they went. `--objects 1` leaves objects too. */
import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker } from 'node:worker_threads';
import { createWorld, runThrough } from '../engine/index.ts';
import { measure, NOTABLE, POPULATION_LIMIT, type RunMetrics } from '../report/metrics.ts';
import { playWorld } from '../news/play.ts';
import { args } from './args.ts';

interface Job { seed: number; years: number; objects: number }

if (isMainThread) {
  const options = args({ runs: 100, years: 1000, from: 1, objects: 0 });
  report(await runAll(options), options.from, options.years);
} else {
  parentPort!.on('message', ({ seed, years, objects }: Job) => parentPort!.postMessage(measure(objects ? playWorld(seed, years) : runThrough(createWorld(seed), years))));
}

function runAll({ from, runs, years, objects }: { from: number; runs: number; years: number; objects: number }): Promise<RunMetrics[]> {
  return new Promise((resolve, reject) => {
    const done: RunMetrics[] = [];
    let next = from;
    for (let i = 0; i < Math.min(runs, availableParallelism()); i++) {
      const worker = new Worker(new URL(import.meta.url));
      const give = (): void => {
        if (next < from + runs) worker.postMessage({ seed: next++, years, objects } satisfies Job);
        else void worker.terminate();
      };
      worker.on('error', reject);
      worker.on('message', (m: RunMetrics) => {
        done.push(m);
        if (done.length === runs) resolve(done.sort((a, b) => a.seed - b.seed));
        give();
      });
      give();
    }
  });
}

function report(all: RunMetrics[], from: number, years: number): void {
  const runs = all.length;
  const col = (f: (m: RunMetrics) => number): { low: number; mid: number; high: number } => {
    const v = all.map(f).sort((a, b) => a - b);
    return { low: v[0]!, mid: v[v.length >> 1]!, high: v[v.length - 1]! };
  };
  const row = (name: string, f: (m: RunMetrics) => number, digits = 0, unit = ''): void => {
    const { low, mid, high } = col(f);
    console.log(`${name.padEnd(38)} ${[low, mid, high].map((x) => (x.toFixed(digits) + unit).padStart(8)).join('')}`);
  };
  const seeds = (xs: RunMetrics[]): string => (xs.length > 0 ? `  (seeds ${xs.map((m) => m.seed).join(', ')})` : '');
  const dead = all.filter((m) => !m.survived), over = all.filter((m) => !m.withinLimit);
  const good = all.filter((m) => m.survived && m.withinLimit);

  console.log(`${runs} villages, seeds ${from}-${from + runs - 1}, ${years} years each\n`);
  console.log(`Survived within the population limit    ${good.length}/${runs}`);
  console.log(`Died out                               ${dead.length}${seeds(dead)}`);
  console.log(`Went over ${POPULATION_LIMIT} people                   ${over.length}${seeds(over)}\n`);
  console.log(`${''.padEnd(38)}   lowest  median highest`);
  row('Smallest population', (m) => m.low);
  row('Typical population', (m) => m.middle);
  row('Largest population', (m) => m.high);
  row(`Notable events (weight ${NOTABLE}+)`, (m) => m.notable);
  row('Kinds of notable event', (m) => m.kinds);
  row('Effective variety of kinds', (m) => m.variety, 1);
  row('Repetition in the chronicle', (m) => m.repetition * 100, 0, '%');
  row('Longest dull period, years', (m) => m.dullest);
  row('Traceable legends', (m) => m.traceable);
  row('Customs formed', (m) => m.customs);
  const dull = [...all].sort((a, b) => b.dullest - a.dullest)[0]!;
  const told = all.reduce((n, m) => n + m.legends, 0), traced = all.reduce((n, m) => n + m.traceable, 0);
  console.log(`\nLegends that trace back to a true event: ${traced} of ${told}`);
  console.log(`Longest dull period overall: ${dull.dullest} years, seed ${dull.seed}, from year ${dull.dullestFrom}`);
}
