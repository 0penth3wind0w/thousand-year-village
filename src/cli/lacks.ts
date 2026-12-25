/** What a language still lacks: `--lang fr`, and `--runs 10` for how many games to play in it. The most frequent gaps come first. */
import { EVERY } from '../lang/every.ts';
import { gapsIn, lacks } from '../lang/lacks.ts';
import { args } from './args.ts';
import { chosenLanguage } from './lang.ts';

const L = chosenLanguage(), { runs, from, all } = args({ runs: 5, from: 1, all: 0 }), list = lacks(L, EVERY.en), kinds = new Map<string, string[]>();
for (const x of list) { const kind = x.split('.')[0]!; kinds.set(kind, [...(kinds.get(kind) ?? []), x]); }
console.log(`${L.about.name}: ${list.length} parts are not there yet.`);
for (const [kind, xs] of kinds) console.log(`  ${kind}: ${xs.length}${all ? `\n${xs.map((x) => `    ${x}`).join('\n')}` : ` (${xs.slice(0, 4).join(', ')}${xs.length > 4 ? ', ...' : ''})`}`);
const met = new Map<string, number>();
for (let seed = from; seed < from + runs; seed++) for (const [k, n] of gapsIn(seed, L)) met.set(k, (met.get(k) ?? 0) + n);
const most = [...met].sort((a, b) => b[1] - a[1]);
console.log(`\nIn ${runs} games a reader comes across ${most.length} different gaps.${all ? '' : ' The first 30 (--all 1 for the rest):'}`);
for (const [k, n] of all ? most : most.slice(0, 30)) console.log(`  ${String(n).padStart(5)}  ${k}`);
