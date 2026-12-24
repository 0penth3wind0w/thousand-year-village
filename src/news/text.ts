/** An issue as plain text, for the terminal and for tests. */
import type { Issue } from './types.ts';

export function wrap(text: string, width = 92, indent = ''): string {
  const out: string[] = [];
  let line = indent;
  for (const word of text.split(' ')) {
    if (line.length + word.length > width && line.trim() !== '') { out.push(line.trimEnd()); line = indent; }
    line += `${word} `;
  }
  out.push(line.trimEnd());
  return out.join('\n');
}
export function issueText(i: Issue | null, notes = false): string {
  if (!i) return 'No paper was printed. There was nobody to read it.';
  const out = [`${'='.repeat(92)}`, `${i.paper.name.toUpperCase()}   (${i.paper.voice})`, `Number ${i.number}. Year ${i.year}. ${i.paper.motto}. ${i.paper.price}. Edited by ${i.paper.editorName}.`, ''];
  i.stories.forEach((s, k) => {
    out.push(`${k === 0 ? 'LEAD' : `STORY ${k + 1}`} [${s.kind}] ${s.kicker}`, `## ${s.headline}`, ...(s.deck ? [`   ${s.deck}`] : []), ...s.paragraphs.map((p) => wrap(p, 92, '  ')), ...(notes ? [`   ~ ${s.fragments.join(' ')}`] : []), '');
  });
  for (const x of i.items) out.push(`-- ${x.heading} --`, ...x.lines.map((l) => wrap(l, 92, '  ')));
  return out.join('\n');
}
