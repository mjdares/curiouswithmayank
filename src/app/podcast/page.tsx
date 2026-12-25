import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';
import SocialFollow from '@/components/SocialFollow';

export const metadata: Metadata = {
  title: 'Curious with Mayank Podcast - Conversations with Entrepreneurs | Curious with Mayank',
  description: 'Join Mayank Jain on Curious with Mayank podcast for conversations about brand building, consumer psychology, marketing strategy with entrepreneurs and industry leaders.',
  keywords: 'Curious with Mayank podcast, Mayank Jain, entrepreneur conversations, brand building, marketing psychology, consumer psychology, startup stories, business podcast, Indian entrepreneurs, SME stories',
  openGraph: {
    title: 'Curious with Mayank Podcast - Conversations with Entrepreneurs',
    description: 'Join Mayank Jain on Curious with Mayank podcast for conversations about brand building, consumer psychology, marketing strategy with entrepreneurs and industry leaders.',
    url: 'https://curiouswithmayank.com/podcast/',
    siteName: 'Curious with Mayank',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://curiouswithmayank.com/og-podcast.jpg',
        width: 1200,
        height: 630,
        alt: 'Curious with Mayank Podcast - Conversations with Entrepreneurs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Curious with Mayank Podcast - Conversations with Entrepreneurs',
    description: 'Join Mayank Jain on Curious with Mayank podcast for conversations about brand building, consumer psychology, marketing strategy with entrepreneurs.',
    images: ['https://curiouswithmayank.com/og-podcast.jpg'],
    creator: '@curiouswithmayank',
  },
  alternates: {
    canonical: 'https://curiouswithmayank.com/podcast/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

const shows = [
  {
    index: 'I',
    title: 'Curious with Mayank',
    description:
      'The untold stories of Indian SMEs, startups and core manufacturing. What they actually solve for the person at the end of the chain, what it costs them, and what they would do differently.',
    items: [
      'Indian SME and startup stories',
      'Manufacturing sector innovation',
      'Problem solving case studies',
      'Brand building and consumer psychology',
      'Marketing strategies for growth',
    ],
  },
  {
    index: 'II',
    title: 'Machine with Mayank',
    description:
      'The systems underneath the story. Automation, AI integration and the digital transformation work that rarely makes it into a keynote because it is not photogenic.',
    items: [
      'Technology training sessions',
      'Automation implementation',
      'AI integration strategies',
      'Digital transformation',
    ],
  },
];

const topics = ['Technology', 'Branding', 'Innovation', 'Leadership'];

/**
 * Links point at the start of each video. The URLs supplied carried &t=
 * offsets (20s and 682s) from wherever playback happened to be when they were
 * copied, which would drop a first-time viewer into the middle of the episode.
 */
const episodes = [
  {
    title: "The Signal",
    guest: "Dr. Anupama Maruvada",
    role: "Founder & Clinical Director (CBT2)",
    note: "Episode 1, Part 1",
    image: "/the-signal-ep1.jpg",
    href: "https://www.youtube.com/watch?v=7KLTuDaaJdg",
  },
  {
    title: "The Architect’s Blueprint",
    guest: "Kiran Hanumaiah",
    role: "Principal Architect, Design Matters",
    note: "Episode 1, Part 1",
    image: "/Podcast_image_2.jpg",
    href: "https://www.youtube.com/watch?v=2zVGbFDoKcM",
  },
  {
    title: "The Art of Control",
    guest: "Krishna Singhal",
    role: "Designing VRL",
    note: "Curious with Mayank",
    image: "/Podcast_image_1.jpg",
    href: "https://www.youtube.com/watch?v=NzLgo-A3dHE",
  },
];

const guests = [
  {
    title: 'Founders and operators',
    body: 'People building something real and solving a problem they can describe in plain language.',
  },
  {
    title: 'Technology leaders',
    body: 'The people who have actually shipped the system, not only specified it.',
  },
  {
    title: 'Industry specialists',
    body: 'Deep knowledge of one narrow thing, and the patience to explain why it matters.',
  },
];

const expect = [
  '30 to 60 minute conversation',
  'Remote recording, good audio on both ends',
  'Edited properly before it goes out',
  'Cross promotion across social',
  'Clips you can use on your own channels',
];

export default function PodcastPage() {
  return (
    <div className="relative min-h-screen bg-ink">
      <SiteNav active="Podcast" />

      <main className="relative z-[2]">
        {/* HERO */}
        <section className="pt-[7.5rem] sm:pt-36">
          <div className="shell">
            <div className="flex items-baseline justify-between gap-6 border-b border-hair pb-5">
              <p className="t-eyebrow">
                Podcast <span className="text-dim">/</span> Two shows
              </p>
              <p className="t-eyebrow hidden sm:block">Recorded in India</p>
            </div>

            <h1 className="t-display mt-16 max-w-4xl text-paper" data-reveal>
              Most business advice online is written by people who have never had
              to <span className="text-dim">collect a payment.</span>
            </h1>

            <p className="t-lead measure-wide mt-9" data-reveal style={delay(90)}>
              So I go and ask the people who have. Founders, operators and
              manufacturers, talking about the parts of the job that do not make
              it into the press release.
            </p>

            <div className="mt-11 flex flex-wrap gap-4" data-reveal style={delay(150)}>
              <a
                href="https://youtube.com/@curiouswithmayank"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
              >
                Watch on YouTube
              </a>
              <a href="#be-guest" className="btn btn-ghost">
                Come on the show
              </a>
            </div>
          </div>
        </section>

        {/* EPISODES */}
        <section className="py-24 sm:py-28">
          <div className="shell">
            <div className="flex items-baseline gap-6">
              <p className="t-eyebrow shrink-0">Recent conversations</p>
              <hr className="rule w-full" />
            </div>

            <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-10">
              {episodes.map((ep, i) => (
                <a
                  key={ep.title}
                  href={ep.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                  data-reveal
                  style={delay(i * 90)}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border border-hair bg-black">
                    <Image
                      src={ep.image}
                      alt={`${ep.title} with ${ep.guest}`}
                      fill
                      sizes="(min-width: 768px) 34rem, 90vw"
                      className="object-contain transition-opacity duration-500 group-hover:opacity-90"
                    />
                  </div>

                  <p className="t-eyebrow mt-6">{ep.note}</p>
                  <h2 className="row-title t-h2 mt-4 text-paper">{ep.title}</h2>
                  <p className="mt-4 text-[0.9375rem] font-light text-muted">
                    <span className="text-paper">{ep.guest}</span>
                    <span className="text-dim"> / </span>
                    {ep.role}
                  </p>
                  <span className="link-chev mt-6 inline-flex">Watch the episode</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SHOWS */}
        <section className="border-t border-hair py-24 sm:py-32">
          <div className="shell">
            <div className="flex items-baseline gap-6">
              <p className="t-eyebrow shrink-0">The shows</p>
              <hr className="rule w-full" />
            </div>

            <div className="mt-4">
              {shows.map((show, i) => (
                <article
                  key={show.title}
                  className="grid gap-6 border-b border-hair py-12 lg:grid-cols-[4rem_1fr_1fr] lg:gap-12"
                  data-reveal
                  style={delay(i * 80)}
                >
                  <p className="font-display text-3xl text-accent">{show.index}</p>
                  <div>
                    <h2 className="t-h2 text-paper">{show.title}</h2>
                    <p className="t-body mt-5">{show.description}</p>
                  </div>
                  <ul className="space-y-3 lg:pt-3">
                    {show.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[0.8125rem] font-light text-muted"
                      >
                        <span className="mt-[0.55rem] h-px w-3 shrink-0 bg-hair-strong" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-16 flex flex-wrap items-baseline gap-x-10 gap-y-4" data-reveal>
              <p className="t-eyebrow">Recurring themes</p>
              {topics.map((topic) => (
                <span key={topic} className="font-display text-2xl text-paper">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* GUEST */}
        <section className="border-y border-hair bg-ink-raise py-24 sm:py-32">
          <div className="shell">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="t-eyebrow">Guests</p>
                <h2 className="t-h2 mt-7 text-paper" data-reveal>
                  Who I am
                  <br />
                  looking for
                </h2>
                <p className="t-lead measure mt-7" data-reveal style={delay(80)}>
                  You do not need a large audience or a funding round. You need
                  something you know well and are willing to be honest about.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div>
                  {guests.map((guest, i) => (
                    <div
                      key={guest.title}
                      className="border-t border-hair py-7 last:border-b"
                      data-reveal
                      style={delay(i * 70)}
                    >
                      <h3 className="t-h3 text-paper">{guest.title}</h3>
                      <p className="t-body mt-3">{guest.body}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-12">
                  <p className="t-eyebrow">What to expect</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {expect.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[0.8125rem] font-light text-muted"
                      >
                        <span className="mt-[0.55rem] h-px w-3 shrink-0 bg-hair-strong" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SocialFollow variant="compact" />

        {/* APPLY */}
        <section id="be-guest" className="scroll-mt-24 border-t border-hair py-24 sm:py-32">
          <div className="shell">
            <div className="mx-auto mb-16 max-w-2xl">
              <h2 className="t-h2 text-paper" data-reveal>
                Pitch me your story
              </h2>
              <p className="t-lead mt-6" data-reveal style={delay(80)}>
                Tell me what you have built and the part of it most people get
                wrong. If there is an episode in it, I will write back.
              </p>
              <Link
                href="/blog/how-to-get-on-podcasts-as-a-guest-2026"
                className="link-chev mt-6 inline-flex"
                data-reveal
                style={delay(120)}
              >
                New to guesting? Read the guide
              </Link>
            </div>
            <ContactForm type="podcast" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
