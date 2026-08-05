'use client';

import { useState } from 'react';

interface NewsletterSignupProps {
  variant?: 'default' | 'compact' | 'footer';
  className?: string;
}

const copy = {
  default: {
    title: 'The Curious Journal',
    description:
      'One letter, sent when there is something worth sending. What I am testing, what broke, and what I would do differently.',
  },
  compact: {
    title: 'The Curious Journal',
    description: 'Notes on brand, automation and growth. Sent occasionally.',
  },
  footer: {
    title: 'The Curious Journal',
    description: 'Notes on brand, automation and growth.',
  },
};

export default function NewsletterSignup({
  variant = 'default',
  className = '',
}: NewsletterSignupProps) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'newsletter',
          email: email,
        }).toString(),
      });

      if (response.ok) {
        setIsSubscribed(true);
        setEmail('');
      } else {
        throw new Error('Subscription failed');
      }
    } catch (err) {
      setError('That did not go through. Please try again in a moment.');
      console.error('Newsletter subscription error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const content = copy[variant];
  const isFooter = variant === 'footer';

  if (isSubscribed) {
    return (
      <div className={className}>
        <p className="t-eyebrow">The Curious Journal</p>
        <p className="t-h3 mt-4 text-paper">
          You are on the list. Watch your inbox for the confirmation.
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      <div
        className={
          isFooter
            ? 'grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end'
            : 'grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end'
        }
      >
        <div>
          <p className="t-eyebrow">Newsletter</p>
          <h3
            className={`mt-4 text-paper ${isFooter ? 't-h3' : 't-h2'}`}
          >
            {content.title}
          </h3>
          <p className={`mt-4 max-w-md ${isFooter ? 't-body' : 't-lead'}`}>
            {content.description}
          </p>
        </div>

        <div className={isFooter ? 'w-full sm:w-80' : ''}>
          <form
            onSubmit={handleSubmit}
            name="newsletter"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
          >
            <input type="hidden" name="form-name" value="newsletter" />
            <input type="hidden" name="bot-field" />

            <label htmlFor={`email-${variant}`} className="sr-only">
              Email address
            </label>

            <div className="flex items-end gap-4">
              <input
                type="email"
                id={`email-${variant}`}
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="field flex-1"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-solid shrink-0 px-6 py-2.5 disabled:opacity-40"
              >
                {isSubmitting ? 'Sending' : 'Subscribe'}
              </button>
            </div>
          </form>

          <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-dim">
            No spam. Unsubscribe whenever you like.
          </p>

          {error && (
            <p className="mt-3 text-sm font-light text-accent" role="alert">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
