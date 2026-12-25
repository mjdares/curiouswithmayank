import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';
import { episodes, getEpisode } from '@/content/episodes';

const SITE = 'https://curiouswithmayank.com';
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return episodes.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ep = getEpisode((await params).slug);
  if (!ep) return {};
  const url = `${SITE}/podcast/${ep.slug}/`;
  const image = `${SITE}${ep.image.src}`;
  return {
    title: `${ep.plainTitle} | Curious with Mayank`,
    description: ep.description,
    alternates: { canonical: url },
    openGraph: {
      title: ep.plainTitle,
      description: ep.description,
      url,
      siteName: 'Curious with Mayank',
      locale: 'en_IN',
      type: 'article',
      images: [{ url: image, width: ep.image.width, height: ep.image.height, alt: ep.plainTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: ep.plainTitle,
      description: ep.description,
      images: [image],
    },
  };
}

const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default async function EpisodePage({ params }: Props) {
  const ep = getEpisode((await params).slug);
  if (!ep) notFound();

  const url = `${SITE}/podcast/${ep.slug}/`;
  const watch = `https://www.youtube.com/watch?v=${ep.videoId}`;
  const at = (s: number) => `${watch}&t=${s}s`;

  const video = {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: ep.plainTitle,
      description: ep.description,
      thumbnailUrl: [`https://i.ytimg.com/vi/${ep.videoId}/hqdefault.jpg`],
      uploadDate: ep.uploadDate,
      duration: `PT${Math.floor(ep.length / 60)}M${ep.length % 60}S`,
      embedUrl: `https://www.youtube.com/embed/${ep.videoId}`,
      url,
      hasPart: ep.moments.map((m, i) => ({
        '@type': 'Clip',
        name: m.text,
        startOffset: m.at,
        endOffset: ep.moments[i + 1]?.at ?? ep.length,
        url: at(m.at),
      })),
  };

  // Video markup only where the video plays on this page.
  const schema = [
    ...(ep.embed === false ? [] : [video]),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Podcast', item: `${SITE}/podcast/` },
        { '@type': 'ListItem', position: 3, name: ep.plainTitle, item: url },
      ],
    },
  ];

  return (
    <div className="relative min-h-screen bg-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteNav active="Podcast" />

      <main className="relative z-[2]">
        <header className="pt-[7.5rem] sm:pt-36">
          <div className="shell">
            <nav
              aria-label="Breadcrumb"
              className="flex items-baseline gap-3 border-b border-hair pb-5"
            >
              <Link href="/podcast" className="t-eyebrow transition-colors hover:text-paper">
                Podcast
              </Link>
              <span className="t-eyebrow text-dim">/</span>
              <span className="t-eyebrow text-accent">{ep.show}</span>
            </nav>
            <h1 className="t-display mt-14 max-w-4xl text-paper">
              {ep.title.before}
              <span className="text-dim">{ep.title.em}</span>
            </h1>
            <p className="t-lead measure-wide mt-8">{ep.lead}</p>
          </div>
        </header>

        <div className="shell mt-14">
          <div className="aspect-video w-full max-w-4xl border border-hair bg-black">
            {ep.embed === false ? (
              <a
                href={watch}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-full w-full"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ep.image.src}
                  alt={`${ep.guest} in conversation with Mayank Jain`}
                  width={ep.image.width}
                  height={ep.image.height}
                  className="h-full w-full object-contain"
                />
                <span className="btn btn-solid absolute bottom-5 left-5">
                  Watch on YouTube
                </span>
              </a>
            ) : (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${ep.videoId}`}
              title={`${ep.plainTitle} (video)`}
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              loading="lazy"
            />
            )}
          </div>
          <p className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-dim">
            {Math.round(ep.length / 60)} minutes{' / '}
            <a
              href={watch}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-accent"
            >
              Watch on YouTube
            </a>
          </p>
          {(ep.notice || ep.disclosure) && (
            <aside className="mt-8 max-w-3xl border-l border-accent/60 bg-ink-raise py-6 pl-7 pr-6">
              {ep.notice && <p className="t-body">{ep.notice}</p>}
              {ep.disclosure && <p className="t-body mt-3">{ep.disclosure}</p>}
            </aside>
          )}
        </div>

        <div className="shell py-20 sm:py-24">
          <div className="prose-article">
            <h2>What is in the episode?</h2>
            <ul>
              {ep.moments.map((m) => (
                <li key={m.at}>
                  <a href={at(m.at)} target="_blank" rel="noopener noreferrer">
                    {clock(m.at)}
                  </a>{' '}
                  {m.text}
                </li>
              ))}
            </ul>

            <h2>Three things worth keeping</h2>
            {ep.takeaways.map((t) => (
              <div key={t.title}>
                <h3>{t.title}</h3>
                <p className="mt-3">{t.body}</p>
              </div>
            ))}

            {ep.sections.map((s) => (
              <section key={s.q}>
                <h2>{s.q}</h2>
                {s.a.map((para) => (
                  <p key={para} className="mt-6">
                    {para}
                  </p>
                ))}
              </section>
            ))}

            <blockquote className="my-12 border-t border-hair pt-9 font-display text-[clamp(1.35rem,2.6vw,2rem)] italic leading-[1.35] tracking-tight text-paper">
              &ldquo;{ep.quote.text}&rdquo;
              <footer className="mt-5 font-mono text-[0.65rem] uppercase not-italic tracking-[0.18em] text-muted">
                {ep.guest}, at{' '}
                <a href={at(ep.quote.at)} target="_blank" rel="noopener noreferrer">
                  {clock(ep.quote.at)}
                </a>
              </footer>
            </blockquote>

            <h2>About {ep.guest}</h2>
            <p>{ep.about}</p>
            <p>
              <Link href={ep.next.href}>{ep.next.label}</Link>
            </p>
            <p>
              This page is an edited summary of the recording, not a word for
              word transcript. If something is wrong, write to{' '}
              <a href="mailto:connect@distk.in">connect@distk.in</a>.
            </p>
          </div>
        </div>

        <section className="border-t border-hair py-20 sm:py-24">
          <div className="shell flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="t-h2 max-w-xl text-paper">
                Have you built something worth explaining?
              </h2>
              <p className="t-body measure mt-5">
                You do not need a large audience. You need something you know
                well and are willing to be honest about.
              </p>
            </div>
            <Link href="/podcast#be-guest" className="btn btn-solid shrink-0">
              Come on the show
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
