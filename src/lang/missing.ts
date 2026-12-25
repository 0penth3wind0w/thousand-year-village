/**
 * What an unfinished language says where it has no words yet. It is meant to be seen, and it is never English. `tests/languages.test.ts`
 * makes sure that a finished language has no gaps.
 */
export const GAP = /\u27e6[^\u27e7]*\u27e7/;
export const gap = (code: string, name: string): string => `\u27e6${code}: ${name}\u27e7`;

/**
 * Fills a part of a language that is still being written: whatever is not there yet can be read as text, called as a function or
 * asked for more parts, and always comes out as a gap with its name in it.
 */
export function unfinished<T extends object>(code: string, name: string, part: Partial<T>): T {
  return new Proxy(part as T, {
    get(t, k, r) {
      if (typeof k === 'symbol' || k in t) return Reflect.get(t, k, r) as unknown;
      return hollow(code, `${name}.${k}`);
    },
  });
}
function hollow(code: string, name: string): unknown {
  const text = gap(code, name);
  return new Proxy((() => text) as (...a: unknown[]) => string, {
    get(_, k) {
      if (k === Symbol.toPrimitive || k === 'toString' || k === 'valueOf') return () => text;
      // Where a list was wanted, it is a list of this one gap.
      if (k === Symbol.iterator) return [text][Symbol.iterator].bind([text]);
      if (typeof k === 'symbol') return undefined;
      if (/^\d+$/.test(k)) return text;
      if (k === 'length') return 1;
      if (['map', 'filter', 'some', 'every', 'find', 'forEach', 'flatMap', 'reduce', 'entries', 'join'].includes(k)) return ([text] as unknown as Record<string, (...a: unknown[]) => unknown>)[k]!.bind([text]);
      const own = (text as unknown as Record<string, unknown>)[k];
      return typeof own === 'function' ? (own as (...a: unknown[]) => unknown).bind(text) : own !== undefined ? own : hollow(code, `${name}.${k}`);
    },
  });
}
