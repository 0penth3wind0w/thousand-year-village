import { readdirSync, readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { language as L } from '../../../src/lang/fr/index.ts';
import type { Failure, Where } from '../../../src/connect/trouble.ts';
import { checkLast, checkPaper } from './deep.ts';
import { rules } from './rules.ts';

const dir = new URL('../../../src/lang/fr/', import.meta.url);
/** Everything in a file that is a text: strings and templates, with their holes, and without comments and imports. */
const files = readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((x) => x.endsWith('.ts')).map((f) => ({ f, text: readFileSync(new URL(f, dir), 'utf8').replace(/\/\*[\s\S]*?\*\/|(?<![:'`])\/\/ .*$|^import .*$/gm, '') }));

/** Every sentence of the page, buttons and errors included, with values in their places. */
function page(): string[] {
  const out: string[] = [], u = L.ui, where: Where = { host: 'openrouter.ai', model: 'un/modèle', own: true, local: false, hasKey: true, origin: 'https://example.com' };
  const add = (x: unknown): void => { if (typeof x === 'string') out.push(x); else if (Array.isArray(x)) x.forEach(add); else if (typeof x === 'object' && x !== null) Object.values(x).forEach(add); };
  add([u.page, u.languages, u.intro, u.intro.map('Baile'), u.corrections, u.choice, u.connection, u.visit, u.notes, u.shelf, u.paper, u.turn, u.map]);
  for (const v of ['Anse d’Ame', 'Baile']) {
    const n = u.notes, s = u.shelf, c = u.choice;
    add([n.offer(n.byLink, v), n.offer(n.byLink, null), n.backTo(v), n.otherLife(v), n.earlier(v, true), n.earlier(v, false), n.later(v), n.damaged(v, true), n.damaged(v, false), n.copyNotSaved(v), n.copied(v), n.full(v), n.thrownOut(v), n.thrownElsewhere(v), n.stuck(v)]);
    add([s.unnamed(3), s.sure(v), s.addressOf(v), s.broken(true), ...(['open', 'copy', 'throwOut'] as const).map((x) => s.named(x, v, 'celui', 'English')), s.apart([{ year: 100, left: { kind: 'cube', place: 'Source Claire' } }, { year: 200, left: null }, { year: 300, left: 'unread' }]),
      v + s.line({ seed: 5, year: 300, of: 1000, done: false, begun: 1e12, other: true, language: 'Français', which: 'celui', here: true })]);
    add([c.leave(200), c.map(v), c.soFarMap(v), c.soFarLine(100, 'cube', 'Source Claire'), c.youLeft('cube', 'Source Claire'), c.youLeft(null, ''), c.alsoLeft('cube', 'Source Claire', 300), c.alsoLeft(null, '', 300), c.goBackTo(null, ''), c.goBackTo('cube', 'Source Claire'), c.printAnew(true), c.printAnew(false)]);
    add([u.corrections.map(v), u.paper.editor('Ame Orin', v, v), u.paper.address(5), u.visit.intro(300), u.visit.ask(v), u.visit.said(v), u.visit.left(1, 'm', 'h'), u.visit.left(4, 'm', 'h')]);
  }
  const k = u.connection;
  add([k.connected('h'), k.where('h'), k.cost(true, 5), k.cost(false, 5), k.agree('h'), k.signInNote(5, 30, 'x'), k.key(null), k.key('h'), k.keyKept('h', true, true), k.keyKept('h', false, false), k.aKeyIsKept('h', true), k.ollama('https://example.com'), k.ollama('null'), k.ollama('http://localhost:5'), k.saved({ moved: 'h', forgotten: true, needsModel: true }), k.saved({ moved: null, forgotten: false, needsModel: false }), k.otherTab('h')]);
  add((['incomplete', 'insecure', 'extra'] as const).map((x) => u.wrongAddress(x)));
  for (const kind of ['key', 'credit', 'rate', 'model', 'blocked', 'offline', 'timeout', 'busy', 'refused', 'stream', 'empty', 'garbled', 'other'] as const) for (const more of [{}, { own: false, local: true, hasKey: false }]) {
    const f: Failure = { kind, detail: 'xx' } as Failure;
    add([u.trouble(f, { ...where, ...more }), u.signInTrouble(f)]);
  }
  return out.filter(Boolean);
}

describe('the words of fr', () => {
  it('has a letter for everything in the faces the page brings along', () => {
    const letters = new Set([...files.map((x) => x.text).join('')].filter((c) => /\p{L}/u.test(c)));
    // The four display faces that a voice may use for headlines and names, and the two for reading.
    for (const face of ['vollkorn/files/vollkorn-latin-400-normal', 'old-standard-tt/files/old-standard-tt-latin-400-normal', 'unifrakturcook/files/unifrakturcook-latin-700-normal', 'league-gothic/files/league-gothic-latin-400-normal', 'rye/files/rye-latin-400-normal']) {
      const has = letterTest(readFileSync(new URL(`../../../node_modules/@fontsource/${face}.woff2`, import.meta.url)));
      expect([...letters, '«', '»', '’', '“', '”', '…'].filter((c) => !has(c.codePointAt(0)!)), face).toEqual([]);
    }
  });
  it('has no word of English left', () => {
    const english = /(?<![\p{L}/.\-])(?:the|and|of|is|are|was|were|with|you|your|this|that|have|has|nobody|somebody|village of|year|years old|they|their|there|what|which|will|would|could|from|been|said|says)(?![\p{L}/])/iu;
    expect([...page(), ...Object.values(L.news.bank).flat(), ...Object.values(L.news.hints), ...Object.values(L.news.spots)].filter((x) => english.test(x.replace(/\{[^}]*\}/g, '')))).toEqual([]);
  });
  it('sets the page as French is set: spaces that hold, no straight quotation mark', () => {
    for (const x of page()) { expect(x).not.toMatch(rules.slips); expect(x).not.toMatch(/⟦|undefined|\[object/); }
  });
  it('writes capitals with their accents', () => {
    const bare = /(?<!\p{L})(?:Etes|Ecri\p{L}+|Evid\p{L}+|Etait|Eta\p{L}+|Etran\p{L}+|Eteign\p{L}+|Ecout\p{L}+|Ca) \p{Ll}|(?<!\p{L})A (?:l['’]|la (?:source|fin|place)|chaque|partir|midi|cette|cause|côté|propos|moitié|peine|force|ce )/u;
    expect(files.flatMap(({ f, text }) => text.split('\n').flatMap((x) => { const m = bare.exec(x); return m ? [`${f}: ${x.slice(Math.max(0, m.index - 20), m.index + 40)}`] : []; }))).toEqual([]);
  });
  it('does not say whether the reader is a man or a woman', () => {
    const reader = /vous (?:êtes|étiez|serez) (?:déjà |bien |aussi )?(?:\p{Ll}+é|parti|venu|sûr|prêt|seul|connecté|content|perdu)(?!\p{L})/iu;
    expect([...page(), ...Object.values(L.news.bank).flat()].filter((x) => reader.test(x))).toEqual([]);
  });
});
describe.runIf(L.about.finished)('whole villages in fr', () => {
  // Looks harder than the tests all languages share: what a filled hole did to its sentence, who can be named, and what is true.
  for (const [seed, objects] of [[62001, true], [62002, true], [62003, false], [43001, true]] as const) it(`stands up to a closer look in village ${seed}`, () => { checkLast(checkPaper(seed, objects).press); }, 60_000);
});

/** Whether a face has a letter, read from its own table of characters. WOFF2: a directory, then all tables in one Brotli stream. */
function letterTest(b: Buffer): (code: number) => boolean {
  let at = 48, start = 0, cmap: Buffer | null = null;
  const tables = b.readUInt16BE(12), length = (): number => { let n = 0; for (;;) { const x = b[at++]!; n = n * 128 + (x & 127); if (x < 128) return n; } }, sizes: { cmap: boolean; size: number }[] = [];
  for (let i = 0; i < tables; i++) {
    const flags = b[at++]!, kind = flags & 63, version = flags >> 6;
    if (kind === 63) at += 4;
    const plain = length(), changed = (kind === 10 || kind === 11) ? version !== 3 : version !== 0;
    sizes.push({ cmap: kind === 0, size: changed ? length() : plain });
  }
  const data = brotliDecompressSync(b.subarray(at, at + b.readUInt32BE(20)));
  for (const { cmap: found, size } of sizes) { if (found) cmap = data.subarray(start, start + size); start += size; }
  const t = cmap!, sets: ((c: number) => boolean)[] = [];
  for (let i = 0; i < t.readUInt16BE(2); i++) {
    const s = t.subarray(t.readUInt32BE(4 + i * 8 + 4)), format = s.readUInt16BE(0);
    if (format === 4) { const n = s.readUInt16BE(6); sets.push((c) => { for (let k = 0; k < n; k += 2) if (c <= s.readUInt16BE(14 + k)) { const from = s.readUInt16BE(16 + n + k), offset = s.readUInt16BE(16 + 3 * n + k); if (c < from) return false; return offset === 0 ? ((c + s.readUInt16BE(16 + 2 * n + k)) & 0xffff) !== 0 : s.readUInt16BE(16 + 3 * n + k + offset + 2 * (c - from)) !== 0; } return false; }); }
    if (format === 12) sets.push((c) => { for (let k = 0; k < s.readUInt32BE(12); k++) if (c >= s.readUInt32BE(16 + k * 12) && c <= s.readUInt32BE(20 + k * 12)) return true; return false; });
  }
  return (c) => sets.some((f) => f(c));
}
