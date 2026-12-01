import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { defineConfig } from 'vite';
import { applyHead, canonicalUrl, notFoundHead, routes } from './src/routeMeta.ts';

const headFor = (route) => ({ ...route, canonical: canonicalUrl(route.path) });

/** The route for a request URL, ignoring query and trailing slash. */
const findRoute = (url) => {
  const { pathname } = new URL(url, 'http://dev');
  const path = pathname.replace(/(.)\/$/, '$1');
  return routes.find((r) => r.path === path);
};

/**
 * Give every route its own static <head> (title, description, canonical,
 * Open Graph) so crawlers and link previews that don't run JS see the right
 * page. Build: writes /seloria as seloria.html etc., which Cloudflare Pages
 * serves at the clean URL, plus 404.html; its presence makes Cloudflare
 * answer unknown paths with that file and a real 404 status. Dev: rewrites
 * index.html per request and mirrors the 404 status.
 */
const routeHtml = () => {
  let outDir = '';
  return {
    name: 'route-html',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      // Page navigations (no file extension, not Vite internals) to unknown
      // paths get the SPA shell with a 404 status, like production.
      server.middlewares.use(async (req, res, next) => {
        const url = req.url ?? '/';
        const { pathname } = new URL(url, 'http://dev');
        const isPage = !pathname.includes('.') && !pathname.startsWith('/@');
        if (req.method !== 'GET' || !isPage || findRoute(pathname)) return next();
        try {
          const html = await readFile(resolve(server.config.root, 'index.html'), 'utf8');
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html');
          res.end(await server.transformIndexHtml(url, html, url));
        } catch (error) {
          next(error);
        }
      });
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.server) return html;
        const route = findRoute(ctx.originalUrl ?? ctx.path);
        return applyHead(html, route ? headFor(route) : notFoundHead);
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
      await writeFile(join(outDir, '404.html'), applyHead(html, notFoundHead));
    },
  };
};

export default defineConfig({
  base: '/',
  plugins: [routeHtml()],
});
