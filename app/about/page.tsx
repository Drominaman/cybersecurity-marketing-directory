import Link from 'next/link';
import { Suspense } from 'react';
import type { Metadata } from 'next';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import ContactForm from '@/app/contact/ContactForm';
import { getAllAgencies } from '@/lib/agencies';
import { breadcrumbSchema } from '@/lib/seo';
import { team, advisers, type TeamMember } from '@/lib/about';

const pageUrl = 'https://cybersecuritymarketingagencies.com/about';

export const metadata: Metadata = {
  title: 'About Us - Cybersecurity Marketing Agencies',
  description:
    'Who runs the Cybersecurity Marketing Agencies directory, why it exists, how agencies are listed and checked, and how to get in touch.',
  alternates: { canonical: pageUrl },
};

const whatWeDo = [
  {
    title: 'Agency profiles',
    text: 'Each profile sets out an agency’s services, named clients and team, with pricing where the agency publishes it. We check every profile against primary sources before it goes live and again each quarter.',
    href: '/',
    link: 'Browse the directory',
  },
  {
    title: 'Side-by-side comparison',
    text: 'Pick up to three agencies and compare their services, clients, location and budget on one screen.',
    href: '/compare',
    link: 'Compare agencies',
  },
  {
    title: 'Buyer guides',
    text: 'Guides on hiring an agency for SEO, content, PR, paid search and AI visibility, written for security companies.',
    href: '/blog',
    link: 'Read the guides',
  },
  {
    title: 'Agency of the Year',
    text: 'An annual award judged by an outside panel on documented work. Entry is free, and listing in the directory is not required.',
    href: '/awards/2026',
    link: 'About the award',
  },
  {
    title: 'A published methodology',
    text: 'How we assess agencies, how often we recheck listings, and how Featured placements work and are labelled.',
    href: '/methodology',
    link: 'Read the methodology',
  },
];

function PersonCard({ person }: { person: TeamMember }) {
  return (
    <div className="bg-white border border-line rounded-md p-6 text-left">
      <h3 className="text-lg font-semibold text-ink">{person.name}</h3>
      <p className="text-accent text-sm font-medium mb-3">{person.role}</p>
      <p className="text-neutral-800 text-sm leading-relaxed">{person.bio}</p>
      {person.linkedinUrl && (
        <a
          href={person.linkedinUrl}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="inline-block mt-3 text-sm text-ink underline hover:text-accent"
        >
          LinkedIn
        </a>
      )}
    </div>
  );
}

