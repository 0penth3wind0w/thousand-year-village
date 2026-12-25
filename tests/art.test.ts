import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BLOCKS, blockFor, FITS, nameOfBlock } from '../src/art/blocks.ts';
import type { Cut } from '../src/art/cut.ts';
import { OBJECTS } from '../src/art/objects.ts';
import { OBJECTS as KINDS } from '../src/engine/objects.ts';
import { playGame } from '../src/news/play.ts';

const root = new URL('../src/', import.meta.url);
const files = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.ts')).map((f) => f.replaceAll('\\', '/'));

describe('the woodcuts', () => {
  it('has one for every object, and none for anything else', () => {
    expect(Object.keys(OBJECTS).sort()).toEqual(KINDS.map((o) => o.id).sort());
  });
  it('is made of lines that can be drawn', () => {
    const all: Cut[] = [...Object.values(OBJECTS), ...Object.values(BLOCKS).flat()];
    for (const c of all) for (const [, d] of c) expect(d).toMatch(/^M[\d\s.,\-MLHVQTAZmlhvqtaz]+$/);
  });
  it('never shows the village, or anybody but the player, what an object looks like', () => {
    const using = files.filter((f) => /art\/objects\.ts'/.test(readFileSync(new URL(f, root), 'utf8')));
    expect(using).toEqual(['web/choice.ts']);
    const likeness = files.filter((f) => f.startsWith('web/') && /\blikeness\(/.test(readFileSync(new URL(f, root), 'utf8'))).sort();
    expect(likeness).toEqual(['web/choice.ts', 'web/finale.ts']);
  });
  // One game to a test, since each takes a second or more.
  it.each([73001, 73002, 73003, 73004, 73005, 73006, 73007, 73008])('puts a block above every lead, the same one whichever object it is about, and saves the ink in a hungry year (%i)', (seed) => {
    const { press } = playGame(seed), things = new Set(press.archive.printed.filter((p) => p.thing !== undefined).map((p) => `${p.issue} ${p.id}`));
    expect(things.size).toBeGreaterThan(0);
    for (const issue of press.issues) {
      if (!issue) continue;
      for (const s of issue.stories) {
        const at = `${issue.number} ${s.kind}`;
        expect(FITS[s.kind], at).toBeDefined();
        expect(BLOCKS[nameOfBlock(s)], at).toBeDefined();
        if (things.has(`${issue.number} ${s.id}`)) expect(nameOfBlock(s), at).toBe(s.kind === 'faith' ? 'bell' : 'cloth');
      }
      expect(blockFor(issue) === null, String(issue.number)).toBe(issue.paper.voice === 'hungry');
    }
  });
});
