import Link from 'next/link';
import NewsletterSignup from '@/components/NewsletterSignup';

const columns = [
  {
    title: 'Work',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Training', href: '/training' },
      { label: 'International training', href: '/training/international' },
      { label: 'Speaking', href: '/speaking' },
      { label: 'Brand Kickstart', href: '/brand-kickstart' },
      { label: 'Podcast', href: '/podcast' },
      { label: 'Journal', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Elsewhere',
    links: [
      { label: 'Distk.in', href: 'https://distk.in', external: true },
      { label: 'YouTube', href: 'https://youtube.com/@curiouswithmayank', external: true },
      { label: 'Instagram', href: 'https://www.instagram.com/curiouswithmayank/', external: true },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mj0/', external: true },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-hair bg-ink">
      <div className="shell py-20">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_0.9fr]">
          <div>
            <p className="t-eyebrow">Curious with Mayank</p>
            <p className="t-h3 mt-5 max-w-md text-paper">
              If you are building something and the next step is unclear,
              write to me.
            </p>
            <a
              href="mailto:connect@distk.in"
              className="mt-6 inline-block font-display text-2xl text-accent transition-colors hover:text-accent-bright"
            >
              connect@distk.in
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="t-eyebrow">{col.title}</p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {'external' in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-light text-muted transition-colors hover:text-paper"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm font-light text-muted transition-colors hover:text-paper"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-hair pt-8">
          <NewsletterSignup variant="footer" />
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-hair pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-dim">
            &copy; 2027 Mayank Jain
          </p>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-dim">
            Built in India <span className="text-hair-strong">/</span> Powered by{' '}
            <a
              href="https://distk.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-accent"
            >
              Distk.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
