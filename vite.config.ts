import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import { languageOf } from './src/lang/all.ts';
import { EVERY } from './src/lang/every.ts';
import type { Language } from './src/lang/language.ts';

/**
 * What the finished page may do: run its own script, load nothing, and send only what the script itself sends. That has to be
 * open to every HTTPS address and to this computer, because the player may choose any provider for the interviews. No text
 * can become markup or script (trusted types). It stands in the page because GitHub Pages cannot send headers.
 */
const rules = (script: string): string => `<meta http-equiv="Content-Security-Policy" content="${[
  "default-src 'none'", `script-src 'sha256-${createHash('sha256').update(script).digest('base64')}'`,
  "style-src 'unsafe-inline'", 'font-src data:', 'img-src data:', 'connect-src https: http://localhost:* http://127.0.0.1:*', "base-uri 'none'", "form-action 'none'", "require-trusted-types-for 'script'", "trusted-types 'none'",
].join('; ')}">`;

const FONTS = new URL('./node_modules/@fontsource/', import.meta.url);

/**
 * Folds the script and styles into the page, so that the build is one file that opens without a server.
 * Beside a page with fonts goes `fonts.txt`, because the licence of the fonts has to travel with them.
 */
const oneFile: Plugin = {
  name: 'one-file', enforce: 'post',
  generateBundle(_, bundle) {
    const page = bundle['index.html'];
    if (page?.type !== 'asset') throw new Error('The build made no page');
    let html = String(page.source);
    for (const [name, file] of Object.entries(bundle)) {
      if (file === page) continue;
      // Functions as replacements: the code holds `$` signs that must stay as they are.
      if (file.type === 'chunk') {
        const code = file.code.replaceAll('</script', '<\\/script');
        html = html.replace(new RegExp(`<script[^>]*src="[^"]*${file.fileName}"[^>]*></script>`), '')
          .replace('</body>', () => `<script type="module">${code}</script>\n</body>`)
          .replace('<meta charset="utf-8">', (first) => `${first}\n${rules(code)}`);
      } else if (name.endsWith('.css')) html = html.replace(new RegExp(`<link[^>]*href="[^"]*${file.fileName}"[^>]*>`), () => `<style>${String(file.source)}</style>`);
      else throw new Error(`Do not know how to fold in ${name}`);
      delete bundle[name];
    }
    page.source = html;
    if (html.includes('data:font/')) this.emitFile({ type: 'asset', fileName: 'fonts.txt', source: readdirSync(FONTS).map((f) => `${f}\n\n${readFileSync(new URL(`${f}/LICENSE`, FONTS), 'utf8').trim()}\n`).join(`\n${'='.repeat(80)}\n\n`) });
  },
};

/** Puts the words of the language into what stands in the page before the script has run. */
const words = ({ about, ui }: Language): Plugin => ({
  name: 'words',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      const { heading } = ui.languages, all: Record<string, string> = { ...ui.page, tag: about.tag, languages: heading };
      return html.replace('%robots%', about.finished ? '' : '<meta name="robots" content="noindex">\n')
        .replace(/%([a-z]+)%/g, (_, name: string) => { const x = all[name]; if (x === undefined) throw new Error(`The page wants ${name}`); return `${x}`.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`); });
    },
  },
});

/**
 * One page for each language. `--mode fr` says which, and any other mode is English. The page gets the words of its own language
 * and no others. `npm run build` makes them all.
 */
export default defineConfig(({ mode }) => {
  const about = languageOf(mode) ?? languageOf('en')!, home = about.path === '';
  return {
    root: 'src/web', base: './',
    resolve: { alias: { 'page-language': fileURLToPath(new URL(`./src/lang/${about.code}/index.ts`, import.meta.url)), 'page-style': fileURLToPath(new URL(`./src/lang/${about.code}/page.css`, import.meta.url)) } },
    // English is built first, and clears away what was there.
    build: { outDir: `../../dist/${about.path}`, emptyOutDir: home, assetsInlineLimit: 1_000_000, cssCodeSplit: false, modulePreload: false, target: 'es2023' },
    plugins: [words(EVERY[about.code]), oneFile],
  };
});
