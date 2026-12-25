/** What the page has to know of a language it does not hold itself. */
export type Code = 'en' | 'fr' | 'zh-hant' | 'ja';
export interface About {
  /** As it stands in saves and links. Never changes. */
  code: Code;
  /** For `lang` in the page, so that a browser picks the right letters and a screen reader the right voice. */
  tag: string;
  /** What its own readers call it. */
  name: string;
  /** Folder of its page on the site, beside the English one. Empty for English. */
  path: string;
  /** Only finished languages are offered to players. */
  finished: boolean;
}
