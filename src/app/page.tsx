import Link from 'next/link';
import type { CSSProperties } from 'react';
import HeroPortrait from '@/components/HeroPortrait';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

const ledger = [
  { value: '14+', label: 'Years in business' },
  { value: '15+', label: 'Teams coached' },
  { value: '₹100 Cr', label: 'Sales closed, B2B and B2C' },
];

const work = [
  {
    index: '01',
    title: 'Training',
    meta: 'Six programmes',
    href: '/training',
    description:
      'Sessions for founders and their teams on automation, AI, brand and sales. Built out of what actually worked in the field, not out of a template.',
  },
  {
    index: '02',
    title: 'Brand Kickstart',
    meta: 'In seven days',
    href: '/brand-kickstart',
    description:
      'A complete launch, delivered by Distk. Landing page, brand identity, social content, ad account setup and 100 SEO optimised blogs.',
  },
  {
    index: '03',
    title: 'The Podcast',
    meta: 'Two shows',
    href: '/podcast',
    description:
      'Curious with Mayank for the stories behind Indian SMEs and manufacturers. Machine with Mayank for the systems underneath them.',
  },
  {
    index: '04',
    title: 'Advisory',
    meta: 'By conversation',
    href: '/contact',
    description:
      'Longer engagements on brand, automation and growth for SMEs who want a second opinion that sticks around after the meeting ends.',
  },
];

