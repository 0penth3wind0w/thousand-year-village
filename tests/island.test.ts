import { describe, expect, it } from 'vitest';
import { createWorld, save } from '../src/engine/index.ts';
import { drawingText, type Shape } from '../src/island/draw.ts';
import { HEIGHT, islandOf, onLand, onShore, WIDTH } from '../src/island/shape.ts';
import { drawIsland, en } from './en.ts';

const seeds = Array.from({ length: 60 }, (_, i) => 46001 + i);

describe('the map', () => {
  it('is the same for the same seed, and leaves the world and its generator alone', () => {
    const w = createWorld(46001), was = save(w);
    expect(islandOf(w.seed, w.places, w.village)).toEqual(islandOf(w.seed, createWorld(46001).places, w.village));
    drawIsland(w.seed, w.places, w.village, { offered: [0, 1] });
    expect(save(w)).toBe(was);
    expect(islandOf(46002, w.places).coast).not.toEqual(islandOf(46001, w.places).coast);
  });
  it('puts fields and springs inland, and coves and reefs where the sea is', () => {
    for (const seed of seeds) {
      const w = createWorld(seed), i = islandOf(seed, w.places, w.village);
      expect(i.spots.map((s) => s.place).sort((a, b) => a - b)).toEqual(w.places.filter((p) => p.kind !== 'stone').map((p) => p.id));
      expect(onLand(i, i.village.x, i.village.y)).toBe(true);
      for (const s of i.spots) {
        const p = w.places[s.place]!, at = `${seed} ${p.name} (${p.kind})`;
        expect(s.x > 0 && s.x < WIDTH && s.y > 0 && s.y < HEIGHT, at).toBe(true);
        const away = Math.min(...i.coast.map(([x, y]) => Math.hypot(x - s.x, y - s.y)));
        if (onShore(p.kind)) expect(away, at).toBeLessThan(90);
        else expect(onLand(i, s.x, s.y), at).toBe(true);
        if (p.kind === 'reef') expect(onLand(i, s.x, s.y), at).toBe(false);
        expect(en.ui.map.lies(i.lies[p.id]!), at).toMatch(p.kind === 'reef' ? /^Off the/ : onShore(p.kind) ? /shore$/ : /[Ii]nland|middle/);
      }
    }
  });
  it('keeps the discs, and the frame and the ring of a place to choose, on the page', () => {
    for (const seed of seeds) {
      const w = createWorld(seed), all = w.places.filter((p) => p.kind !== 'stone').map((p) => p.id);
      const d = drawIsland(seed, w.places, w.village, { offered: all, marks: all.flatMap((place) => ['1', '2', '3'].map((label) => ({ place, label }))) }), top = Number(d.box.split(' ')[1]);
      const look = (s: Shape, x: number, y: number): void => {
        const a = s.attrs, m = /translate\((\S+) (\S+)\)/.exec(a['transform'] ?? '');
        if (m) { x += Number(m[1]); y += Number(m[2]); }
        const n = (k: string): number => Number(a[k] ?? 0), r = n('r');
        const edges = s.tag === 'circle' ? [x + n('cx') - r, x + n('cx') + r, y + n('cy') - r] : s.tag === 'rect' ? [x + n('x'), x + n('x') + n('width'), 0] : null;
        if (edges) expect(edges[0]! >= 0 && edges[1]! <= WIDTH && edges[2]! >= top, `${seed} ${s.tag} ${edges.join(' ')}`).toBe(true);
        for (const k of s.kids ?? []) look(k, x, y);
      };
      for (const s of d.shapes) look(s, 0, 0);
    }
  });
  it('shows only what it is told to show', () => {
    const w = createWorld(46001), text = drawingText(drawIsland(w.seed, w.places, w.village));
    expect(text).not.toMatch(/class="marks?"|offered/);
    const marked = drawingText(drawIsland(w.seed, w.places, w.village, { marks: [{ place: 2, label: '1' }, { place: 2, label: '4' }], offered: [3] }));
    expect(marked.match(/class="mark"/g)).toHaveLength(2);
    expect(marked.match(/spot offered/g)).toHaveLength(1);
  });
});
