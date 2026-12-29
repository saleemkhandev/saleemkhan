/**
 * Blog-local site constants.
 *
 * Public production URLs use the platform domain with Blog mounted at `/blog`.
 * The Angular app continues to route internally as `/` and `/:slug`; the
 * deployment layer (baseHref + Vercel path routing) handles the public mount.
 */
export const BLOG_SITE = {
  name: 'Saleem Khan',
  author: 'Saleem Khan',
  siteName: 'Saleem Khan · Engineering Blog',
  domain: 'https://saleemkhan.dev',
  /** Public path prefix where Blog is mounted in production. */
  basePath: '/blog',
  listTitle: "Saleem Khan's Engineering Blog | Angular and Architecture",
  listDescription:
    'Engineering blog by Saleem Khan — articles on frontend architecture, Angular, Nx, and software engineering.',
  listHeading: "Saleem Khan's Engineering Blog",
  portfolioUrl: 'https://saleemkhan.dev/',
  personId: 'https://saleemkhan.dev/#person',
  /** Shared platform OG image until per-post images exist. */
  ogImage: {
    src: 'https://saleemkhan.dev/images/og-image.jpg',
    alt: 'Saleem Khan — Senior Software Engineer',
    width: 1200,
    height: 800,
  },
} as const;

/** Absolute public URL for the Blog index (`https://saleemkhan.dev/blog`). */
export function blogIndexUrl(): string {
  return `${BLOG_SITE.domain}${BLOG_SITE.basePath}`;
}

/** Absolute public URL for a published article. */
export function blogArticleUrl(slug: string): string {
  return `${BLOG_SITE.domain}${BLOG_SITE.basePath}/${slug}`;
}

/** Absolute public URL for the Blog sitemap. */
export function blogSitemapUrl(): string {
  return `${BLOG_SITE.domain}${BLOG_SITE.basePath}/sitemap.xml`;
}

/** Absolute public URL for the Blog RSS feed. */
export function blogRssUrl(): string {
  return `${BLOG_SITE.domain}${BLOG_SITE.basePath}/rss.xml`;
}

/** Shared Person node referenced by Blog and BlogPosting JSON-LD. */
export function blogPersonJsonLd(): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': BLOG_SITE.personId,
    name: BLOG_SITE.author,
    url: BLOG_SITE.portfolioUrl,
  };
}