const method = [
  {
    index: 'I',
    title: 'I listen first',
    body: 'Before anything else I want your context. The customers, the constraints, and the thing you would not put in a pitch deck.',
  },
  {
    index: 'II',
    title: 'We build it small',
    body: 'One workflow, one page, one script. Something real you can use inside a week, rather than a strategy document you file away.',
  },
  {
    index: 'III',
    title: 'You keep it',
    body: 'Everything I build is meant to run without me. You get the access, the documentation and the reasoning behind each decision.',
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-ink">
      <SiteNav />

      <main className="relative z-[2]">
        {/* ============================== HERO ============================== */}
        <section className="pt-[7.5rem] sm:pt-36">
          <div className="shell">
            <div className="flex items-baseline justify-between gap-6 border-b border-hair pb-5">
              <p className="t-eyebrow">
                Brand, sales &amp; automation <span className="text-dim">/</span>{' '}
                India
              </p>
              <p className="t-eyebrow hidden sm:block">
                Speaker <span className="text-dim">/</span> Podcaster{' '}
                <span className="text-dim">/</span> Founder
              </p>
            </div>

            {/* Title card: the word, then the name under it like a book jacket. */}
            <div className="mt-12 grid items-end gap-8 xl:grid-cols-[auto_1fr] xl:gap-16">
              <h1 data-reveal>
                <span className="t-hero block text-paper">
                  Curious<span className="text-accent">.</span>
                </span>
                <span className="t-byline mt-7 block border-t border-hair pt-6 text-paper">
                  Mayank Jain
                </span>
              </h1>
              <p
                className="max-w-xs pb-2 text-sm font-light leading-relaxed text-muted xl:justify-self-end xl:text-right"
                data-reveal
                style={delay(120)}
              >
                The company, the training and the podcast all started as the same
                question, asked once too often to ignore.
              </p>
            </div>

            <div className="mt-14 grid items-end gap-14 border-t border-hair pt-14 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="t-display text-paper" data-reveal>
                  Fourteen years in the room where things get sold.
                  <span className="text-dim"> Still asking why they sell.</span>
                </p>

                <p
                  className="t-lead measure mt-9"
                  data-reveal
                  style={delay(100)}
                >
                  I am Mayank Jain. A computer engineer by training and self
                  taught in everything since. I work where sales, marketing and
                  technology meet, helping founders turn what they know into
                  systems that keep running after the meeting ends.
                </p>

                <div
                  className="mt-11 flex flex-wrap items-center gap-4"
                  data-reveal
                  style={delay(180)}
                >
                  <Link href="/contact" className="btn btn-solid">
                    Start a conversation
                  </Link>
                  <Link href="/podcast" className="btn btn-ghost">
                    Listen to the podcast
                  </Link>
                </div>
              </div>

              <div
                className="lg:col-span-5 lg:border-l lg:border-hair lg:pl-12"
                data-reveal
                style={delay(140)}
              >
                <HeroPortrait />
              </div>
            </div>
          </div>
        </section>

        {/* ============================= LEDGER ============================= */}
        <section className="mt-24 sm:mt-32">
          <div className="shell">
            <div className="grid sm:grid-cols-3">
              {ledger.map((item, i) => (
                <div
                  key={item.label}
                  className="border-t border-hair py-9 pr-6"
                  data-reveal
                  style={delay(i * 70)}
                >
                  <p className="t-numeral text-paper">{item.value}</p>
                  <p className="mt-3 max-w-[12rem] text-[0.8125rem] font-light leading-snug text-muted">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== STORY ============================= */}
        <section id="story" className="scroll-mt-24 py-24 sm:py-36">
          <div className="shell">
            <div className="flex items-baseline gap-6">
              <p className="t-eyebrow shrink-0">Chapter One</p>
              <hr className="rule w-full" />
            </div>

            <div className="mt-14 grid gap-12 lg:grid-cols-[18rem_1fr] lg:gap-20">
              <div>
                <h2 className="t-h2 text-paper lg:sticky lg:top-32" data-reveal>
                  The story
                  <br />
                  so far
                </h2>
              </div>

              <div className="prose-bio measure" data-reveal style={delay(90)}>
                <p>
                  I did not start with a plan. I started with a question, and for
                  the first few years it was usually the wrong one.
                </p>
                <p>
                  I trained as a computer engineer and then went and sold things.
                  To businesses, to consumers, to people who had already said no
                  twice. Around a hundred crore worth, across categories that had
                  nothing in common except that somebody had to explain them well.
                </p>
                <p>
                  That is where the pattern showed up. The companies that grew
                  were rarely the ones with the best product. They were the ones
                  that could describe the product in a sentence their customer
                  would repeat to somebody else.
                </p>
                <p>
                  So I built{' '}
                  <a href="https://distk.in" target="_blank" rel="noopener noreferrer">
                    Distk
                  </a>
                  , and these days I do three
                  things. I teach teams what took me years to work out. I build
                  the automation that keeps good work from depending on one person
                  remembering to do it. And I record conversations with founders
                  who are further along than they think they are.
                </p>
                <p>
                  The podcast is called <em>Curious with Mayank</em> because the
                  curiosity came first, and everything else followed it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =============================== WORK ============================= */}
        <section className="py-24 sm:py-32">
          <div className="shell">
            <div className="flex items-baseline gap-6">
              <p className="t-eyebrow shrink-0">Chapter Two</p>
              <hr className="rule w-full" />
            </div>

            <h2 className="t-h2 mt-14 max-w-2xl text-paper" data-reveal>
              Four ways we might work together
            </h2>

            <div className="mt-14">
              {work.map((item, i) => (
                <Link
                  key={item.index}
                  href={item.href}
                  className="row group grid gap-5 sm:grid-cols-[3.5rem_1fr_auto] sm:gap-8"
                  data-reveal
                  style={delay(i * 60)}
                >
                  <span className="font-mono text-[0.7rem] tracking-[0.2em] text-dim sm:pt-2">
                    {item.index}
                  </span>

                  <div>
                    <h3 className="row-title t-h3 text-paper">{item.title}</h3>
                    <p className="t-body measure mt-3">{item.description}</p>
                  </div>

                  <div className="flex items-center gap-4 sm:items-start sm:pt-2">
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
                      {item.meta}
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

        {/* ============================= PODCAST ============================ */}
        <section className="border-y border-hair bg-ink-raise py-24 sm:py-32">
          <div className="shell">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="t-eyebrow">Chapter Three</p>
                <h2 className="t-h2 mt-7 text-paper" data-reveal>
                  Two microphones,
                  <br />
                  one habit
                </h2>
                <p className="t-lead measure mt-7" data-reveal style={delay(80)}>
                  Most business advice online is written by people who have never
                  had to collect a payment. So I go and ask the people who have.
                </p>
                <div className="mt-9 flex flex-wrap gap-4" data-reveal style={delay(140)}>
                  <Link href="/podcast" className="btn btn-solid">
                    Both shows
                  </Link>
                  <a
                    href="https://youtube.com/@curiouswithmayank"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </div>

              <div className="grid lg:col-span-7 sm:grid-cols-2">
                {[
                  {
                    name: 'Curious with Mayank',
                    body: 'Untold stories from Indian SMEs, startups and core manufacturing. What they actually solve, what it actually costs.',
                    tags: ['Founders', 'Brand', 'Consumer psychology'],
                  },
                  {
                    name: 'Machine with Mayank',
                    body: 'The systems side. Automation, AI integration and the digital transformation work that rarely makes it into a keynote.',
                    tags: ['Automation', 'AI', 'Operations'],
                  },
                ].map((show, i) => (
                  <div
                    key={show.name}
                    className={`border-t border-hair py-9 sm:border-t-0 sm:py-0 ${
                      i > 0 ? 'sm:border-l sm:border-hair sm:pl-10' : 'sm:pr-10'
                    }`}
                    data-reveal
                    style={delay(i * 100)}
                  >
                    <h3 className="t-h3 text-paper">{show.name}</h3>
                    <p className="t-body mt-4">{show.body}</p>
                    <ul className="mt-7 flex flex-wrap gap-y-2">
                      {show.tags.map((tag, t) => (
                        <li
                          key={tag}
                          className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-dim"
                        >
                          {t > 0 && <span className="mx-3 opacity-50">/</span>}
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================== METHOD =========================== */}
        <section className="py-24 sm:py-32">
          <div className="shell">
            <div className="flex items-baseline gap-6">
              <p className="t-eyebrow shrink-0">Chapter Four</p>
              <hr className="rule w-full" />
            </div>

            <h2 className="t-h2 mt-14 max-w-2xl text-paper" data-reveal>
              How the work actually goes
            </h2>

            <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
              {method.map((step, i) => (
                <div key={step.index} data-reveal style={delay(i * 90)}>
                  <p className="font-display text-3xl text-accent">{step.index}</p>
                  <hr className="rule mt-6" />
                  <h3 className="t-h3 mt-6 text-paper">{step.title}</h3>
                  <p className="t-body mt-4">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =============================== QUOTE =========================== */}
        <section className="border-t border-hair py-24 sm:py-32">
          <div className="shell">
            <figure className="mx-auto max-w-3xl text-center" data-reveal>
              <blockquote className="font-display text-[clamp(1.6rem,3.6vw,2.75rem)] italic leading-[1.28] tracking-tight text-paper">
                &ldquo;Curiosity is not a personality trait. It is a discipline.
                You practise it by asking one more question after the answer
                already sounds good enough.&rdquo;
              </blockquote>
              <figcaption className="t-eyebrow mt-10">Mayank Jain</figcaption>
            </figure>
          </div>
        </section>

        {/* =============================== CTA =============================
            The newsletter lives in the footer, on every page. Repeating it here
            would put two email asks on one screen. */}
        <section className="border-t border-hair py-24 sm:py-36">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="t-display text-paper" data-reveal>
                  Tell me what you are
                  <br className="hidden sm:block" /> working on.
                </h2>
                <p className="t-lead measure mt-8" data-reveal style={delay(80)}>
                  A training session for your team, a launch that needs a proper
                  front door, or a conversation for the podcast. Whichever it is,
                  the fastest way to start is to write to me directly.
                </p>
              </div>

              <div
                className="flex flex-col justify-end gap-6 lg:col-span-5 lg:items-end"
                data-reveal
                style={delay(140)}
              >
                <a
                  href="mailto:connect@distk.in"
                  className="font-display text-[clamp(1.5rem,3vw,2.25rem)] text-paper transition-colors hover:text-accent"
                >
                  connect@distk.in
                </a>
                <Link href="/contact" className="btn btn-ghost self-start lg:self-end">
                  Use the form instead
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
