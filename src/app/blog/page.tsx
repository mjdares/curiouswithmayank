import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';
import { posts } from '@/content/posts';

export const metadata: Metadata = {
  title: 'The Journal - Notes on Brand, Sales & Automation | Curious with Mayank',
  description:
    'Long form notes on brand positioning, sales training and business automation, written from fourteen years of doing the work rather than reading about it.',
  keywords:
    'brand strategy blog, business automation blog, sales training articles, SME growth, startup marketing, Mayank Jain, Curious with Mayank journal',
  openGraph: {
    title: 'The Journal - Notes on Brand, Sales & Automation',
    description:
      'Long form notes on brand positioning, sales training and business automation, written from fourteen years of doing the work.',
    url: 'https://curiouswithmayank.com/blog/',
    siteName: 'Curious with Mayank',
    type: 'website',
    images: [
      {
        url: 'https://curiouswithmayank.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Curious with Mayank',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Journal - Notes on Brand, Sales & Automation',
    description:
      'Long form notes on brand positioning, sales training and business automation.',
    images: ['https://curiouswithmayank.com/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://curiouswithmayank.com/blog/',
  },
};

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

const listSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'The Journal, Curious with Mayank',
  url: 'https://curiouswithmayank.com/blog/',
  description:
    'Notes on brand positioning, sales training and business automation.',
  author: {
    '@type': 'Person',
    '@id': 'https://curiouswithmayank.com/about/#mayank',
    name: 'Mayank Jain',
    url: 'https://curiouswithmayank.com/about/',
  },
  blogPost: posts.map((p) => ({
    '@type': 'BlogPosting',
    headline: p.plainTitle,
    description: p.description,
    datePublished: p.isoDate,
    url: `https://curiouswithmayank.com/blog/${p.slug}/`,
  })),
};

export default function BlogIndex() {
  return (
    <div className="relative min-h-screen bg-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
      />
      <SiteNav active="Journal" />

      <main className="relative z-[2]">
        {/* HERO */}
        <section className="pt-[7.5rem] sm:pt-36">
          <div className="shell">
            <div className="flex items-baseline justify-between gap-6 border-b border-hair pb-5">
              <p className="t-eyebrow">
                The Journal <span className="text-dim">/</span> Brand, sales
                &amp; automation
              </p>
              <p className="t-eyebrow hidden sm:block">
                {posts.length} {posts.length === 1 ? 'piece' : 'pieces'}
              </p>
            </div>

            <h1 className="t-display mt-16 max-w-4xl text-paper" data-reveal>
              What I have learned,
              <span className="text-dim"> written down properly.</span>
            </h1>

            <p className="t-lead measure-wide mt-9" data-reveal style={delay(90)}>
              Long form notes on the things I get asked about most: positioning
              that a customer will repeat, sales teams that disqualify early,
              and automation that keeps running after the person who built it
              has moved on.
            </p>
          </div>
        </section>

        {/* POSTS */}
        <section className="py-24 sm:py-32">
          <div className="shell">
            <div className="flex items-baseline gap-6">
              <p className="t-eyebrow shrink-0">All writing</p>
              <hr className="rule w-full" />
            </div>

            <div className="mt-4">
              {posts.map((post, i) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="row group grid gap-5 sm:grid-cols-[9rem_1fr_auto] sm:gap-10"
                  data-reveal
                  style={delay(i * 70)}
                >
                  <div className="sm:pt-2">
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
                      {post.tag}
                    </p>
                    <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-dim">
                      {post.date}
                    </p>
                  </div>

                  <div>
                    <h2 className="row-title t-h3 text-paper">
                      {post.plainTitle}
                    </h2>
                    <p className="t-body measure mt-3">{post.standfirst}</p>
                  </div>

                  <div className="flex items-center gap-4 sm:items-start sm:pt-2">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                      {post.readTime}
                    </span>
                    <span
                      className="text-lg text-dim transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                      aria-hidden
                    >
                      ›
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-hair py-24 sm:py-28">
          <div className="shell">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <h2 className="t-h2 max-w-xl text-paper" data-reveal>
                  Rather talk it through than read about it?
                </h2>
                <p className="t-body measure mt-5" data-reveal style={delay(80)}>
                  Most of this started as a conversation with a founder who was
                  stuck on something specific. If that sounds familiar, the
                  fastest route is usually to just ask.
                </p>
              </div>
              <Link href="/contact" className="btn btn-solid shrink-0">
                Start a conversation
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