export default function AboutPage() {
  const agencyCount = getAllAgencies().length;

  const schema = [
    breadcrumbSchema([
      { label: 'Home', url: '/' },
      { label: 'About', url: '/about' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Cybersecurity Marketing Agencies',
      url: pageUrl,
      description:
        'Who runs the Cybersecurity Marketing Agencies directory, why it exists and how agencies are listed and checked.',
      about: {
        '@type': 'Organization',
        name: 'Cybersecurity Marketing Agencies',
        url: 'https://cybersecuritymarketingagencies.com',
      },
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteNav />
      <main id="main-content">
        {/* Title */}
        <header className="bg-white border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <nav className="mb-4 text-xs">
              <Link href="/" className="text-neutral-600 hover:text-accent transition-colors">Home</Link>
              <span className="text-neutral-500 mx-2">&gt;</span>
              <span className="text-ink">About</span>
            </nav>
            <h1 className="text-3xl md:text-4xl font-bold text-ink">About us</h1>
          </div>
        </header>

        {/* Intro beside the contact form */}
        <section className="bg-page">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-accent text-sm font-medium uppercase tracking-wider mb-3">
                About Cybersecurity Marketing Agencies
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-6">
                Built by cybersecurity marketers. For the security companies that hire them.
              </h2>
              <div className="space-y-4 text-neutral-800 leading-relaxed">
                <p>
                  Cybersecurity Marketing Agencies is a directory of marketing agencies that work with
                  security companies. Each listing shows the agency&apos;s services, named clients and
                  documented work, so a security vendor can compare agencies on evidence.
                </p>
                <p>
                  We started the directory in November 2025. It now lists {agencyCount} agencies, with a
                  published methodology and a library of buyer guides.
                </p>
                <p>
                  The directory is run by the team behind Content Visit, a cybersecurity marketing agency
                  that is also listed here.
                </p>
              </div>
              <p className="mt-8 text-xl font-heading font-semibold text-ink leading-snug">
                Our aim is simple: help security companies find the right marketing agency, using facts
                they can check.
              </p>
            </div>
            <div className="bg-white border border-line rounded-md p-6 sm:p-8 self-start">
              <h2 className="text-xl font-semibold text-ink mb-2">Get in touch</h2>
              <p className="text-neutral-600 text-sm mb-6">
                For corrections, listings, partnerships or anything else, send us a message.
              </p>
              <Suspense fallback={<div className="text-neutral-600 text-sm py-8">Loading form...</div>}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Why we exist */}
        <section className="bg-band">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">Why we exist</h2>
            <div className="space-y-4 text-lg text-neutral-800 leading-relaxed">
              <p>
                Many agencies say they understand cybersecurity. From the outside, it is hard to tell
                which of them have done the work.
              </p>
              <p>
                To be listed here, an agency has to show cybersecurity client work: named clients,
                published case studies or references we can verify.
              </p>
              <p>That gives a buyer a shorter list, and a way to check every claim on it.</p>
            </div>
          </div>
        </section>

        {/* What we do */}
        <section className="bg-page">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-10 text-center">What we do</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {whatWeDo.map((item) => (
                <div key={item.title} className="bg-panel rounded-md p-7 flex flex-col">
                  <h3 className="text-xl font-semibold text-ink mb-3">{item.title}</h3>
                  <p className="text-neutral-800 leading-relaxed mb-5">{item.text}</p>
                  <Link href={item.href} className="mt-auto text-sm font-semibold text-accent hover:text-accent-dark">
                    {item.link} →
                  </Link>
                </div>
              ))}
              <div className="bg-accent rounded-md p-7 flex flex-col justify-center items-start">
                <h3 className="text-xl font-semibold text-white mb-3">Looking for an agency?</h3>
                <p className="text-white/90 leading-relaxed mb-5">
                  Filter {agencyCount} agencies by service, region and type of client.
                </p>
                <Link
                  href="/#agency-search"
                  className="bg-white text-ink font-semibold px-5 py-2.5 rounded-sm hover:bg-ink hover:text-white transition-colors"
                >
                  Find an agency
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* A directory anyone can correct */}
        <section className="bg-band">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">A directory anyone can correct</h2>
            <p className="text-lg text-neutral-800 leading-relaxed">
              Agencies can put themselves forward for a listing, and anyone can report an error in one.
              When a correction checks out, we change the listing.
            </p>
            <div className="mt-10 bg-deep text-white rounded-md px-6 py-10">
              <h3 className="text-2xl font-semibold text-white mb-2">List your agency</h3>
              <p className="text-white/80 mb-6">
                If your agency works with security companies, submit it for review.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/submit-agency"
                  className="bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3 rounded-sm transition-colors"
                >
                  Submit your agency
                </Link>
                <Link
                  href="/contact?reason=correction"
                  className="bg-white text-ink font-semibold px-6 py-3 rounded-sm hover:bg-band transition-colors"
                >
                  Report a correction
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Our story */}
        <section className="bg-page">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">Our story</h2>
            <p className="text-lg text-neutral-800 leading-relaxed">
              The directory went live in November 2025. Since then we have added and removed agencies,
              and published the methodology we use to assess them. In November 2026 we opened the first{' '}
              <Link href="/awards/2026" className="text-ink underline hover:text-accent">
                Cybersecurity Marketing Agency of the Year
              </Link>{' '}
              award, judged by a panel from outside the directory.
            </p>
          </div>
        </section>

        {/* Who we are */}
        <section className="bg-page border-t border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">Who we are</h2>
            {team.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-5 mt-8">
                {team.map((p) => <PersonCard key={p.name} person={p} />)}
              </div>
            ) : (
              <p className="text-lg text-neutral-800 leading-relaxed max-w-3xl mx-auto">
                Cybersecurity Marketing Agencies is run by the team behind{' '}
                <Link href="/agency/content-visit" className="text-ink underline hover:text-accent">
                  Content Visit
                </Link>
                , a marketing agency that works only with cybersecurity companies.
              </p>
            )}
            {advisers.length > 0 && (
              <>
                <h2 className="text-2xl md:text-3xl font-bold text-ink mt-16 mb-8">Our advisers</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {advisers.map((p) => <PersonCard key={p.name} person={p} />)}
                </div>
              </>
            )}
          </div>
        </section>

        {/* Closing band */}
        <section className="bg-brand text-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Find the right agency</h2>
            <p className="text-white/85 text-lg mb-8">
              Compare {agencyCount} cybersecurity marketing agencies on services, clients and documented work.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="bg-accent hover:bg-accent-dark text-white font-semibold px-7 py-3.5 rounded-sm transition-colors"
              >
                Browse the directory
              </Link>
              <Link
                href="/compare"
                className="bg-white text-ink font-semibold px-7 py-3.5 rounded-sm hover:bg-band transition-colors"
              >
                Compare agencies
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
