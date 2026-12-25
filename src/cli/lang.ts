/** Reads `--lang fr`, before `args` reads the rest. English if there is none. */
import { EVERY } from '../lang/every.ts';
import type { Language } from '../lang/language.ts';
import { isCode, LANGUAGES } from '../lang/all.ts';

export function chosenLanguage(): Language {
  const at = process.argv.indexOf('--lang');
  if (at < 0) return EVERY.en;
  const code = process.argv.splice(at, 2)[1];
  if (isCode(code)) return EVERY[code];
  console.error(`Unknown language: ${code ?? ''}\nLanguages: ${LANGUAGES.map((x) => x.code).join(', ')}`);
  process.exit(1);
}
