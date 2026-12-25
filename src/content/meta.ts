import type { Metadata } from 'next';

const SITE = 'https://curiouswithmayank.com';

/** Page metadata with matching canonical, Open Graph and Twitter values. */
export function pageMeta(
  path: string,
  title: string,
  description: string,
  image = '/og-training.jpg'
): Metadata {
  const url = SITE + path;
  return {
    title: `${title} | Curious with Mayank`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Curious with Mayank',
      locale: 'en_IN',
      type: 'website',
      images: [{ url: SITE + image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SITE + image],
    },
  };
}
