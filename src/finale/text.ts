/** The finale as plain text, for the terminal. */
import { wrap } from '../news/text.ts';
import type { Block, Finale, Line } from './types.ts';

const join = (ls: readonly Line[]): string => ls.map((l) => l.text).join(' ');
const span = (from: number, to: number): string => (from === to ? `${from}` : `${from} to ${to}`);
function block(b: Block): string[] {
  switch (b.type) {
    case 'text': return [wrap(join(b.lines), 92, '  ')];
    case 'rows': return b.rows.map((r) => wrap(`${span(r.from, r.to)}: ${r.headline ? `[${r.headline}] ` : ''}${join(r.lines)}`, 92, '    '));
    case 'pair': return [wrap(`WHAT HAPPENED, year ${b.year}: ${join(b.truth)}`, 92, '    '), wrap(`WHAT WAS TOLD, year ${b.toldYear}: ${join(b.told)}`, 92, '    ')];
    case 'steps': return b.lines.map((l) => wrap(`- ${l.text}`, 92, '    '));
  }
}
export function finaleText(f: Finale): string {
  const out = ['='.repeat(92), `CORRECTIONS   ${f.village}, ${f.island} (seed ${f.seed})`, wrap(join(f.opening)), ''];
  for (const s of f.sections) {
    out.push(`---------- ${s.title.toUpperCase()} ----------`, ...(s.intro.length > 0 ? [wrap(join(s.intro))] : []), '');
    for (const e of s.entries) out.push(`${e.mark ? `(${e.mark}) ` : ''}${e.title.text}${e.kicker ? `   [${e.kicker}]` : ''}`, ...e.blocks.flatMap(block), '');
  }
  out.push(`---------- ${f.ending.title.toUpperCase()} ----------`, ...f.ending.paragraphs.map((x) => `${wrap(join(x))}\n`));
  return out.join('\n');
}
