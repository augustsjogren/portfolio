import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { defineConfig } from 'vite';
import { applyHead, canonicalUrl, routes } from './src/routeMeta.ts';

const headFor = (route) => ({ ...route, canonical: canonicalUrl(route.path) });

/**
 * Give every route its own static <head> (title, description, canonical,
 * Open Graph) so crawlers and link previews that don't run JS see the right
 * page. Build: writes /seloria as seloria.html etc., which Cloudflare Pages
 * serves at the clean URL. Dev: rewrites index.html per request.
 */
const routeHtml = () => {
  let outDir = '';
  return {
    name: 'route-html',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.server) return html;
        const { pathname } = new URL(ctx.originalUrl ?? ctx.path, 'http://dev');
        const path = pathname.replace(/(.)\/$/, '$1');
        const route = routes.find((r) => r.path === path);
        return route ? applyHead(html, headFor(route)) : html;
      },
    },
    async writeBundle() {
      const html = await readFile(join(outDir, 'index.html'), 'utf8');
      for (const route of routes) {
        const file = join(
          outDir,
          route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`
        );
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, applyHead(html, headFor(route)));
      }
    },
  };
};

export default defineConfig({
  base: '/',
  plugins: [routeHtml()],
});
