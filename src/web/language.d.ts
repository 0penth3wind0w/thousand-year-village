/** Its styles: `page.css` in the folder of the language. */
declare module 'page-style';
/** The one language this page is in. `vite.config.ts` says which file that is, so that a page holds the words of no other. */
declare module 'page-language' {
  export const language: import('../lang/language.ts').Language;
}
