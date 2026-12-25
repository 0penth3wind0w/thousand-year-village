/** The map as SVG. It never says anything that is not also in words beside it. */
import { drawIsland, type Mark, type Shape } from '../island/draw.ts';
import type { Lie } from '../island/shape.ts';
import type { Game } from '../save/game.ts';

const NS = 'http://www.w3.org/2000/svg';
function draw(s: Shape): SVGElement {
  const e = document.createElementNS(NS, s.tag);
  for (const [k, v] of Object.entries(s.attrs)) e.setAttribute(k, v);
  if (s.text) e.textContent = s.text;
  e.append(...(s.kids ?? []).map(draw));
  return e;
}
export function mapOf(game: Game, label: string, marks: readonly Mark[], offered: readonly number[] = []): { svg: SVGSVGElement; lies: Record<number, Lie> } {
  const d = drawIsland(game.seed, game.book.places, game.book.village, game.L, { marks, offered }), svg = document.createElementNS(NS, 'svg');
  for (const [k, v] of Object.entries({ viewBox: d.box, class: 'map', role: 'img', 'aria-label': label })) svg.setAttribute(k, v);
  svg.append(...d.shapes.map(draw));
  return { svg, lies: d.island.lies };
}
/** What the player put where, by the number of the issue it was left after. Nothing else is known before the finale. */
export const leftMarks = (game: Game, until: number): Mark[] => game.choices.slice(0, until).flatMap((c, i) => (c === null ? [] : [{ place: c.place, label: String(i + 1) }]));
