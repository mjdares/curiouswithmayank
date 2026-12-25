import Image from 'next/image';
import Link from 'next/link';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';
import { pageMeta } from '@/content/meta';

export const metadata = pageMeta(
  '/about/',
  'About Mayank Jain, Founder of Distk.in',
  'Mayank Jain is the founder of Distk.in and host of the Curious with Mayank podcast. A computer engineer who moved into sales, he trains SME teams in India.',
  '/og-image.jpg'
);

const profiles = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mj0/' },
  { label: 'YouTube', href: 'https://youtube.com/@curiouswithmayank' },
  { label: 'Instagram', href: 'https://www.instagram.com/curiouswithmayank/' },
  { label: 'Distk.in', href: 'https://distk.in' },
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: 'https://curiouswithmayank.com/about/',
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://curiouswithmayank.com/about/#mayank',
    name: 'Mayank Jain',
    url: 'https://curiouswithmayank.com/about/',
    image: 'https://curiouswithmayank.com/mayank.jpg',
    jobTitle: 'Founder, Distk.in',
    sameAs: profiles.map((p) => p.href),
  },
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteNav active="About" />

      <main className="relative z-[2]">
        <section className="pt-[7.5rem] sm:pt-36">
          <div className="shell">
            <p className="t-eyebrow border-b border-hair pb-5">
              About <span className="text-dim">/</span> Mayank Jain
            </p>
            <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_22rem] lg:gap-20">
              <div>
                <h1 className="t-display text-paper" data-reveal>
                  Mayank Jain.
                  <span className="text-dim">
                    {' '}
                    An engineer who went and sold things.
                  </span>
                </h1>
                <p className="t-lead measure-wide mt-9">
                  I am the founder of Distk.in and the host of Curious with
                  Mayank. I work where sales, marketing and technology meet,
                  helping founders turn what they know into systems that keep
                  running after the meeting ends.
                </p>
              </div>
              <Image
                src="/mayank.jpg"
                alt="Mayank Jain, founder of Distk.in and host of Curious with Mayank"
                width={609}
                height={616}
                className="h-auto w-full max-w-[22rem] border border-hair"
                priority
              />
            </div>
          </div>
        </section>

        <section className="py-24 sm:py-28">
          <div className="shell">
            <div className="prose-article">
              <h2>What is the background?</h2>
              <p>
                I trained as a computer engineer and then moved into sales, to
                businesses and to consumers. The product categories had little
                in common. The lesson repeated anyway: the companies that grew
                could describe what they did in a sentence their customer would
                repeat to somebody else.
              </p>
              <p>
                That is why the subjects on this site sit together. Brand is
                the sentence, sales is the conversation that follows it, and
                automation is what stops the work depending on one person’s
                memory.
              </p>

              <h2>What do I do now?</h2>
              <ul>
                <li>
                  <Link href="/training">Training</Link>: six programmes for
                  founders and their teams, including{' '}
                  <Link href="/training/sales-training">sales</Link> and{' '}
                  <Link href="/training/ai-training-for-teams">AI</Link>.
                </li>
                <li>
                  <Link href="/speaking">Speaking</Link>: talks for business
                  audiences on sales, brand, automation and AI.
                </li>
                <li>
                  <Link href="/podcast">Podcast</Link>: Curious with Mayank,
                  and Machine with Mayank for the systems side.
                </li>
                <li>
                  <a href="https://distk.in" target="_blank" rel="noopener noreferrer">
                    Distk.in
                  </a>
                  : the company I founded. Agency work happens there, not here.
                </li>
              </ul>

              <h2>How is the Journal written?</h2>
              <p>
                For a founder or second-generation owner of an Indian SME, in
                plain language. Newer pieces list their sources at the end, so
                you can check them. Examples that are made up to explain an idea
                say so. Where a piece touches something I own or run, it says
                that too.
              </p>
              <p>
                If you find a mistake, write to{' '}
                <a href="mailto:connect@distk.in">connect@distk.in</a> and it
                will be corrected.
              </p>

              <h2>Where else can you find me?</h2>
              <ul>
                {profiles.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} target="_blank" rel="me noopener noreferrer">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/contact" className="btn btn-solid mt-14">
              Start a conversation
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
