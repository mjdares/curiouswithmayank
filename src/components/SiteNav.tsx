'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const links = [
  { href: '/#story', label: 'Story' },
  { href: '/training', label: 'Training' },
  { href: '/brand-kickstart', label: 'Brand Kickstart' },
  { href: '/podcast', label: 'Podcast' },
  { href: '/blog', label: 'Journal' },
];

export default function SiteNav({ active }: { active?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        /* No backdrop-filter while the menu is open: it would become the
           containing block for the fixed overlay below and collapse it. */
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          open
            ? 'border-b border-hair bg-ink'
            : scrolled
              ? 'border-b border-hair bg-ink/85 backdrop-blur-xl'
              : 'border-b border-transparent'
        }`}
      >
      <nav className="shell flex h-[4.5rem] items-center justify-between">
        <Link
          href="/"
          className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-paper"
          onClick={() => setOpen(false)}
        >
          Curious<span className="text-accent"> / </span>Mayank
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[0.8125rem] font-light tracking-wide transition-colors ${
                active === link.label
                  ? 'text-paper'
                  : 'text-muted hover:text-paper'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="btn btn-ghost px-5 py-2 text-[0.8125rem]"
          >
            Get in touch
          </Link>
        </div>

        <button
          type="button"
          className="relative z-50 -mr-2 flex h-10 w-10 items-center justify-center md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="flex w-5 flex-col gap-[5px]">
            <span
              className={`block h-px w-full bg-paper transition-transform duration-300 ${
                open ? 'translate-y-[3px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-px w-full bg-paper transition-transform duration-300 ${
                open ? '-translate-y-[3px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-ink md:hidden">
          <div className="shell flex flex-col pb-16 pt-10">
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-hair py-5 font-display text-3xl tracking-tight text-paper"
              >
                <span className="mr-4 font-mono text-[0.65rem] tracking-[0.2em] text-dim align-middle">
                  0{i + 1}
                </span>
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-solid mt-10 w-full"
            >
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
