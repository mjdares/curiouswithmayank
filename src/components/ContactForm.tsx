'use client';

import { useState } from 'react';

interface ContactFormProps {
  type: 'training' | 'podcast' | 'general';
  /** Training only: US dollar budgets, and a field for the city or time zone. */
  international?: boolean;
}

const emptyForm = {
  name: '',
  email: '',
  company: '',
  message: '',
  foundVia: '',
  // Training specific
  eventDate: '',
  audience: '',
  budget: '',
  topic: '',
  timeZone: '',
  // Podcast specific
  guestTopic: '',
  expertise: '',
  website: '',
};

export default function ContactForm({ type, international = false }: ContactFormProps) {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': `contact-${type}`,
          ...formData,
        }).toString(),
      });

      if (response.ok) {
        setStatus('sent');
        setFormData(emptyForm);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      setStatus('error');
      console.error('Form submission error:', error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const heading =
    type === 'training'
      ? 'Book a training session'
      : type === 'podcast'
        ? 'Come on the podcast'
        : 'Get in touch';

  const submitLabel =
    type === 'training'
      ? 'Request a session'
      : type === 'podcast'
        ? 'Submit your story'
        : 'Send message';

  if (status === 'sent') {
    return (
      <div className="panel mx-auto max-w-2xl p-10 text-center sm:p-14">
        <p className="t-eyebrow">Received</p>
        <h3 className="t-h2 mt-5 text-paper">Thank you. It landed.</h3>
        <p className="t-lead mx-auto mt-5 max-w-md">
          I read every one of these and usually reply within a day or two.
          If it is urgent, write to connect@distk.in and say so in the subject.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-baseline gap-6">
        <p className="t-eyebrow shrink-0">{heading}</p>
        <hr className="rule w-full" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-9"
        name={`contact-${type}`}
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
      >
        {/* Hidden Netlify form fields */}
        <input type="hidden" name="form-name" value={`contact-${type}`} />
        <input type="hidden" name="bot-field" />

        <div className="grid gap-9 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="field-label">
              Full name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="field"
            />
          </div>

          <div>
            <label htmlFor="email" className="field-label">
              Email address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="field"
            />
          </div>
        </div>

        <div>
          <label htmlFor="company" className="field-label">
            Company or organisation
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="field"
          />
        </div>

        {/* Training Specific Fields */}
        {type === 'training' && (
          <>
            <div className="grid gap-9 sm:grid-cols-2">
              <div>
                <label htmlFor="eventDate" className="field-label">
                  {international ? 'Preferred date' : 'Event date'}
                </label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="audience" className="field-label">
                  How many people?
                </label>
                <select
                  id="audience"
                  name="audience"
                  value={formData.audience}
                  onChange={handleChange}
                  className="field"
                >
                  <option value="">Select audience size</option>
                  <option value="5-20">5 to 20</option>
                  <option value="21-50">21 to 50</option>
                  <option value="51-200">51 to 200</option>
                  <option value="201-500">201 to 500</option>
                  <option value="500-1000">500 to 1,000</option>
                  <option value="1000+">More than 1,000</option>
                </select>
              </div>
            </div>

            {international && (
              <div>
                <label htmlFor="timeZone" className="field-label">
                  Your city or time zone *
                </label>
                <input
                  type="text"
                  id="timeZone"
                  name="timeZone"
                  required
                  value={formData.timeZone}
                  onChange={handleChange}
                  placeholder="e.g. Manchester, or UTC+4"
                  className="field"
                />
              </div>
            )}

            <div>
              <label htmlFor="topic" className="field-label">
                Preferred training topic
              </label>
              <select
                id="topic"
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                className="field"
              >
                <option value="">Select a topic</option>
                <option value="branding-marketing">Branding &amp; Marketing</option>
                <option value="sales">Sales</option>
                <option value="ai-integration">AI Integration in Business</option>
                <option value="business-automation">Business Process Automation</option>
                <option value="digital-transformation">Digital Transformation</option>
                <option value="startup-growth">Startup Growth Strategies</option>
                <option value="speaking">A talk at an event</option>
              </select>
            </div>

            <div>
              <label htmlFor="budget" className="field-label">
                Budget range
              </label>
              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="field"
              >
                <option value="">Select budget range</option>
                {international ? (
                  <>
                    <option value="usd-500">US$500 (one session)</option>
                    <option value="usd-1000-1500">US$1,000 to US$1,500 (two or three sessions)</option>
                    <option value="usd-2000+">US$2,000 or more (four sessions or more)</option>
                  </>
                ) : (
                  <>
                    <option value="10k">₹10,000</option>
                    <option value="10k-25k">₹10,000 - ₹25,000</option>
                    <option value="25k+">₹25,000+</option>
                  </>
                )}
                <option value="discuss">Prefer to discuss</option>
              </select>
            </div>
          </>
        )}

        {/* Podcast Specific Fields */}
        {type === 'podcast' && (
          <>
            <div>
              <label htmlFor="guestTopic" className="field-label">
                What would you like to talk about?
              </label>
              <input
                type="text"
                id="guestTopic"
                name="guestTopic"
                value={formData.guestTopic}
                onChange={handleChange}
                placeholder="e.g. scaling a factory floor, pricing, the first hire"
                className="field"
              />
            </div>

            <div>
              <label htmlFor="expertise" className="field-label">
                Your area of expertise
              </label>
              <input
                type="text"
                id="expertise"
                name="expertise"
                value={formData.expertise}
                onChange={handleChange}
                placeholder="e.g. manufacturing, technology, marketing"
                className="field"
              />
            </div>

            <div>
              <label htmlFor="website" className="field-label">
                Website or LinkedIn profile
              </label>
              <input
                type="url"
                id="website"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="https://"
                className="field"
              />
            </div>
          </>
        )}

        {/* Message */}
        <div>
          <label htmlFor="message" className="field-label">
            {type === 'training'
              ? international
                ? 'Your team and what you need *'
                : 'Event details and requirements *'
              : type === 'podcast'
                ? 'Tell me about yourself and your story *'
                : 'Your message *'}
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder={
              type === 'training'
                ? 'The team, the room, the outcome you want people to walk away with.'
                : type === 'podcast'
                  ? 'Where you started, what you have built, and the part of it most people get wrong.'
                  : 'What are you working on, and where are you stuck?'
            }
            className="field"
          />
        </div>

        <div>
          <label htmlFor="foundVia" className="field-label">
            How did you find me? (optional)
          </label>
          <input
            type="text"
            id="foundVia"
            name="foundVia"
            value={formData.foundVia}
            onChange={handleChange}
            placeholder="A post, an episode, a search, a person"
            className="field"
          />
        </div>

        {status === 'error' && (
          <p className="text-sm font-light text-accent" role="alert">
            That did not go through. Please try again, or write to
            connect@distk.in.
          </p>
        )}

        <div className="flex flex-wrap items-center gap-6 pt-2">
          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn btn-solid disabled:opacity-40"
          >
            {status === 'sending' ? 'Sending' : submitLabel}
          </button>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-dim">
            Usually answered in a day or two
          </p>
        </div>
      </form>
    </div>
  );
}
