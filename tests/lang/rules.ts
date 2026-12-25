/** What each language's own tests hand to the shared checks. Every language keeps its own in `tests/lang/<code>/rules.ts`. */
export interface Rules {
  /** What people of today call each object, by its id. None of it may stand in the paper, in any story. Mind words that also mean something harmless. */
  modern: Readonly<Record<string, RegExp>>;
  /** Faults that only show once the holes are filled: articles, elision, spaces, quotation marks, a word twice, letters of another script. */
  slips: RegExp;
  /** Words by which a paper would say what truly happened, or that a story is not true. */
  truth: RegExp;
  /** Words for finding and for killing, wherever they stand in a sentence. For who must not be named beside them. */
  found: RegExp; killed: RegExp;
}
/** In every language: a hole that was not filled, a mark that was not replaced, a value that was not there. */
export const BROKEN = /[{}\u0001\u0002]|undefined|\bnull\b|NaN|\[object|\u2014/;
