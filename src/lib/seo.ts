import type { Metadata } from 'next';

/** Live production domain. Every canonical, sitemap and Open Graph URL is built from this. */
export const SITE_URL = 'https://solutions.zoragroup.lk';
export const SITE_NAME = 'Zora Solutions';

/**
 * Open Graph block for an inner page. Next.js replaces (does not merge) the parent's
 * openGraph object, so each page must repeat type, siteName and locale.
 * The share image comes from src/app/opengraph-image.png, which applies to every route.
 */
export function pageOpenGraph(
  path: string,
  title: string,
  description: string
): NonNullable<Metadata['openGraph']> {
  return {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    url: `${SITE_URL}${path}`,
    title,
    description,
  };
}
