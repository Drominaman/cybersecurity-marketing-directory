'use client';

import { useState, FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';

const REASONS: [string, string][] = [
  ['general', 'General question'],
  ['correction', 'Report a data correction'],
  ['featured-listing', 'Featured listing inquiry ($1,499/year)'],
  ['sponsorship', 'Sponsorship & partnerships'],
  ['award-nomination', 'Agency of the Year nomination (free)'],
];

const VALID_REASONS = new Set(REASONS.map(([value]) => value));

export default function ContactForm() {
  const searchParams = useSearchParams();
  const initialReason = searchParams.get('reason');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState(
    initialReason && VALID_REASONS.has(initialReason) ? initialReason : 'general'
  );
  const [message, setMessage] = useState('');
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          reason,
          message,
          website_url: websiteHoneypot,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to send.');
      }

      setSubmitStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setSubmitStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="website_url"
        tabIndex={-1}
        autoComplete="off"
        value={websiteHoneypot}
        onChange={(e) => setWebsiteHoneypot(e.target.value)}
        style={{ position: 'absolute', left: '-9999px' }}
        aria-hidden="true"
      />

      <div className="bg-panel border border-line p-10 mb-8 rounded-md">
        <div className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-xs font-bold text-neutral-800 mb-2">
              Name *
            </label>
            <input
              type="text"
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink placeholder-neutral-400 rounded-md"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-bold text-neutral-800 mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink placeholder-neutral-400 rounded-md"
            />
          </div>

          <div>
            <label htmlFor="reason" className="block text-xs font-bold text-neutral-800 mb-2">
              Reason for contact *
            </label>
            <select
              id="reason"
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink rounded-md"
            >
              {REASONS.map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-bold text-neutral-800 mb-2">
              Message *
            </label>
            <textarea
              id="message"
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what you'd like to discuss."
              className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink placeholder-neutral-400 resize-vertical rounded-md"
            />
          </div>
        </div>
      </div>

      {submitStatus === 'success' && (
        <div className="bg-green-50 border border-green-300 p-6 mb-8 text-center">
          <p className="text-green-700 font-heading font-bold text-lg mb-2">Message sent</p>
          <p className="text-green-700 text-sm">Thanks. We will get back to you within a few business days.</p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="bg-red-50 border border-red-300 p-6 mb-8 text-center">
          <p className="text-red-600 font-heading font-bold text-lg mb-2">Message failed</p>
          <p className="text-red-700 text-sm">{errorMessage}</p>
        </div>
      )}

      <div className="text-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-accent text-white px-12 py-5 font-heading font-bold hover:bg-accent-dark transition-all inline-flex items-center gap-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed rounded-sm"
        >
          {isSubmitting ? 'Sending...' : 'Send message'}
        </button>
      </div>
    </form>
  );
}
