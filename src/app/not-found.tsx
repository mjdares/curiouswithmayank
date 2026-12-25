import Link from 'next/link';
import type { Metadata } from 'next';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';

export const metadata: Metadata = {
  title: 'Page not found | Curious with Mayank',
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <div className="relative min-h-screen bg-ink">
      <SiteNav />
      <main className="relative z-[2] pb-28 pt-[7.5rem] sm:pt-36">
        <div className="shell">
          <p className="t-eyebrow border-b border-hair pb-5">404</p>
          <h1 className="t-display mt-16 max-w-3xl text-paper">
            This page is not here.
          </h1>
          <p className="t-lead measure-wide mt-9">
            The link may be old or mistyped. The Journal and the training pages
            are the two most likely places for what you wanted.
          </p>
          <div className="mt-11 flex flex-wrap gap-4">
            <Link href="/blog" className="btn btn-solid">
              Open the Journal
            </Link>
            <Link href="/training" className="btn btn-ghost">
              See the training
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
