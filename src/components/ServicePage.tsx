import Link from 'next/link';
import type { CSSProperties } from 'react';
import ContactForm from '@/components/ContactForm';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';

const SITE = 'https://curiouswithmayank.com';
const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

export interface Service {
  path: string;
  name: string;
  nav: string;
  crumb: { label: string; href: string };
  eyebrow: string;
  title: { before: string; dim: string };
  lead: string;
  answer: string;
  fit: string[];
  notFit: string[];
  cover: {
    heading: string;
    intro: string;
    head: string[];
    rows: string[][];
    note: string;
  };
  prepare: { heading: string; intro: string; items: string[] };
  leave: { heading: string; items: { title: string; body: string }[] };
  faqs: { q: string; a: string }[];
  reading: { label: string; href: string }[];
  /** `international` switches the form to US dollar budgets and asks for a city. */
  form: { heading: string; text: string; international?: boolean };
  /** Defaults to India. */
  areaServed?: string;
  /** Published price of one session. Adds an Offer to the structured data. */
  priceUsd?: number;
  pricing?: {
    heading: string;
    price: string;
    unit: string;
    text: string;
    items: string[];
    note: string;
  };
  hours?: {
    heading: string;
    intro: string;
    head: string[];
    rows: string[][];
    note: string;
  };
  /** schema.org serviceType */
  serviceType: string;
  description: string;
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 space-y-4">
      {items.map((item) => (
        <li key={item} className="t-body flex gap-4">
          <span className="mt-[0.8rem] h-px w-3 shrink-0 bg-hair-strong" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="-mx-6 mt-12 overflow-x-auto px-6 sm:mx-0 sm:px-0">
      <table className="article-table min-w-[36rem]">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ServicePage({ s }: { s: Service }) {
  const url = `${SITE}${s.path}`;
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.name,
      serviceType: s.serviceType,
      description: s.description,
      url,
      areaServed: s.areaServed ?? 'IN',
      ...(s.priceUsd && {
        offers: {
          '@type': 'Offer',
          url,
          price: s.priceUsd,
          priceCurrency: 'USD',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: s.priceUsd,
            priceCurrency: 'USD',
            unitText: 'session',
          },
        },
      }),
      provider: { '@id': `${SITE}/about/#mayank` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        ...(s.crumb.href === '/'
          ? []
          : [
              {
                '@type': 'ListItem',
                position: 2,
                name: s.crumb.label,
                item: `${SITE}${s.crumb.href}/`,
              },
            ]),
        {
          '@type': 'ListItem',
          position: s.crumb.href === '/' ? 2 : 3,
          name: s.name,
          item: url,
        },
      ],
    },
  ];

  return (
    <div className="relative min-h-screen bg-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteNav active={s.nav} />

      <main className="relative z-[2]">
        <section className="pt-[7.5rem] sm:pt-36">
          <div className="shell">
            <nav
              aria-label="Breadcrumb"
              className="flex items-baseline gap-3 border-b border-hair pb-5"
            >
              <Link
                href={s.crumb.href}
                className="t-eyebrow transition-colors hover:text-paper"
              >
                {s.crumb.label}
              </Link>
              <span className="t-eyebrow text-dim">/</span>
              <span className="t-eyebrow text-accent">{s.eyebrow}</span>
            </nav>

            <h1 className="t-display mt-16 max-w-4xl text-paper" data-reveal>
              {s.title.before}
              <span className="text-dim"> {s.title.dim}</span>
            </h1>
            <p className="t-lead measure-wide mt-9" data-reveal style={delay(90)}>
              {s.lead}
            </p>
            <div className="mt-11" data-reveal style={delay(150)}>
              <a href="#book" className="btn btn-solid">
                {s.form.heading}
              </a>
            </div>

            <aside className="mt-16 max-w-3xl border border-hair bg-ink-raise p-8 sm:p-10">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
                The short answer
              </p>
              <p className="mt-5 text-[1.0625rem] font-light leading-[1.75] text-paper">
                {s.answer}
              </p>
            </aside>
          </div>
        </section>

        <section className="py-24 sm:py-28">
          <div className="shell grid gap-14 md:grid-cols-2 md:gap-16">
            <div data-reveal>
              <h2 className="t-h2 text-paper">Who this is for</h2>
              <List items={s.fit} />
            </div>
            <div data-reveal style={delay(90)}>
              <h2 className="t-h2 text-paper">Who it is not for</h2>
              <List items={s.notFit} />
            </div>
          </div>
        </section>

        {s.pricing && (
          <section className="border-t border-hair py-24 sm:py-28">
            <div className="shell grid gap-14 md:grid-cols-2 md:gap-16">
              <div>
                <h2 className="t-h2 text-paper">{s.pricing.heading}</h2>
                <p className="mt-10 font-display text-[clamp(3rem,7vw,5rem)] leading-none text-paper">
                  {s.pricing.price}
                </p>
                <p className="t-eyebrow mt-4 text-accent">{s.pricing.unit}</p>
              </div>
              <div>
                <p className="t-lead">{s.pricing.text}</p>
                <h3 className="t-h3 mt-10 text-paper">What is included</h3>
                <List items={s.pricing.items} />
                <p className="t-body mt-8">{s.pricing.note}</p>
              </div>
            </div>
          </section>
        )}

        <section className="border-y border-hair bg-ink-raise py-24 sm:py-28">
          <div className="shell">
            <h2 className="t-h2 max-w-2xl text-paper">{s.cover.heading}</h2>
            <p className="t-lead measure-wide mt-6">{s.cover.intro}</p>
            <Table head={s.cover.head} rows={s.cover.rows} />
            <p className="t-body measure mt-8">{s.cover.note}</p>
          </div>
        </section>

        {s.hours && (
          <section className="border-b border-hair py-24 sm:py-28">
            <div className="shell">
              <h2 className="t-h2 max-w-2xl text-paper">{s.hours.heading}</h2>
              <p className="t-lead measure-wide mt-6">{s.hours.intro}</p>
              <Table head={s.hours.head} rows={s.hours.rows} />
              <p className="t-body measure mt-8">{s.hours.note}</p>
            </div>
          </section>
        )}

        <section className="py-24 sm:py-28">
          <div className="shell">
            <h2 className="t-h2 max-w-2xl text-paper">{s.prepare.heading}</h2>
            <p className="t-lead measure-wide mt-6">{s.prepare.intro}</p>
            <ol className="mt-10 max-w-3xl">
              {s.prepare.items.map((item, i) => (
                <li
                  key={item}
                  className="flex gap-6 border-t border-hair py-5 last:border-b"
                >
                  <span className="pt-1 font-mono text-[0.7rem] tracking-[0.2em] text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="t-body">{item}</span>
                </li>
              ))}
            </ol>

            <h2 className="t-h2 mt-24 max-w-2xl text-paper">{s.leave.heading}</h2>
            <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
              {s.leave.items.map((item) => (
                <div key={item.title}>
                  <hr className="rule" />
                  <h3 className="t-h3 mt-6 text-paper">{item.title}</h3>
                  <p className="t-body mt-4">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-hair bg-ink-raise py-24 sm:py-28">
          <div className="shell">
            <h2 className="t-h2 text-paper">Questions to settle before booking</h2>
            <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
              {s.faqs.map((faq) => (
                <div key={faq.q}>
                  <h3 className="t-h3 text-paper">{faq.q}</h3>
                  <p className="t-body mt-3">{faq.a}</p>
                </div>
              ))}
            </div>
            <div className="mt-16 border-t border-hair pt-8">
              <p className="t-eyebrow">Read first, if you like</p>
              <ul className="mt-6 space-y-4">
                {s.reading.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="link-chev inline-flex">
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="book" className="scroll-mt-24 py-24 sm:py-32">
          <div className="shell">
            <div className="mx-auto mb-16 max-w-2xl">
              <h2 className="t-h2 text-paper">{s.form.heading}</h2>
              <p className="t-lead mt-6">{s.form.text}</p>
            </div>
            <ContactForm type="training" international={s.form.international} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
