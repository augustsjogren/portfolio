/**
 * Every real route and the head metadata crawlers should see for it.
 *
 * The router (main.tsx) is keyed by these paths, and the Vite plugin in
 * vite.config.js stamps each entry into its own static HTML file, so link
 * previews and crawlers that don't run JS still get per-page titles,
 * descriptions, canonicals and Open Graph tags.
 *
 * Plain TypeScript only (no assets or JSX): vite.config.js imports it in Node.
 */
import { contact, home, howIWork, notFound, projects, site } from './content.ts';
import { seloriaPrivacy, seloriaSupport } from './pages/seloria/content.ts';
import { seloria } from './seloriaContent.ts';

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
};

export const routes = [
  { path: '/', title: home.pageTitle, description: home.description },
  {
    path: '/how-i-work',
    title: howIWork.pageTitle,
    description: howIWork.description,
  },
  {
    path: '/projects',
    title: projects.pageTitle,
    description: projects.description,
  },
  { path: '/contact', title: contact.pageTitle, description: contact.description },
  { path: '/seloria', title: seloria.pageTitle, description: seloria.description },
  {
    path: '/seloria/privacy',
    title: seloriaPrivacy.documentTitle,
    description: seloriaPrivacy.description,
  },
  {
    path: '/seloria/support',
    title: seloriaSupport.documentTitle,
    description: seloriaSupport.description,
  },
] as const satisfies readonly RouteMeta[];

export type RoutePath = (typeof routes)[number]['path'];

export const canonicalUrl = (path: string) => `${site.url}${path}`;

/** Head for unknown URLs (served from 404.html with a 404 status). */
export const notFoundHead = {
  title: notFound.pageTitle,
  description: notFound.description,
  canonical: null,
};

const escapeAttr = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/** Replace the content of one `<meta {key}="{name}" content="...">` tag. */
const setMeta = (html: string, key: 'name' | 'property', name: string, value: string) => {
  const tag = new RegExp(`(<meta\\s+${key}="${name}"\\s+content=")[^"]*(")`);
  if (!tag.test(html)) throw new Error(`index.html is missing <meta ${key}="${name}">`);
  return html.replace(tag, `$1${escapeAttr(value)}$2`);
};

/**
 * Rewrite index.html's static head for one page. `canonical: null` (the 404)
 * drops the canonical and og:url tags and marks the page noindex.
 */
export const applyHead = (
  html: string,
  {
    title,
    description,
    canonical,
  }: { title: string; description: string; canonical: string | null }
) => {
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`);
  out = setMeta(out, 'name', 'description', description);
  out = setMeta(out, 'property', 'og:title', title);
  out = setMeta(out, 'property', 'og:description', description);
  out = setMeta(out, 'name', 'twitter:title', title);
  out = setMeta(out, 'name', 'twitter:description', description);
  if (canonical === null) {
    return out
      .replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '')
      .replace(/\s*<meta property="og:url" content="[^"]*" \/>/, '')
      .replace('</title>', '</title>\n    <meta name="robots" content="noindex" />');
  }
  out = setMeta(out, 'property', 'og:url', canonical);
  return out.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`);
};
