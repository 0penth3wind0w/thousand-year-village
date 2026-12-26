/** Everything written about one object. What each part is for is said in the English `first.ts`. */
export interface ObjectWords {
  short: readonly string[];
  look: readonly string[];
  woke?: readonly string[];
  quotes: readonly string[];
  r: Readonly<Record<string, { fresh: readonly string[]; old: readonly string[]; tell: readonly string[] }>>;
}
