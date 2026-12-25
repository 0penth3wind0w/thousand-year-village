/** Woodcuts as SVG. They are ornament: whatever a picture shows is also said in words beside it. */
import type { Cut } from '../art/cut.ts';

const NS = 'http://www.w3.org/2000/svg';
export function cutOf(cut: Cut, width: number, height: number, cls = 'cut'): SVGSVGElement {
  const svg = document.createElementNS(NS, 'svg');
  for (const [k, v] of Object.entries({ viewBox: `0 0 ${width} ${height}`, class: cls, 'aria-hidden': 'true' })) svg.setAttribute(k, v);
  svg.append(...cut.map(([tool, d]) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('class', tool); p.setAttribute('d', d); return p; }));
  return svg;
}
