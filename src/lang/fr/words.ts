/** How French words behave: articles that melt into what stands before them, numbers, agreement, and what a printer does to a line. */

const VOWEL = 'aeiouyâàéèêëîïôûœAEIOUÂÀÉÈÊÎÔÛŒ';
/** "la baleine" after `de` or `à`: "de la baleine". Everything that has an article brings it along, so this is all that is needed. */
export function after(word: 'de' | 'à' | 'que', x: string): string {
  if (word !== 'que' && x.startsWith('le ')) return `${word === 'de' ? 'du' : 'au'} ${x.slice(3)}`;
  if (word !== 'que' && x.startsWith('les ')) return `${word === 'de' ? 'des' : 'aux'} ${x.slice(4)}`;
  // "des vivres" has none of its article left after de: "le vol de vivres".
  return word === 'de' && x.startsWith('des ') ? elided('de', x.slice(4)) : elided(word, x);
}
/** Names with an h are foreign to French, and keep it: de Hazelt. So do onze and oui, and a Y that begins a name. */
const elided = (word: string, x: string): string => (word !== 'à' && new RegExp(`^(?!onz|oui)[${VOWEL}]`).test(x) ? `${word.slice(0, -1)}’${x}` : `${word} ${x}`);
/** Before what somebody does or must not do. "Le" is a pronoun there and melts into nothing: "l'interdit de le poser". */
export const beforeAct = (word: 'de' | 'à' | 'que', x: string): string => elided(word, x);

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
/** Whatever still stands in full before a vowel once all names are in: "que Ororia", "si il". The articles are left alone, since they bring their own. */
const LOSING = new RegExp(`(^|[^\\p{L}’'-])([Dd]e|[Qq]ue|[Nn]e|[Ss]e|[Jj]e|[Mm]e|[Tt]e|[Ll]orsque|[Pp]uisque|[Qq]uoique|[Jj]usque) (?!onz|oui|un par)(?=[${VOWEL}])`, 'gu');
export const elide = (text: string): string => text.replace(LOSING, (_, before: string, w: string) => `${before}${w.slice(0, -1)}’`).replace(/(^|\P{L})([Ss])i (?=ils?(?!\p{L}))/gu, '$1$2’');
/** « » inside « » become “ ”. */
function nested(text: string): string {
  let deep = 0;
  return text.replace(/«[ \u00a0]?|[ \u00a0]?»/g, (q) => (q.startsWith('«') ? (deep++ > 0 ? '“' : q) : --deep > 0 ? '”' : ((deep = Math.max(0, deep)), q)));
}
/** The last touch: spaces, and capitals after full stops. Not after « Quoi ? », which goes on: demanda Wod. Nor when that stands inside: « Quoi ? demande Wod. Encore ? » Nor after three dots. */
export function finish(text: string): string {
  return spaced(nested(elide(text.replace(/\u200b/g, '').replace(/[ \t\n]+/g, ' ').trim())))
    .replace(/(^|\. |[!?] (?!(?:dit|répond|demande|fait|crie|lance|ajoute|reprend)(?!\p{L}))|\.\u00a0» )(«\u00a0)?(\p{Ll})/gu, (_, a: string, b: string | undefined, c: string) => a + (b ?? '') + c.toUpperCase());
}

/** What a word is to the words around it. */
export interface Sort { f?: boolean; many?: boolean }
/** By the article it brings: "la source", "une clé", "les rats". Before a vowel nobody can tell, and `f` has to say so. */
export const sortOf = (x: string, f = false): Sort => ({ f: f || /^(la|une) /.test(x), many: /^(les|des) /.test(x) });

/**
 * The forms a hole can take, besides the bare word:
 * `{de x}`, `{à x}`, `{que x}`: with whatever melts together. `{il x}`: il, elle, ils, elles. `{elle x}`: where it stands alone (chez elle, lui, eux).
 * `{x:né|née}`: agrees with x, and gets its s by itself if x is several. `{x#est|sont}`: one or several. `{une x}`: a number before a feminine word.
 * `sort` says what x is, and nothing if there is no telling.
 */
export function form(name: string, word: (key: string) => string | null | undefined, sort: (key: string) => Sort | undefined, melt: (word: 'de' | 'à' | 'que', x: string, key: string) => string): string | null | undefined {
  const agree = /^([^:#]+)([:#])([^|]*)\|(.*)$/.exec(name);
  if (agree) {
    const x = sort(agree[1]!);
    if (!x) return undefined;
    // Nothing at all is a value too, and must not look like a hole without one.
    if (agree[2] === '#') return agree[x.many ? 4 : 3] || '\u200b';
    const w = agree[x.f ? 4 : 3]!;
    return (x.many && w && !/[sxz]$/.test(w) ? `${w}s` : w) || '\u200b';
  }
  const m = /^(de|à|que|il|elle|une) (.+)$/.exec(name);
  if (!m) return word(name);
  const how = m[1]!, key = m[2]!;
  if (how === 'il' || how === 'elle') { const x = sort(key); return x && (x.f ? (x.many ? 'elles' : 'elle') : how === 'il' ? (x.many ? 'ils' : 'il') : x.many ? 'eux' : 'lui'); }
  const x = word(key);
  return x ? (how === 'une' ? x.replace(/(^|-| )un$/, '$1une') : melt(how as 'de', x, key)) : x;
}
