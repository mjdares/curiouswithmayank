interface SocialFollowProps {
  variant?: 'default' | 'compact';
  className?: string;
}

const channels = [
  {
    name: 'Instagram',
    handle: '@curiouswithmayank',
    href: 'https://www.instagram.com/curiouswithmayank/',
    note: 'Clips, notes and the occasional half formed idea',
  },
  {
    name: 'YouTube',
    handle: '@curiouswithmayank',
    href: 'https://youtube.com/@curiouswithmayank',
    note: 'Full episodes of both shows',
  },
  {
    name: 'LinkedIn',
    handle: 'themayankjain',
    href: 'https://www.linkedin.com/in/themayankjain/',
    note: 'Longer posts on brand, sales and automation',
  },
];

export default function SocialFollow({
  variant = 'default',
  className = '',
}: SocialFollowProps) {
  const isCompact = variant === 'compact';

  return (
    <section className={`${isCompact ? 'py-20' : 'py-24 sm:py-28'} ${className}`}>
      <div className="shell">
        <div className="flex items-baseline gap-6">
          <p className="t-eyebrow shrink-0">Follow the journey</p>
          <hr className="rule w-full" />
        </div>

        <div className="mt-10">
          {channels.map((channel) => (
            <a
              key={channel.name}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="row group grid items-baseline gap-3 py-7 sm:grid-cols-[12rem_1fr_auto] sm:gap-8"
            >
              <span className="row-title font-display text-2xl text-paper">
                {channel.name}
              </span>
              <span className="text-sm font-light text-muted">{channel.note}</span>
              <span className="flex items-center gap-4">
                <span className="font-mono text-[0.7rem] tracking-[0.14em] text-dim">
                  {channel.handle}
                </span>
                <span
                  className="text-lg text-dim transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                  aria-hidden
                >
                  ↗
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
