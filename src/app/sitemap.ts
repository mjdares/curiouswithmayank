import type { MetadataRoute } from 'next';
import { episodes } from '@/content/episodes';
import { posts } from '@/content/posts';

export const dynamic = 'force-static';

const SITE = 'https://curiouswithmayank.com';

/**
 * lastModified is the date the page's content really changed, not the build
 * date. Update an entry here only when the page itself is revised.
 */
const pages: [path: string, lastModified: string][] = [
  ['/', '2026-08-06'],
  ['/about/', '2026-12-25'],
  ['/training/', '2026-12-26'],
  ['/training/sales-training/', '2026-12-26'],
  ['/training/ai-training-for-teams/', '2026-12-26'],
  ['/training/international/', '2026-12-26'],
  ['/speaking/', '2026-12-25'],
  ['/podcast/', '2026-12-25'],
  ['/brand-kickstart/', '2026-08-05'],
  ['/contact/', '2026-12-25'],
];

const postDate = (p: (typeof posts)[number]) => p.updated?.isoDate ?? p.isoDate;

export default function sitemap(): MetadataRoute.Sitemap {
  const newest = posts.map(postDate).sort().at(-1)!;
  return [
    ...pages.map(([path, lastModified]) => ({ url: SITE + path, lastModified })),
    ...episodes.map((e) => ({
      url: `${SITE}/podcast/${e.slug}/`,
      lastModified: '2026-12-25',
    })),
    { url: `${SITE}/blog/`, lastModified: newest },
    ...posts.map((p) => ({
      url: `${SITE}/blog/${p.slug}/`,
      lastModified: postDate(p),
    })),
  ];
}
