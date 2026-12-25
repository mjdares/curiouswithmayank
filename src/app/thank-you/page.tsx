import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';

export const metadata: Metadata = {
  title: 'Thank You - Request Received | Curious with Mayank',
  description: 'Thank you for your interest in Brand Kickstart. Your brief has been received and I will be in touch within a day or two.',
  keywords: 'thank you, request received, Brand Kickstart, Mayank Jain, business consultation',
  openGraph: {
    title: 'Thank You - Request Received',
    description: 'Thank you for your interest in Brand Kickstart. Your brief has been received.',
    url: 'https://curiouswithmayank.com/thank-you/',
    siteName: 'Curious with Mayank',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://curiouswithmayank.com/og-thankyou.jpg',
        width: 1200,
        height: 630,
        alt: 'Thank You - Request Received - Curious with Mayank',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thank You - Request Received',
    description: 'Thank you for your interest in Brand Kickstart. Your brief has been received.',
    images: ['https://curiouswithmayank.com/og-thankyou.jpg'],
    creator: '@curiouswithmayank',
  },
  alternates: {
    canonical: 'https://curiouswithmayank.com/thank-you/',
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

const next = [
  {
    index: 'I',
    title: 'I read the brief',
    body: 'Usually the same day. If something is unclear I will ask before proposing anything.',
  },
  {
    index: 'II',
    title: 'We take a call',
    body: 'Thirty minutes on your vision, the scope and what the page actually needs to do.',
  },
  {
    index: 'III',
    title: 'You get a written scope',
    body: 'A quote and a timeline, in writing, with what is included and what is not.',
  },
];

const prep = [
  {
    title: 'Visual identity',
    body: 'Gather any logo files, brand colours or existing material you want carried through.',
  },
  {
    title: 'Your message',
    body: 'Write down, in one sentence, what you do and who it is for. It is harder than it sounds.',
  },
  {
    title: 'Social accounts',
    body: 'Set up whichever channels you want connected, so they can be linked at launch.',
  },
];

export default function ThankYou() {
  return (
    <div className="relative min-h-screen bg-ink">
      <SiteNav />

      <main className="relative z-[2]">
        <section className="pt-[7.5rem] sm:pt-36">
          <div className="shell">
            <div className="flex items-baseline justify-between gap-6 border-b border-hair pb-5">
              <p className="t-eyebrow">
                Received <span className="text-dim">/</span> Brand Kickstart
                brief
              </p>
              <p className="t-eyebrow hidden sm:block">connect@distk.in</p>
            </div>

            <h1 className="t-display mt-16 max-w-3xl text-paper" data-reveal>
              Thank you.
              <span className="text-dim"> It landed.</span>
            </h1>

            <p className="t-lead measure-wide mt-9" data-reveal style={delay(90)}>
              Your brief is with me. A confirmation is on its way to your inbox,
              and I will write back within a day or two to set up the strategy
              call.
            </p>

            <div className="mt-11 flex flex-wrap gap-4" data-reveal style={delay(150)}>
              <Link href="/" className="btn btn-solid">
                Back to the start
              </Link>
              <Link href="/podcast" className="btn btn-ghost">
                Listen while you wait
              </Link>
            </div>
          </div>
        </section>

        {/* WHAT HAPPENS NEXT */}
        <section className="py-24 sm:py-32">
          <div className="shell">
            <div className="flex items-baseline gap-6">
              <p className="t-eyebrow shrink-0">What happens next</p>
              <hr className="rule w-full" />
            </div>

            <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
              {next.map((step, i) => (
                <div key={step.index} data-reveal style={delay(i * 90)}>
                  <p className="font-display text-3xl text-accent">{step.index}</p>
                  <hr className="rule mt-6" />
                  <h2 className="t-h3 mt-6 text-paper">{step.title}</h2>
                  <p className="t-body mt-4">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PREP */}
        <section className="border-y border-hair bg-ink-raise py-24 sm:py-28">
          <div className="shell">
            <h2 className="t-h2 max-w-2xl text-paper" data-reveal>
              Three things worth doing before we talk
            </h2>

            <div className="mt-12">
              {prep.map((item, i) => (
                <div
                  key={item.title}
                  className="grid gap-3 border-t border-hair py-7 last:border-b sm:grid-cols-[16rem_1fr] sm:gap-10"
                  data-reveal
                  style={delay(i * 70)}
                >
                  <h3 className="t-h3 text-paper">{item.title}</h3>
                  <p className="t-body">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="shell">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <p className="t-h3 max-w-lg text-paper">
                Something urgent, or something you forgot to mention?
              </p>
              <a href="mailto:connect@distk.in" className="link-chev">
                connect@distk.in
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
