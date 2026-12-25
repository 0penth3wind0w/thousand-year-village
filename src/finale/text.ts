/** The finale as plain text, for the terminal. */
import { wrap } from '../news/text.ts';
import type { Language } from '../lang/language.ts';
import type { Block, Finale, Line } from './types.ts';

export function finaleText(f: Finale, L: Language): string {
  const { page } = L.finale, join = (ls: readonly Line[]): string => L.news.join(ls.map((l) => l.text));
  const block = (b: Block): string[] => {
  switch (b.type) {
    case 'text': return [wrap(join(b.lines), 92, '  ')];
    case 'rows': return b.rows.map((r) => wrap(`${page.years(r.from, r.to)}: ${r.headline ? `[${r.headline}] ` : ''}${join(r.lines)}`, 92, '    '));
    case 'pair': return [wrap(`${page.happened(b.year)}: ${join(b.truth)}`, 92, '    '), wrap(`${page.told(b.toldYear)}: ${join(b.told)}`, 92, '    ')];
    case 'steps': return b.lines.map((l) => wrap(`- ${l.text}`, 92, '    '));
  }
  };
  const out = ['='.repeat(92), `${page.title.toUpperCase()}   ${f.village}, ${f.island} (seed ${f.seed})`, wrap(join(f.opening)), ''];
  for (const s of f.sections) {
    out.push(`---------- ${s.title.toUpperCase()} ----------`, ...(s.intro.length > 0 ? [wrap(join(s.intro))] : []), '');
    for (const e of s.entries) out.push(`${e.mark ? `(${e.mark}) ` : ''}${e.title.text}${e.kicker ? `   [${e.kicker}]` : ''}`, ...e.blocks.flatMap(block), '');
  }
  out.push(`---------- ${f.ending.title.toUpperCase()} ----------`, ...f.ending.paragraphs.map((x) => `${wrap(join(x))}\n`));
  return out.join('\n');
}
