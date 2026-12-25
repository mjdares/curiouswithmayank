import Link from 'next/link';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';
import { type Block, getPost, posts } from '@/content/posts';

const SITE = 'https://curiouswithmayank.com';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `${SITE}/blog/${post.slug}/`;
  return {
    title: `${post.plainTitle} | Curious with Mayank`,
    description: post.description,
    authors: [{ name: 'Mayank Jain' }],
    alternates: { canonical: url },
    openGraph: {
      title: post.plainTitle,
      description: post.description,
      url,
      siteName: 'Curious with Mayank',
      type: 'article',
      publishedTime: post.isoDate,
      modifiedTime: post.updated?.isoDate ?? post.isoDate,
      authors: ['Mayank Jain'],
      images: [
        {
          url: `${SITE}${post.image ?? '/og-image.jpg'}`,
          width: post.image ? 1600 : 1200,
          height: post.image ? 1000 : 630,
          alt: post.plainTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.plainTitle,
      description: post.description,
      images: [`${SITE}${post.image ?? '/og-image.jpg'}`],
    },
  };
}

/** Turns [label](url) into a link. Everything else is left as plain text. */
function inline(text: string): ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!m) return part;
    return m[2].startsWith('/') ? (
      <Link key={i} href={m[2]}>
        {m[1]}
      </Link>
    ) : (
      <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">
        {m[1]}
      </a>
    );
  });
}

