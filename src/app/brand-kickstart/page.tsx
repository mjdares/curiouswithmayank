import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';

export const metadata: Metadata = {
  title: 'Brand Kickstart - Professional Online Presence for ₹50,000 | Curious with Mayank',
  description: 'A professional landing page, social media integration, and complete online presence in about a week for ₹50,000. Built for businesses taking their first serious step online.',
  keywords: 'brand kickstart, website design, landing page, small business website, startup online presence, professional website, social media integration, business launch, entrepreneur website, Mayank Jain',
  openGraph: {
    title: 'Brand Kickstart - Professional Online Presence for ₹50,000',
    description: 'A professional landing page, social media integration, and complete online presence in about a week.',
    url: 'https://curiouswithmayank.com/brand-kickstart',
    siteName: 'Curious with Mayank',
    type: 'website',
    images: [
      {
        url: 'https://curiouswithmayank.com/og-brandkickstart.jpg',
        width: 1200,
        height: 630,
        alt: 'Brand Kickstart, a professional online presence in about a week',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brand Kickstart - Professional Online Presence for ₹50,000',
    description: 'A professional landing page and complete online presence in about a week.',
    images: ['https://curiouswithmayank.com/og-brandkickstart.jpg'],
  },
  alternates: {
    canonical: 'https://curiouswithmayank.com/brand-kickstart',
  },
};

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

const includes = [
  'Professional landing page',
  'Mobile responsive design',
  'Social media integration',
  'Contact forms and calls to action',
  'SEO groundwork',
  'Google Analytics setup',
  'Two rounds of revisions',
];

const customIncludes = [
  'Multi page websites',
  'E-commerce functionality',
  'Custom integrations',
  'Business automation',
  'CRM and ERP solutions',
  'Third party API integrations',
  'Ongoing support and maintenance',
];

const steps = [
  {
    index: 'I',
    title: 'Form and strategy call',
    body: 'You fill in the form below. We then spend thirty minutes on what your business does, who buys from it, and what the page has to achieve.',
  },
  {
    index: 'II',
    title: 'Proposal and advance',
    body: 'You get a written scope and quote. For Brand Kickstart the advance is ₹30,000. For custom work, terms follow the scope.',
  },
  {
    index: 'III',
    title: 'Design and build',
    body: 'Five to seven working days for Brand Kickstart, with updates as it goes. Custom projects run to the agreed timeline.',
  },
  {
    index: 'IV',
    title: 'Launch and handover',
    body: 'Final review, revisions, launch. You receive every access detail and the documentation. Nothing stays locked to us.',
  },
];

const industries = [
  ['technology', 'Technology / Software'],
  ['ecommerce', 'E-commerce / Retail'],
  ['healthcare', 'Healthcare'],
  ['education', 'Education / Training'],
  ['finance', 'Finance / Consulting'],
  ['food', 'Food & Beverage'],
  ['beauty', 'Beauty / Wellness'],
  ['real-estate', 'Real Estate'],
  ['manufacturing', 'Manufacturing'],
  ['services', 'Professional Services'],
  ['other', 'Other'],
];

const socials = [
  ['linkedin', 'LinkedIn'],
  ['facebook', 'Facebook'],
  ['instagram', 'Instagram'],
  ['whatsapp', 'WhatsApp'],
  ['twitter', 'Twitter'],
  ['youtube', 'YouTube'],
  ['google-my-business', 'Google My Business'],
  ['other', 'Other'],
];

export default function BrandKickstart() {
  return (
    <div className="relative min-h-screen bg-ink">
      <SiteNav active="Brand Kickstart" />

      <main className="relative z-[2]">
        {/* HERO */}
        <section className="pt-[7.5rem] sm:pt-36">
          <div className="shell">
            <div className="flex items-baseline justify-between gap-6 border-b border-hair pb-5">
              <p className="t-eyebrow">
                Brand Kickstart <span className="text-dim">/</span> First step
                online
              </p>
              <p className="t-eyebrow hidden sm:block">₹50,000</p>
            </div>

            <h1 className="t-display mt-16 max-w-4xl text-paper" data-reveal>
              A front door your business
              <span className="text-dim"> is not embarrassed to send people to.</span>
            </h1>

            <p className="t-lead measure-wide mt-9" data-reveal style={delay(90)}>
              One landing page, built properly, live in about a week. Enough to
              approach a customer with confidence, and structured so it can grow
              into something larger when you are ready for that.
            </p>

            <div className="mt-11 flex flex-wrap items-center gap-4" data-reveal style={delay(150)}>
              <a href="#start" className="btn btn-solid">
                Start the brief
              </a>
              <a href="#packages" className="btn btn-ghost">
                See what is included
              </a>
            </div>

            <p className="t-eyebrow mt-8" data-reveal style={delay(200)}>
              ₹30,000 advance <span className="text-dim">/</span> 5 to 7 working
              days <span className="text-dim">/</span> 2 revisions included
            </p>
          </div>
        </section>

        {/* POSITION */}
        <section className="py-24 sm:py-32">
          <div className="shell">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
              <div data-reveal>
                <p className="t-eyebrow">The honest version</p>
                <h2 className="t-h2 mt-6 text-paper">
                  A first page is not a brand. It is a beginning.
                </h2>
                <p className="t-body measure mt-6">
                  Most businesses do not need a fifteen page website on day one.
                  They need one page that explains the offer clearly, works on a
                  phone, and gives a stranger a reason to reply. That is what
                  this is, and I would rather say so plainly than dress it up.
                </p>
              </div>

              <div data-reveal style={delay(90)}>
                <p className="t-eyebrow">What it changes</p>
                <ul className="mt-6">
                  {[
                    'You can send a link instead of explaining yourself twice',
                    'Your business stops looking provisional to people who have not met you',
                    'You have somewhere to point every ad, post and introduction',
                    'You have a foundation to build automation and integrations onto later',
                  ].map((item) => (
                    <li
                      key={item}
                      className="border-t border-hair py-5 text-[0.9375rem] font-light leading-relaxed text-muted last:border-b"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PACKAGES */}
        <section id="packages" className="scroll-mt-24 border-y border-hair bg-ink-raise py-24 sm:py-32">
          <div className="shell">
            <div className="flex items-baseline gap-6">
              <p className="t-eyebrow shrink-0">Two ways in</p>
              <hr className="rule w-full" />
            </div>

            <div className="mt-14 grid md:grid-cols-2">
              <div className="border-t border-hair py-10 md:border-t-0 md:py-0 md:pr-12" data-reveal>
                <p className="t-eyebrow">Brand Kickstart</p>
                <p className="t-numeral mt-5 text-paper">₹50,000</p>
                <p className="t-body mt-4">
                  Everything needed to launch a credible online presence, done in
                  one pass.
                </p>
                <ul className="mt-8">
                  {includes.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-t border-hair py-3.5 text-[0.8125rem] font-light text-muted"
                    >
                      <span className="mt-[0.55rem] h-px w-3 shrink-0 bg-hair-strong" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 font-mono text-[0.65rem] uppercase leading-relaxed tracking-[0.16em] text-dim">
                  Delivery 5 to 7 working days
                  <br />
                  Advance ₹30,000
                </p>
                <a href="#start" className="btn btn-solid mt-8 w-full">
                  Start the brief
                </a>
              </div>

              <div
                className="border-t border-hair py-10 md:border-l md:border-t-0 md:py-0 md:pl-12"
                data-reveal
                style={delay(90)}
              >
                <p className="t-eyebrow">Custom development</p>
                <p className="t-numeral mt-5 text-paper">By scope</p>
                <p className="t-body mt-4">
                  For anything with more moving parts than a single page can
                  hold.
                </p>
                <ul className="mt-8">
                  {customIncludes.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-t border-hair py-3.5 text-[0.8125rem] font-light text-muted"
                    >
                      <span className="mt-[0.55rem] h-px w-3 shrink-0 bg-hair-strong" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 font-mono text-[0.65rem] uppercase leading-relaxed tracking-[0.16em] text-dim">
                  Timeline follows the scope
                  <br />
                  Written proposal after the call
                </p>
                <a href="#start" className="btn btn-ghost mt-8 w-full">
                  Discuss the project
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-24 sm:py-32">
          <div className="shell">
            <div className="flex items-baseline gap-6">
              <p className="t-eyebrow shrink-0">The process</p>
              <hr className="rule w-full" />
            </div>

            <div className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {steps.map((step, i) => (
                <div key={step.index} data-reveal style={delay(i * 80)}>
                  <p className="font-display text-3xl text-accent">{step.index}</p>
                  <hr className="rule mt-6" />
                  <h3 className="t-h3 mt-6 text-paper">{step.title}</h3>
                  <p className="t-body mt-4">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BRIEF FORM */}
        <section id="start" className="scroll-mt-24 border-t border-hair py-24 sm:py-32">
          <div className="shell">
            <div className="mx-auto max-w-3xl">
              <div className="mb-14">
                <p className="t-eyebrow">The brief</p>
                <h2 className="t-h2 mt-5 text-paper" data-reveal>
                  Fifteen questions, one strategy call
                </h2>
                <p className="t-lead mt-6" data-reveal style={delay(80)}>
                  The more you put in here, the less time the call spends on
                  basics. Everything you send stays between us.
                </p>
              </div>

              <form
                name="brand-kickstart-inquiry"
                method="POST"
                action="/thank-you"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                className="space-y-16"
              >
                {/* Hidden fields for Netlify */}
                <input type="hidden" name="form-name" value="brand-kickstart-inquiry" />
                <p className="hidden">
                  <label>
                    Don&apos;t fill this out if you&apos;re human:{' '}
                    <input name="bot-field" />
                  </label>
                </p>

                {/* 1. Package */}
                <fieldset>
                  <legend className="t-eyebrow border-b border-hair pb-4 w-full">
                    01 &mdash; Select package
                  </legend>
                  <div className="mt-7 space-y-4">
                    <label className="flex cursor-pointer items-start gap-4 border border-hair p-5 transition-colors hover:border-hair-strong">
                      <input
                        type="radio"
                        name="package"
                        value="brand-kickstart"
                        className="check mt-1"
                      />
                      <span>
                        <span className="block text-[0.9375rem] text-paper">
                          Brand Kickstart, ₹50,000
                        </span>
                        <span className="mt-1 block text-[0.8125rem] font-light text-muted">
                          Professional landing page with social integration
                        </span>
                      </span>
                    </label>
                    <label className="flex cursor-pointer items-start gap-4 border border-hair p-5 transition-colors hover:border-hair-strong">
                      <input
                        type="radio"
                        name="package"
                        value="custom-development"
                        className="check mt-1"
                      />
                      <span>
                        <span className="block text-[0.9375rem] text-paper">
                          Custom development, quote based
                        </span>
                        <span className="mt-1 block text-[0.8125rem] font-light text-muted">
                          Tailored to your specific requirements
                        </span>
                      </span>
                    </label>
                  </div>
                </fieldset>

                {/* 2. Personal */}
                <fieldset>
                  <legend className="t-eyebrow border-b border-hair pb-4 w-full">
                    02 &mdash; Who you are
                  </legend>
                  <div className="mt-9 grid gap-9 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="field-label">
                        Full name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        className="field"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="mobile" className="field-label">
                        Mobile number *
                      </label>
                      <input
                        type="tel"
                        id="mobile"
                        name="mobile"
                        required
                        className="field"
                        placeholder="+91"
                      />
                    </div>
                  </div>
                  <div className="mt-9">
                    <label htmlFor="bk-email" className="field-label">
                      Email address *
                    </label>
                    <input
                      type="email"
                      id="bk-email"
                      name="email"
                      required
                      className="field"
                      placeholder="you@company.com"
                    />
                  </div>
                </fieldset>

                {/* 3. Business */}
                <fieldset>
                  <legend className="t-eyebrow border-b border-hair pb-4 w-full">
                    03 &mdash; About your business
                  </legend>
                  <div className="mt-9 space-y-9">
                    <div>
                      <label htmlFor="businessName" className="field-label">
                        Business name *
                      </label>
                      <input
                        type="text"
                        id="businessName"
                        name="businessName"
                        required
                        className="field"
                      />
                    </div>
                    <div className="grid gap-9 sm:grid-cols-2">
                      <div>
                        <label htmlFor="industry" className="field-label">
                          Industry *
                        </label>
                        <select id="industry" name="industry" required className="field">
                          <option value="">Select your industry</option>
                          {industries.map(([value, label]) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="businessStage" className="field-label">
                          Business stage *
                        </label>
                        <select
                          id="businessStage"
                          name="businessStage"
                          required
                          className="field"
                        >
                          <option value="">Select stage</option>
                          <option value="idea">Idea stage</option>
                          <option value="startup">Just started, 0 to 6 months</option>
                          <option value="early">Early stage, 6 months to 2 years</option>
                          <option value="growth">Growth stage, 2 years plus</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="businessDescription" className="field-label">
                        What does your business do? *
                      </label>
                      <textarea
                        id="businessDescription"
                        name="businessDescription"
                        required
                        rows={4}
                        className="field"
                        placeholder="What you sell, the problem it solves, and why someone picks you over the alternative."
                      />
                    </div>
                  </div>
                </fieldset>

                {/* 4. Customers */}
                <fieldset>
                  <legend className="t-eyebrow border-b border-hair pb-4 w-full">
                    04 &mdash; Your customers
                  </legend>
                  <div className="mt-9 space-y-9">
                    <div>
                      <label htmlFor="targetCustomers" className="field-label">
                        Who are your ideal customers? *
                      </label>
                      <textarea
                        id="targetCustomers"
                        name="targetCustomers"
                        required
                        rows={3}
                        className="field"
                        placeholder="Age, role, what they are trying to do, and what usually stops them."
                      />
                    </div>
                    <div className="grid gap-9 sm:grid-cols-2">
                      <div>
                        <label htmlFor="customerType" className="field-label">
                          Customer type *
                        </label>
                        <select
                          id="customerType"
                          name="customerType"
                          required
                          className="field"
                        >
                          <option value="">Select customer type</option>
                          <option value="b2b">B2B, businesses</option>
                          <option value="b2c">B2C, individual consumers</option>
                          <option value="both">Both B2B and B2C</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="geographicFocus" className="field-label">
                          Geographic focus *
                        </label>
                        <select
                          id="geographicFocus"
                          name="geographicFocus"
                          required
                          className="field"
                        >
                          <option value="">Select area</option>
                          <option value="local">Local or city</option>
                          <option value="state">State or regional</option>
                          <option value="national">All India</option>
                          <option value="global">International</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </fieldset>

                {/* 5. Requirements */}
                <fieldset>
                  <legend className="t-eyebrow border-b border-hair pb-4 w-full">
                    05 &mdash; Project requirements
                  </legend>
                  <div className="mt-9 space-y-9">
                    <div>
                      <label htmlFor="domainName" className="field-label">
                        Domain name ideas
                      </label>
                      <input
                        type="text"
                        id="domainName"
                        name="domainName"
                        className="field"
                        placeholder="yourcompany.com, yourbrand.in"
                      />
                    </div>
                    <div className="grid gap-9 sm:grid-cols-2">
                      <div>
                        <label htmlFor="brandColors" className="field-label">
                          Brand colours, if any
                        </label>
                        <input
                          type="text"
                          id="brandColors"
                          name="brandColors"
                          className="field"
                          placeholder="Blue, #FF5733, or need help choosing"
                        />
                      </div>
                      <div>
                        <label htmlFor="timeline" className="field-label">
                          Preferred timeline *
                        </label>
                        <select id="timeline" name="timeline" required className="field">
                          <option value="">Select timeline</option>
                          <option value="urgent">Quick, 3 to 5 days</option>
                          <option value="standard">Standard, 5 to 7 days</option>
                          <option value="flexible">Flexible, 1 to 2 weeks</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <p className="field-label">Social accounts to connect</p>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                        {socials.map(([value, label]) => (
                          <label
                            key={value}
                            className="flex cursor-pointer items-center gap-3 text-[0.8125rem] font-light text-muted"
                          >
                            <input
                              type="checkbox"
                              name="socialMedia[]"
                              value={value}
                              className="check"
                            />
                            {label}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="additionalRequirements" className="field-label">
                        Anything else
                      </label>
                      <textarea
                        id="additionalRequirements"
                        name="additionalRequirements"
                        rows={3}
                        className="field"
                        placeholder="Specific features, design preferences, or questions."
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Terms */}
                <fieldset>
                  <legend className="t-eyebrow border-b border-hair pb-4 w-full">
                    06 &mdash; Terms
                  </legend>

                  <div className="mt-9 space-y-8 text-[0.8125rem] font-light leading-relaxed text-muted">
                    <div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-paper">
                        Brand Kickstart, ₹50,000
                      </p>
                      <ul className="mt-4 space-y-2">
                        <li>
                          Payment: ₹30,000 advance to start, balance of ₹20,000
                          on completion.
                        </li>
                        <li>
                          Delivery: 5 to 7 working days from advance payment and
                          confirmed requirements.
                        </li>
                        <li>
                          Included: single landing page, social media
                          integration, mobile responsive design, basic SEO setup.
                        </li>
                        <li>
                          Not included: domain registration (₹500 to ₹2,000 a
                          year), hosting (₹3,000 to ₹5,000 a year), content
                          writing beyond 5 sections, e-commerce features, complex
                          integrations.
                        </li>
                        <li>
                          Revisions: 2 rounds included. Further rounds are ₹2,000
                          each.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-paper">
                        Custom development
                      </p>
                      <ul className="mt-4 space-y-2">
                        <li>Priced against a detailed scope of work.</li>
                        <li>Written proposal follows the consultation call.</li>
                        <li>Payment terms agreed with the scope.</li>
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-paper">
                        General
                      </p>
                      <ul className="mt-4 space-y-2">
                        <li>
                          Refunds: 50% refund if cancelled within 24 hours of the
                          advance payment. No refund once work has begun.
                        </li>
                        <li>
                          Ownership: you own all content and design. Source code
                          transfers on full payment.
                        </li>
                        <li>
                          Afterwards: ongoing development, automation and process
                          work are available as separate engagements.
                        </li>
                      </ul>
                    </div>
                  </div>

                  <label className="mt-9 flex cursor-pointer items-start gap-4 border border-hair p-5">
                    <input
                      type="checkbox"
                      name="acceptTerms"
                      required
                      className="check mt-0.5"
                    />
                    <span className="text-[0.8125rem] font-light leading-relaxed text-muted">
                      I have read and agree to the terms above. I understand the
                      scope of work, the payment terms and the delivery
                      timeline. *
                    </span>
                  </label>
                </fieldset>

                <div className="flex flex-wrap items-center gap-6 border-t border-hair pt-10">
                  <button type="submit" className="btn btn-accent">
                    Send the brief
                  </button>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-dim">
                    I reply to schedule the strategy call
                  </p>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* CLOSE */}
        <section className="border-t border-hair py-20">
          <div className="shell">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <p className="t-h3 max-w-lg text-paper">
                Not sure this is the right size for you?
              </p>
              <Link href="/contact" className="link-chev">
                Write to me instead
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
