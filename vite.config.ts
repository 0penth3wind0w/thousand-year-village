import { defineConfig, type Plugin } from 'vite';

/** Folds the script and styles into the page, so that the build is one file that opens without a server. */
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
        html = html.replace(new RegExp(`<script[^>]*src="[^"]*${file.fileName}"[^>]*></script>`), '')
          .replace('</body>', () => `<script type="module">${file.code.replaceAll('</script', '<\\/script')}</script>\n</body>`);
      } else if (name.endsWith('.css')) html = html.replace(new RegExp(`<link[^>]*href="[^"]*${file.fileName}"[^>]*>`), () => `<style>${String(file.source)}</style>`);
      else throw new Error(`Do not know how to fold in ${name}`);
      delete bundle[name];
    }
    page.source = html;
  },
};

export default defineConfig({
  root: 'src/web', base: './',
  build: { outDir: '../../dist', emptyOutDir: true, assetsInlineLimit: 1_000_000, cssCodeSplit: false, modulePreload: false, target: 'es2023' },
  plugins: [oneFile],
});
