import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { Blob, Face } from 'harfbuzzjs';

/** Neither of the two brings types that can be imported. */
const cut = createRequire(import.meta.url)('subset-font') as (font: Uint8Array, text: string, how: { targetFormat: 'woff2' }) => Promise<Uint8Array>;
const { convert } = createRequire(import.meta.url)('fontverter') as { convert: (font: Uint8Array, to: 'truetype') => Promise<Uint8Array> };

export const FONTS = new URL('./node_modules/@fontsource/', import.meta.url);

/** What has to be there, or a page would mix two faces in one sentence: Chinese characters, and the marks that stand between them. */
const MUST = /[\u3001-\u301f\u3400-\u9fff\u2026\u2027\uff01-\uff0f\uff1a-\uff1f]/u;

/**
 * A Chinese face weighs many megabytes, but a page can only ever print the characters it holds. This cuts a face of Fontsource
 * down to the characters of the finished page and gives back the rules for its style sheet. The large file of the script comes first, and
 * the numbered pieces of it are asked only for what is still lacking, such as the comma. What no file has is left to the reader's device.
 */
export const cutFont = async (name: string, family: string, script: string, page: string, weights: readonly number[] = [400, 700]): Promise<string> => {
  const files = new URL(`${name}/files/`, FONTS), all = readdirSync(files);
  let css = '';
  for (const weight of weights) {
    let left = [...new Set(page)].filter((c) => c >= ' ');
    const end = `-${weight}-normal`, first = [`${name}-latin${end}.woff2`, `${name}-${script}${end}.woff2`];
    const pieces = all.filter((f) => f.startsWith(`${name}-${script}${end}-`) && f.endsWith('.woff2')).sort((a, b) => parseInt(a.split('-').at(-1)!) - parseInt(b.split('-').at(-1)!));
    for (const file of [...first, ...pieces]) {
      if (!left.some((c) => MUST.test(c))) break;
      const font = readFileSync(new URL(file, files)), has = new Set(new Face(new Blob(await convert(font, 'truetype'))).collectUnicodes()), mine = left.filter((c) => has.has(c.codePointAt(0)!));
      if (mine.length === 0) continue;
      left = left.filter((c) => !mine.includes(c));
      const data = Buffer.from(await cut(font, mine.join(''), { targetFormat: 'woff2' })).toString('base64');
      css += `@font-face{font-family:'${family}';font-weight:${weight};font-style:normal;font-display:swap;src:url(data:font/woff2;base64,${data}) format('woff2');unicode-range:${ranges(mine)}}`;
    }
    const lost = left.filter((c) => MUST.test(c));
    if (lost.length > 0) throw new Error(`${family} ${weight} lacks ${lost.join(' ')}`);
  }
  return css;
};

const ranges = (chars: readonly string[]): string => {
  const runs: [number, number][] = [];
  for (const n of chars.map((c) => c.codePointAt(0)!).sort((a, b) => a - b)) {
    const last = runs.at(-1);
    if (last && n === last[1] + 1) last[1] = n; else runs.push([n, n]);
  }
  return runs.map(([a, b]) => `U+${a.toString(16)}${a === b ? '' : `-${b.toString(16)}`}`).join();
};
