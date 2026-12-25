/** Everything written about one object. See `first.ts` for what each part is for. */
export interface ObjectWords {
  short: readonly string[];
  look: readonly string[];
  woke?: readonly string[];
  quotes: readonly string[];
  r: Readonly<Record<string, { fresh: readonly string[]; old: readonly string[]; tell: readonly string[] }>>;
}
