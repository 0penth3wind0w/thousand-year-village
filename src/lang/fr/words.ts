/** How French words behave: articles that melt into what stands before them, numbers, agreement, and what a printer does to a line. */

/** "la baleine" after `de` or `à`: "de la baleine". Everything that has an article brings it along, so this is all that is needed. */
export function after(word: 'de' | 'à' | 'que', x: string): string {
  if (word !== 'que' && x.startsWith('le ')) return `${word === 'de' ? 'du' : 'au'} ${x.slice(3)}`;
  if (word !== 'que' && x.startsWith('les ')) return `${word === 'de' ? 'des' : 'aux'} ${x.slice(4)}`;
  // Names with an h are foreign to French, and keep it: de Hazelt.
  return word !== 'à' && /^[aeiouâàéèêîôû]/i.test(x) ? `${word.slice(0, -1)}’${x}` : `${word} ${x}`;
}

const ONES = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const TENS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];
/** Numbers in words. `f`: before a feminine noun. */
export function num(n: number, f = false): string {
  if (n === 1 && f) return 'une';
  if (n < 20) return ONES[n]!;
  if (n < 100) {
    const ten = Math.floor(n / 10), rest = ten === 7 || ten === 9 ? n % 20 : n % 10;
    if (rest === 0) return ten === 8 ? 'quatre-vingts' : TENS[ten]!;
    return `${TENS[ten]}${(rest === 1 || rest === 11) && ten < 8 ? ' et ' : '-'}${num(rest, f)}`;
  }
  const h = Math.floor(n / 100), rest = n % 100;
  if (n < 1000) return `${h === 1 ? 'cent' : `${ONES[h]} cent${rest === 0 ? 's' : ''}`}${rest === 0 ? '' : ` ${num(rest, f)}`}`;
  return String(n);
}
/** "une personne", "neuf personnes". */
export const several = (n: number, one: string, many: string, f = false): string => `${num(n, f)} ${n < 2 ? one : many}`;
export const list = (xs: readonly string[]): string => (xs.length < 2 ? xs[0] ?? '' : `${xs.slice(0, -1).join(', ')} et ${xs.at(-1)}`);
/** A name without its article: the article may have melted into the word before it. */
export const bare = (x: string): string => x.replace(/^(le |la |les |l’)/, '');
export const capital = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

const NB = '\u00a0', THIN = '\u202f';
/** The spaces a printer puts inside « » and before high marks, which never end a line. Lines are written with plain ones. Doing it twice does no harm. */
export const spaced = (text: string): string => text.replace(/'/g, '’').replace(/«[ \u00a0]?/g, `«${NB}`).replace(/[ \u00a0]?»/g, `${NB}»`).replace(/ ([;!?])/g, `${THIN}$1`).replace(/ :/g, `${NB}:`).replace(/(\d) ans\b/g, `$1${NB}ans`);
/** The same for everything a language says at one place. */
export const spacedAll = <T>(x: T): T => (typeof x === 'string' ? spaced(x) : Array.isArray(x) ? x.map(spacedAll) : typeof x === 'object' && x !== null ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, spacedAll(v)])) : x) as T;
/** The last touch: spaces, and capitals after full stops. Not after « Quoi ? », which goes on: demanda Wod. Nor after three dots. */
export function finish(text: string): string {
  return spaced(text.replace(/\u200b/g, '').replace(/[ \t\n]+/g, ' ').trim())
    .replace(/(^|[.!?] |\.\u00a0» )(«\u00a0)?(\p{Ll})/gu, (_, a: string, b: string | undefined, c: string) => a + (b ?? '') + c.toUpperCase());
}

/**
 * The forms a hole can take, besides the bare word: `{de x}`, `{à x}` and `{que x}` with whatever melts together, `{il x}`,
 * `{elle x}` (when it stands alone: chez elle, chez lui) and `{x:né|née}` for words that agree. `f` says whether x is feminine.
 */
export function form(name: string, word: (key: string) => string | null | undefined, f: (key: string) => boolean | undefined, melt: (word: 'de' | 'à' | 'que', x: string) => string): string | null | undefined {
  const two = /^([^:]+):([^|]*)\|(.*)$/.exec(name);
  if (two) { const x = f(two[1]!); return x === undefined ? undefined : two[x ? 3 : 2] || '\u200b'; }
  const m = /^(de|à|que|il|elle) (.+)$/.exec(name);
  if (!m) return word(name);
  const how = m[1]!, key = m[2]!;
  if (how === 'il' || how === 'elle') { const x = f(key); return x === undefined ? undefined : x ? 'elle' : how === 'il' ? 'il' : 'lui'; }
  const x = word(key);
  return x ? melt(how as 'de', x) : x;
}
