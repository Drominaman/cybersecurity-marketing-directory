'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import TldrSummary from '@/components/TldrSummary';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { getAllAgencies } from '@/lib/agencies';

const agencyCount = getAllAgencies().length;

const SERVICES = [
  'SEO',
  'AI Visibility',
  'Content Marketing',
  'PPC',
  'PR & Media Relations',
  'Lead Generation',
  'Brand Strategy',
  'Digital Marketing',
];

export default function SubmitAgencyPage() {
  const [agencyName, setAgencyName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [location, setLocation] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleServiceToggle = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const res = await fetch('/api/submit-agency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agencyName,
          websiteUrl,
          contactEmail,
          location,
          services: selectedServices,
          description,
          website_url: websiteHoneypot,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to submit.');
      }

      setSubmitStatus('success');
      setAgencyName('');
      setWebsiteUrl('');
      setContactEmail('');
      setLocation('');
      setSelectedServices([]);
      setDescription('');
    } catch (err) {
      setSubmitStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SiteNav />
      <main id="main-content" className="min-h-screen bg-white text-ink">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          {/* Breadcrumbs */}
          <nav className="mb-8 text-xs">
            <Link href="/" className="text-neutral-600 hover:text-accent transition-colors">
              Home
            </Link>
            <span className="text-neutral-500 mx-2">&gt;</span>
            <span className="text-ink">List your agency</span>
          </nav>

          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-4xl sm:text-5xl font-heading font-bold mb-4">
              List your cybersecurity marketing agency
            </h1>
            <p className="text-neutral-800 text-lg max-w-3xl mb-2">
              We are a curated directory of cybersecurity marketing agencies, used by founders, CMOs and security buyers researching specialist partners. Submissions are paid because evaluation is real work: we research your client base, verify your claims and profiles, and maintain your data after you are live. The fee buys the evaluation, never the outcome - see <Link href="/methodology" className="text-ink underline hover:text-accent">our methodology</Link> for exactly how listing decisions are made. We do not rank or recommend agencies.
            </p>
          </div>

          <TldrSummary points={[
            'One paid tier: Featured ($1,499/year). Editorial listings are free, by invitation only. The fee covers our evaluation work, not the outcome.',
            'We do not rank or recommend agencies. The paid tier buys a listing and placement, never a recommendation.',
            'Rejected submissions receive a full refund. See our methodology for how evaluation works.',
            'Submit below or use our contact form to discuss. Approval takes 5 to 7 business days.',
          ]} />

          {/* Pricing Tiers */}
          <div className="mb-12">
            <h2 className="text-3xl font-heading font-bold text-ink mb-6">
              Listing tiers
            </h2>

            <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
              {/* Editorial */}
              <div className="bg-panel border border-line p-8 flex flex-col rounded-md">
                <div className="text-xs text-neutral-600 mb-2">
                  Tier 1
                </div>
                <h3 className="text-2xl font-heading font-bold mb-2">Editorial</h3>
                <div className="text-3xl font-heading font-bold text-ink mb-1">Free</div>
                <div className="text-xs text-neutral-600 mb-6">
                  By invitation only
                </div>
                <p className="text-sm text-neutral-800 mb-6 leading-relaxed">
                  Editorial listings are agencies we researched and added ourselves, at no charge. The existing pre-pricing listings sit here. They cannot be purchased.
                </p>
                <ul className="space-y-2 text-sm text-neutral-800 mb-6">
                  <li className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">&#8226;</span>
                    <span>Researched and added by us</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">&#8226;</span>
                    <span>No listing fee</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">&#8226;</span>
                    <span>Listed neutrally, the same as any other agency</span>
                  </li>
                </ul>
                <div className="mt-auto text-xs text-neutral-500">
                  Not available for purchase
                </div>
              </div>

              {/* Featured */}
              <div className="bg-panel border border-accent p-8 flex flex-col rounded-md">
                <div className="text-xs text-accent mb-2">
                  Tier 2: most visibility
                </div>
                <h3 className="text-2xl font-heading font-bold mb-2">Featured</h3>
                <div className="text-3xl font-heading font-bold text-ink mb-1">$1,499<span className="text-base text-neutral-600 font-normal">/year</span></div>
                <div className="text-xs text-neutral-600 mb-6">
                  Annual renewal
                </div>
                <p className="text-sm text-neutral-800 mb-6 leading-relaxed">
                  A complete profile in the directory, plus inclusion in our roundup posts and a dedicated agency Q&amp;A. Placement, not a recommendation.
                </p>
                <ul className="space-y-2 text-sm text-neutral-800 mb-6">
                  <li className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">&#8226;</span>
                    <span>Full agency profile page</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">&#8226;</span>
                    <span>Listed by service category and location</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">&#8226;</span>
                    <span>Strengths, services, client types, links</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">&#8226;</span>
                    <span>Logo, LinkedIn, Clutch, G2 links</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">&#8226;</span>
                    <span>Listed in relevant roundup posts</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">&#8226;</span>
                    <span>One agency Q&amp;A blog post per year</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">&#8226;</span>
                    <span>Featured placement on relevant category pages</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-neutral-500">&#9633;</span>
                    <span className="text-neutral-500">No recommendation or ranking (we do not rank agencies)</span>
                  </li>
                </ul>
                <Link
                  href="/contact?reason=featured-listing"
                  className="mt-auto bg-accent text-white px-6 py-3 font-heading font-bold text-sm text-center hover:bg-accent-dark transition-colors rounded-sm"
                >
                  Contact us
                </Link>
              </div>
            </div>
          </div>

          {/* Editorial Integrity Disclosure */}
          <div className="bg-band border border-line p-10 mb-12 rounded-md">
            <h2 className="text-2xl font-heading font-bold text-ink mb-4">
              Our editorial line
            </h2>
            <div className="space-y-4 text-neutral-800 leading-relaxed">
              <p>
                <strong className="text-ink">Listings are paid. Recommendations do not exist here.</strong> The Featured tier buys you a labelled, boosted placement, shown first in listings and tagged Sponsored wherever it appears. That is placement, not a recommendation: we do not rank or recommend agencies in the directory at all, so there is no Best Overall, no Best for SEO designation, no top ranking, and no &quot;Top Pick&quot; label to buy. Every agency, featured or not, is compared on its own merits by the reader. The only title that can be won is the annual Cybersecurity Marketing Agency of the Year award, which is free to enter, judged by an outside panel and kept apart from the listings.
              </p>
              <p>
                <strong className="text-ink">What this means for buyers:</strong> you will not see us crown a winner or tag an agency as a pick in the directory or its roundups. When you see an agency there, that is a listing, disclosed accordingly, not a recommendation from us. The <Link href="/awards/2026" className="text-ink underline hover:text-accent">annual award</Link> is separate and does not affect listings.
              </p>
              <p>
                <strong className="text-ink">What this means for agencies:</strong> the paid tier exists to fund the directory and surface you to buyers in a neutral listing. It does not buy a recommendation, because we do not give one to anyone.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="mb-8">
            <h2 className="text-3xl font-heading font-bold text-ink mb-2">
              Submit your details
            </h2>
            <p className="text-neutral-600 text-sm mb-6">
              Fill out the form below and we will follow up with next steps. Or use our <Link href="/contact" className="text-ink underline hover:text-accent">contact form</Link> directly.
            </p>
          </div>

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
            <div className="bg-panel border border-line p-10 mb-12 rounded-md">
              <h3 className="text-xl font-heading font-bold mb-8">
                Agency details
              </h3>

              <div className="space-y-6">
                {/* Agency Name */}
                <div>
                  <label htmlFor="agencyName" className="block text-xs font-bold text-neutral-800 mb-2">
                    Agency Name *
                  </label>
                  <input
                    type="text"
                    id="agencyName"
                    required
                    value={agencyName}
                    onChange={(e) => setAgencyName(e.target.value)}
                    placeholder="Enter agency name"
                    className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink placeholder-neutral-400 rounded-md"
                  />
                </div>

                {/* Website URL */}
                <div>
                  <label htmlFor="websiteUrl" className="block text-xs font-bold text-neutral-800 mb-2">
                    Website URL *
                  </label>
                  <input
                    type="url"
                    id="websiteUrl"
                    required
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://youragency.com"
                    className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink placeholder-neutral-400 rounded-md"
                  />
                </div>

                {/* Contact Email */}
                <div>
                  <label htmlFor="contactEmail" className="block text-xs font-bold text-neutral-800 mb-2">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    id="contactEmail"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="contact@youragency.com"
                    className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink placeholder-neutral-400 rounded-md"
                  />
                </div>

                {/* Location */}
                <div>
                  <label htmlFor="location" className="block text-xs font-bold text-neutral-800 mb-2">
                    Location / Region
                  </label>
                  <input
                    type="text"
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., United States, Europe, UK"
                    className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink placeholder-neutral-400 rounded-md"
                  />
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="bg-panel border border-line p-10 mb-12 rounded-md">
              <h3 className="text-xl font-heading font-bold mb-8">
                Services offered
              </h3>
              <p className="text-neutral-600 text-xs mb-6">
                Select all that apply
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {SERVICES.map((service) => (
                  <label
                    key={service}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <div
                      className={`w-6 h-6 border flex items-center justify-center transition-colors ${
 selectedServices.includes(service)
 ? 'border-line bg-white'
 : 'border-line bg-white group-hover:border-accent'
 } rounded-md`}
                    >
                      {selectedServices.includes(service) && (
                        <span className="text-ink font-heading font-bold text-sm">&#10003;</span>
                      )}
                    </div>
                    <input
                      type="checkbox"
                      checked={selectedServices.includes(service)}
                      onChange={() => handleServiceToggle(service)}
                      className="sr-only"
                    />
                    <span className="text-sm text-neutral-800 group-hover:text-accent transition-colors">
                      {service}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-panel border border-line p-10 mb-12 rounded-md">
              <h3 className="text-xl font-heading font-bold mb-8">
                About your agency
              </h3>

              <div>
                <label htmlFor="description" className="block text-xs font-bold text-neutral-800 mb-2">
                  Brief Description
                </label>
                <textarea
                  id="description"
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us about your agency, specializations, notable clients, and what sets you apart in the cybersecurity marketing space. Let us know if you are interested in the Featured tier."
                  className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink placeholder-neutral-400 resize-vertical rounded-md"
                />
              </div>
            </div>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="bg-green-50 border border-green-300 p-6 mb-12 text-center">
                <p className="text-green-700 font-heading font-bold text-lg mb-2">Submission received</p>
                <p className="text-green-700 text-sm">Thanks. We will be in touch within 5 business days with next steps and an invoice link.</p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="bg-red-50 border border-red-300 p-6 mb-12 text-center">
                <p className="text-red-600 font-heading font-bold text-lg mb-2">Submission failed</p>
                <p className="text-red-700 text-sm">{errorMessage}</p>
              </div>
            )}

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-accent text-white px-12 py-5 font-heading font-bold hover:bg-accent-dark transition-all inline-flex items-center gap-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed rounded-sm"
              >
                {isSubmitting ? 'Submitting...' : 'Submit request'}
              </button>
            </div>
          </form>

          {/* FAQ */}
          <div className="bg-panel border border-line p-10 mt-12 rounded-md">
            <h2 className="text-2xl font-heading font-bold text-ink mb-6">
              Frequently asked questions
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-heading font-bold text-ink mb-2">How long does the review take?</h3>
                <p className="text-neutral-800 leading-relaxed">
                  Five to seven business days. We verify the agency is real, check for documented cybersecurity work, and confirm the website and social profiles match.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-heading font-bold text-ink mb-2">What if my agency is rejected?</h3>
                <p className="text-neutral-800 leading-relaxed">
                  Full refund within 30 days, no questions asked. We may decline submissions that lack demonstrable cybersecurity experience or have unresolvable trust issues. We let you know why.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-heading font-bold text-ink mb-2">Can I buy a recommendation or a top ranking?</h3>
                <p className="text-neutral-800 leading-relaxed">
                  No, and you cannot earn one either, because we do not rank or recommend agencies. There is no Best for SEO designation, no &quot;Top Pick&quot; label, and no editor&apos;s badge for sale or for award. The Featured tier buys a labelled, boosted placement, never a recommendation. That is the only way the directory stays useful to buyers.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-heading font-bold text-ink mb-2">Are existing listings paid?</h3>
                <p className="text-neutral-800 leading-relaxed">
                  No. The {agencyCount} agencies currently in the directory are editorial, researched and added by us at no charge. New submissions follow the Featured tier.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-heading font-bold text-ink mb-2">Do you offer custom packages or sponsorship?</h3>
                <p className="text-neutral-800 leading-relaxed">
                  Yes, for a clearly disclosed sponsor slot on a category page or content partnerships. Sponsorship is labelled advertising and does not change how any agency is listed or compared, because we do not rank or recommend agencies. <Link href="/contact?reason=sponsorship" className="text-ink underline hover:text-accent">Contact us</Link> to discuss.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>
      <SiteFooter />
    </>
  );
}
