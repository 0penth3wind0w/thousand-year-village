import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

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
 * Beside it goes `fonts.txt`, because the licence of the fonts has to travel with them.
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
    this.emitFile({ type: 'asset', fileName: 'fonts.txt', source: readdirSync(FONTS).map((f) => `${f}\n\n${readFileSync(new URL(`${f}/LICENSE`, FONTS), 'utf8').trim()}\n`).join(`\n${'='.repeat(80)}\n\n`) });
  },
};

export default defineConfig({
  root: 'src/web', base: './',
  build: { outDir: '../../dist', emptyOutDir: true, assetsInlineLimit: 1_000_000, cssCodeSplit: false, modulePreload: false, target: 'es2023' },
  plugins: [oneFile],
});
