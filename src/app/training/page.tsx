import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';
import SocialFollow from '@/components/SocialFollow';

export const metadata: Metadata = {
  title: 'Training Programs for Entrepreneurs - Brand Strategy & Business Automation | Curious with Mayank',
  description: 'Professional training sessions on brand strategy, business automation, and growth strategies for entrepreneurs and their teams. Book your customized training program today.',
  keywords: 'business training, entrepreneur training, brand strategy training, automation training, SME growth, startup training, business development, Mayank Jain trainer',
  openGraph: {
    title: 'Training Programs for Entrepreneurs - Brand Strategy & Business Automation',
    description: 'Professional training sessions on brand strategy, business automation, and growth strategies for entrepreneurs and their teams.',
    url: 'https://curiouswithmayank.com/training/',
    siteName: 'Curious with Mayank',
    type: 'website',
    images: [
      {
        url: 'https://curiouswithmayank.com/og-training.jpg',
        width: 1200,
        height: 630,
        alt: 'Training programmes on automation, AI, brand and sales',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Training Programs for Entrepreneurs',
    description: 'Professional training sessions on brand strategy, business automation, and growth strategies for entrepreneurs.',
    images: ['https://curiouswithmayank.com/og-training.jpg'],
  },
  alternates: {
    canonical: 'https://curiouswithmayank.com/training/',
  },
};

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

const topics = [
  {
    index: '01',
    title: 'Business Process Automation',
    description:
      'How to find the work that should not be done by a person, and replace it without breaking what already works.',
    items: ['Automation strategy framework', 'ROI measurement and success metrics', 'Change management for automation'],
  },
  {
    index: '02',
    title: 'AI Integration in Business',
    description:
      'Where AI genuinely earns its place in a business, and where it is an expensive way to do something simple.',
    href: '/training/ai-training-for-teams',
    items: ['AI readiness assessment', 'Implementation roadmaps', 'Ethical AI considerations'],
  },
  {
    index: '03',
    title: 'Digital Transformation',
    description:
      'Leading a change in how a company works when half the team did not ask for it.',
    items: ['Digital strategy development', 'Technology adoption frameworks', 'Cultural transformation'],
  },
  {
    index: '04',
    title: 'Brand Building & Strategy',
    description:
      'Why customers choose one option over an identical one, and how to be the option they choose.',
    items: ['Brand psychology and positioning', 'Marketing strategy for startups', 'Customer psychology and behaviour'],
  },
  {
    index: '05',
    title: 'Sales & Marketing',
    description:
      'The unglamorous mechanics of moving someone from interested to paid, taught from having done it.',
    href: '/training/sales-training',
    items: ['Sales process optimisation', 'Marketing strategy for SMEs', 'Customer psychology training', 'Growth focused methodologies'],
  },
  {
    index: '06',
    title: 'Startup Growth Strategies',
    description:
      'What changes when the thing works and you have to do it ten times bigger without it falling apart.',
    items: ['Product market fit strategies', 'Scaling operations', 'Customer acquisition', 'Revenue optimisation'],
  },
];

const format = [
  {
    title: 'In the room or remote',
    body: 'Teams of five upward, and rooms of a thousand. The material changes shape with the size, the substance does not.',
  },
  {
    title: 'Your business, not a case study',
    body: 'I ask for your context beforehand and rebuild the examples around it. Generic slides teach generic lessons.',
  },
  {
    title: 'Something usable on Monday',
    body: 'Every session ends with a framework, a checklist or a workflow your team can apply the next working day.',
  },
];

export default function TrainingPage() {
  return (
    <div className="relative min-h-screen bg-ink">
      <SiteNav active="Training" />

      <main className="relative z-[2]">
        {/* HERO */}
        <section className="pt-[7.5rem] sm:pt-36">
          <div className="shell">
            <div className="flex items-baseline justify-between gap-6 border-b border-hair pb-5">
              <p className="t-eyebrow">
                Training <span className="text-dim">/</span> For founders and
                their teams
              </p>
              <p className="t-eyebrow hidden sm:block">Six programmes</p>
            </div>

            <h1 className="t-display mt-16 max-w-4xl text-paper" data-reveal>
              I teach the parts
              <span className="text-dim"> nobody wrote down.</span>
            </h1>

            <p className="t-lead measure-wide mt-9" data-reveal style={delay(90)}>
              Fourteen years of selling, marketing and automating, compressed
              into sessions your team can actually use. No borrowed frameworks,
              no case studies from companies nothing like yours.
            </p>

            <div className="mt-11" data-reveal style={delay(150)}>
              <a href="#book" className="btn btn-solid">
                Discuss a session
              </a>
            </div>
          </div>
        </section>

        {/* TOPICS */}
        <section className="py-24 sm:py-32">
          <div className="shell">
            <div className="flex items-baseline gap-6">
              <p className="t-eyebrow shrink-0">What I teach</p>
              <hr className="rule w-full" />
            </div>

            <div className="mt-4 grid md:grid-cols-2 md:gap-x-16">
              {topics.map((topic, i) => (
                <article
                  key={topic.title}
                  className="border-b border-hair py-10"
                  data-reveal
                  style={delay((i % 2) * 80)}
                >
                  <p className="font-mono text-[0.7rem] tracking-[0.2em] text-dim">
                    {topic.index}
                  </p>
                  <h2 className="t-h3 mt-5 text-paper">{topic.title}</h2>
                  <p className="t-body mt-4">{topic.description}</p>
                  <ul className="mt-6 space-y-2">
                    {topic.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[0.8125rem] font-light text-muted"
                      >
                        <span className="mt-[0.55rem] h-px w-3 shrink-0 bg-hair-strong" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {'href' in topic && topic.href && (
                    <Link href={topic.href} className="link-chev mt-7 inline-flex">
                      See this programme
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FORMAT */}
        <section className="border-y border-hair bg-ink-raise py-24 sm:py-28">
          <div className="shell">
            <h2 className="t-h2 max-w-2xl text-paper" data-reveal>
              How a session runs
            </h2>
            <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
              {format.map((item, i) => (
                <div key={item.title} data-reveal style={delay(i * 90)}>
                  <hr className="rule" />
                  <h3 className="t-h3 mt-6 text-paper">{item.title}</h3>
                  <p className="t-body mt-4">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-14 border-t border-hair pt-8">
              <p className="t-body measure">
                Is your team outside India? Remote sessions are US$500 each, at
                an hour that suits your time zone.
              </p>
              <Link href="/training/international" className="link-chev mt-5 inline-flex">
                Training for international teams
              </Link>
            </div>
          </div>
        </section>

        <SocialFollow variant="compact" />

        {/* BOOKING */}
        <section id="book" className="scroll-mt-24 border-t border-hair py-24 sm:py-32">
          <div className="shell">
            <div className="mx-auto mb-16 max-w-2xl">
              <h2 className="t-h2 text-paper" data-reveal>
                Tell me about the room
              </h2>
              <p className="t-lead mt-6" data-reveal style={delay(80)}>
                Who is in it, what they already know, and what you want them
                doing differently afterwards. That is enough for me to propose
                something specific.
              </p>
            </div>
            <ContactForm type="training" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