function renderBlock(block: Block, i: number) {
  switch (block.t) {
    case 'h2':
      return <h2 key={i}>{block.text}</h2>;
    case 'h3':
      return <h3 key={i}>{block.text}</h3>;
    case 'p':
      return <p key={i}>{inline(block.text)}</p>;
    case 'ul':
      return (
        <ul key={i}>
          {block.items.map((item) => (
            <li key={item}>{inline(item)}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={i}>
          {block.items.map((item) => (
            <li key={item}>{inline(item)}</li>
          ))}
        </ol>
      );
    case 'callout':
      return (
        <aside
          key={i}
          className="border-l border-accent/60 bg-ink-raise py-7 pl-7 pr-6"
        >
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
            {block.label}
          </p>
          <p className="mt-4">{inline(block.text)}</p>
        </aside>
      );
    case 'quote':
      return (
        <blockquote
          key={i}
          className="my-12 border-t border-hair pt-9 font-display text-[clamp(1.35rem,2.6vw,2rem)] italic leading-[1.35] tracking-tight text-paper"
        >
          &ldquo;{block.text}&rdquo;
        </blockquote>
      );
    case 'figure':
      return (
        <figure key={i} className="my-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            loading="lazy"
            className="h-auto w-full border border-hair"
          />
          <figcaption className="mt-4 text-[0.8125rem] font-light leading-relaxed text-muted">
            {block.caption}
          </figcaption>
        </figure>
      );
    case 'table':
      return (
        <div key={i} className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
          <table className="article-table">
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell) => (
                    <td key={cell}>{inline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE}/blog/${post.slug}/`;
  const others = posts.filter((p) => p.slug !== post.slug);
  const more = (
    post.related
      ? others.filter((p) => post.related!.includes(p.slug))
      : [
          ...others.filter((p) => p.tag === post.tag),
          ...others.filter((p) => p.tag !== post.tag),
        ]
  ).slice(0, 2);
  const image = `${SITE}${post.image ?? '/og-image.jpg'}`;

  // Article + Breadcrumb, generated from the same data as the page
  // so the structured data cannot drift from the visible content.
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.plainTitle,
      description: post.description,
      datePublished: post.isoDate,
      dateModified: post.updated?.isoDate ?? post.isoDate,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      image: [image],
      author: {
        '@type': 'Person',
        '@id': `${SITE}/about/#mayank`,
        name: 'Mayank Jain',
        url: `${SITE}/about/`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Curious with Mayank',
        url: SITE,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE}/blog/` },
        { '@type': 'ListItem', position: 3, name: post.plainTitle, item: url },
      ],
    },
  ];

  return (
    <div className="relative min-h-screen bg-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteNav active="Journal" />

      <main className="relative z-[2]">
        {/* HERO */}
        <article>
          <header className="pt-[7.5rem] sm:pt-36">
            <div className="shell">
              <nav
                aria-label="Breadcrumb"
                className="flex items-baseline gap-3 border-b border-hair pb-5"
              >
                <Link
                  href="/blog"
                  className="t-eyebrow transition-colors hover:text-paper"
                >
                  The Journal
                </Link>
                <span className="t-eyebrow text-dim">/</span>
                <span className="t-eyebrow text-accent">{post.tag}</span>
              </nav>

              <h1
                className="t-display mt-14 max-w-4xl text-paper"
                data-reveal
              >
                {post.title.before}
                <em className="not-italic text-dim">{post.title.em}</em>
                {post.title.after}
              </h1>

              <p
                className="t-lead measure-wide mt-8"
                data-reveal
                style={{ '--reveal-delay': '90ms' } as React.CSSProperties}
              >
                {post.standfirst}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-hair pt-6">
                <Link
                  href="/about"
                  rel="author"
                  className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-paper transition-colors hover:text-accent"
                >
                  By Mayank Jain
                </Link>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-dim">
                  Published{' '}
                  <time dateTime={post.isoDate}>{post.date}</time>
                </span>
                {post.updated && (
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-dim">
                    Updated{' '}
                    <time dateTime={post.updated.isoDate}>
                      {post.updated.date}
                    </time>
                  </span>
                )}
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-dim">
                  {post.readTime}
                </span>
              </div>
            </div>
          </header>

          {/* TL;DR */}
          <div className="shell mt-14">
            <aside className="max-w-3xl border border-hair bg-ink-raise p-8 sm:p-10">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
                The short answer
              </p>
              <p className="mt-5 text-[1.0625rem] font-light leading-[1.75] text-paper">
                {post.tldr}
              </p>
            </aside>
          </div>

          {/* BODY */}
          <div className="shell py-20 sm:py-24">
            <div className="prose-article">
              {post.body.map(renderBlock)}

              {/* Key takeaways close the body, as on the Distk template */}
              <ul className="mt-6">
                {post.takeaways.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {post.sources && (
                <>
                  <h2>Sources</h2>
                  <ul>
                    {post.sources.map((src) => (
                      <li key={src.href}>
                        <a
                          href={src.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {src.title}
                        </a>
                        , {src.publisher}, {src.date}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {post.updated && <p>What changed: {post.updated.note}</p>}
            </div>
          </div>

          {/* FAQ */}
          {post.faqs.length > 0 && (
          <section className="border-y border-hair bg-ink-raise py-20 sm:py-24">
            <div className="shell">
              <div className="flex items-baseline gap-6">
                <p className="t-eyebrow shrink-0">Frequently asked</p>
                <hr className="rule w-full" />
              </div>

              <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
                {post.faqs.map((faq) => (
                  <div key={faq.q}>
                    <h2 className="t-h3 text-paper">{faq.q}</h2>
                    <p className="t-body mt-3">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          )}

          {/* CTA */}
          <section className="py-20 sm:py-24">
            <div className="shell">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div>
                  <h2 className="t-h2 max-w-xl text-paper">
                    {post.cta.heading}
                  </h2>
                  <p className="t-body measure mt-5">{post.cta.text}</p>
                </div>
                <Link href={post.cta.href} className="btn btn-solid shrink-0">
                  {post.cta.label}
                </Link>
              </div>
            </div>
          </section>
        </article>

        {/* MORE */}
        {more.length > 0 && (
          <section className="border-t border-hair py-20 sm:py-24">
            <div className="shell">
              <div className="flex items-baseline gap-6">
                <p className="t-eyebrow shrink-0">Read next</p>
                <hr className="rule w-full" />
              </div>

              <div className="mt-4">
                {more.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="row group grid gap-4 sm:grid-cols-[9rem_1fr_auto] sm:gap-10"
                  >
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent sm:pt-2">
                      {p.tag}
                    </p>
                    <div>
                      <h2 className="row-title t-h3 text-paper">
                        {p.plainTitle}
                      </h2>
                      <p className="t-body measure mt-3">{p.standfirst}</p>
                    </div>
                    <span
                      className="text-lg text-dim transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:pt-2"
                      aria-hidden
                    >
                      ›
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
