// Languages and page paths. English lives at the root, Polish under /pl, and both use the
// same page slugs so the language switch is a prefix change and nothing else.
//
// NOT WIRED YET: nothing imports this file. See SALES_PAGE_DESIGN.md.

export type Lang = 'en' | 'pl';
export const LANGS: Lang[] = ['en', 'pl'];

/** The three offers, each with its own page. */
export type ServiceSlug = 'apps' | 'consulting' | 'training';
export const SERVICE_SLUGS: ServiceSlug[] = ['apps', 'consulting', 'training'];

/** Language of a page, read from its path: everything under /pl is Polish. */
export function langOf(url: { pathname: string }): Lang {
  return /^\/pl(\/|$)/.test(url.pathname) ? 'pl' : 'en';
}

/** Path without the language prefix, always with a trailing slash: '/', '/apps/'. */
export function barePath(pathname: string): string {
  const p = pathname.replace(/^\/pl(?=\/|$)/, '').replace(/index\.html$/, '');
  const lead = p.startsWith('/') ? p : `/${p}`;
  return lead.endsWith('/') ? lead : `${lead}/`;
}

/** `path` is a bare path ('/', '/apps/'); returns it in the given language. */
export function localized(lang: Lang, path: string): string {
  return lang === 'pl' ? `/pl${path}` : path;
}

export const homePath = (lang: Lang): string => localized(lang, '/');
export const servicePath = (lang: Lang, slug: ServiceSlug): string => localized(lang, `/${slug}/`);
export const isHome = (pathname: string): boolean => barePath(pathname) === '/';
