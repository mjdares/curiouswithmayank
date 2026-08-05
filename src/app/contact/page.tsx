import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';

export const metadata: Metadata = {
  title: 'Contact Mayank Jain - Business Consultation & Speaking Inquiries | Curious with Mayank',
  description: 'Get in touch with Mayank Jain for business consultation, training sessions, speaking engagements, and podcast collaborations. Expert in branding and automation.',
  keywords: 'contact Mayank Jain, business consultation, speaking inquiries, training sessions, branding expert, automation consultant, podcast guest, business growth',
  openGraph: {
    title: 'Contact Mayank Jain - Business Consultation & Speaking Inquiries',
    description: 'Get in touch with Mayank Jain for business consultation, training sessions, speaking engagements, and podcast collaborations. Expert in branding and automation.',
    url: 'https://curiouswithmayank.com/contact',
    siteName: 'Curious with Mayank',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://curiouswithmayank.com/og-contact.jpg',
        width: 1200,
        height: 630,
        alt: 'Contact Mayank Jain - Business Consultation & Speaking',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Mayank Jain - Business Consultation & Speaking Inquiries',
    description: 'Get in touch with Mayank Jain for business consultation, training sessions, speaking engagements, and podcast collaborations.',
    images: ['https://curiouswithmayank.com/og-contact.jpg'],
    creator: '@curiouswithmayank',
  },
  alternates: {
    canonical: 'https://curiouswithmayank.com/contact',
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

const routes = [
  {
    index: '01',
    title: 'Training and speaking',
    body: 'A session for your team, or a talk for your event. Tell me the room and the outcome you want.',
    href: '/training',
    action: 'Training',
  },
  {
    index: '02',
    title: 'Podcast guest',
    body: 'You have built something and are willing to be honest about how. Both shows are open.',
    href: '/podcast',
    action: 'Apply',
  },
  {
    index: '03',
    title: 'Brand Kickstart',
    body: 'A complete launch in about a week, delivered by Distk. Landing page, brand identity, social content and SEO groundwork.',
    href: '/brand-kickstart',
    action: 'Details',
  },
  {
    index: '04',
    title: 'Advisory and everything else',
    body: 'Brand, automation and growth work for SMEs. Use the form below and be specific about the problem.',
    href: '#write',
    action: 'Write to me',
  },
];

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-ink">
      <SiteNav active="Contact" />

      <main className="relative z-[2]">
        {/* HERO */}
        <section className="pt-[7.5rem] sm:pt-36">
          <div className="shell">
            <div className="flex items-baseline justify-between gap-6 border-b border-hair pb-5">
              <p className="t-eyebrow">
                Contact <span className="text-dim">/</span> Mayank Jain
              </p>
              <p className="t-eyebrow hidden sm:block">connect@distk.in</p>
            </div>

            <h1 className="t-display mt-16 max-w-4xl text-paper" data-reveal>
              Tell me what you are
              <span className="text-dim"> working on.</span>
            </h1>

            <p className="t-lead measure-wide mt-9" data-reveal style={delay(90)}>
              I read every message myself. The more specific you are about where
              you are stuck, the more useful my first reply will be.
            </p>

            <div className="mt-11" data-reveal style={delay(150)}>
              <a
                href="mailto:connect@distk.in"
                className="font-display text-[clamp(1.5rem,3vw,2.25rem)] text-paper transition-colors hover:text-accent"
              >
                connect@distk.in
              </a>
            </div>
          </div>
        </section>

        {/* ROUTES */}
        <section className="py-24 sm:py-32">
          <div className="shell">
            <div className="flex items-baseline gap-6">
              <p className="t-eyebrow shrink-0">Pick a door</p>
              <hr className="rule w-full" />
            </div>

            <div className="mt-8">
              {routes.map((route, i) => (
                <Link
                  key={route.index}
                  href={route.href}
                  className="row group grid gap-4 sm:grid-cols-[3.5rem_1fr_auto] sm:gap-8"
                  data-reveal
                  style={delay(i * 60)}
                >
                  <span className="font-mono text-[0.7rem] tracking-[0.2em] text-dim sm:pt-2">
                    {route.index}
                  </span>
                  <div>
                    <h2 className="row-title t-h3 text-paper">{route.title}</h2>
                    <p className="t-body measure mt-3">{route.body}</p>
                  </div>
                  <span className="flex items-center gap-3 self-center">
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
                      {route.action}
                    </span>
                    <span
                      className="text-lg text-dim transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                      aria-hidden
                    >
                      ›
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FORM */}
        <section id="write" className="scroll-mt-24 border-y border-hair bg-ink-raise py-24 sm:py-32">
          <div className="shell">
            <ContactForm type="general" />
          </div>
        </section>

        {/* ELSEWHERE */}
        <section className="py-24 sm:py-28">
          <div className="shell">
            <div className="grid gap-12 md:grid-cols-2">
              <div data-reveal>
                <p className="t-eyebrow">Direct</p>
                <p className="t-h3 mt-5 text-paper">
                  For partnerships, consulting and collaboration
                </p>
                <a
                  href="mailto:connect@distk.in"
                  className="mt-4 inline-block font-display text-2xl text-accent transition-colors hover:text-accent-bright"
                >
                  connect@distk.in
                </a>
              </div>

              <div data-reveal style={delay(90)}>
                <p className="t-eyebrow">Elsewhere</p>
                <ul className="mt-5 space-y-3">
                  {[
                    { label: 'Distk.in', href: 'https://distk.in' },
                    { label: 'YouTube', href: 'https://youtube.com/@curiouswithmayank' },
                    { label: 'Instagram', href: 'https://www.instagram.com/curiouswithmayank/' },
                    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/themayankjain/' },
                  ].map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-light text-muted transition-colors hover:text-paper"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
