import { notFound } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';
import AgencyCard from '@/components/AgencyCard';
import TldrSummary from '@/components/TldrSummary';
import { getAllAgencies } from '@/lib/agencies';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { collectionPageSchema, breadcrumbSchema } from '@/lib/seo';
import type { Metadata } from 'next';

const locations = {
  'usa': { name: 'United States', keywords: ['USA', 'United States', 'America', 'US'] },
  'europe': { name: 'Europe', keywords: ['Europe', 'European', 'EU', 'Switzerland'] },
  'uk': { name: 'United Kingdom', keywords: ['UK', 'United Kingdom', 'London', 'Britain'] },
  'california': { name: 'California', keywords: ['California', 'CA', 'San Diego', 'Irvine', 'Sacramento'] },
  'new-york': { name: 'New York', keywords: ['New York', 'NY', 'NYC'] },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const location = locations[slug as keyof typeof locations];

  if (!location) {
    return {
      title: 'Location Not Found',
    };
  }

  return {
    title: `Cybersecurity Marketing Agencies in ${location.name} - Directory 2026`,
    description: `Find the best cybersecurity marketing agencies in ${location.name}. Compare specialized security marketing firms for SEO, AI Visibility, content marketing, and PR services.`,
    openGraph: {
      title: `Cybersecurity Marketing Agencies in ${location.name}`,
      description: `Find the best cybersecurity marketing agencies in ${location.name}. Compare specialized security marketing firms.`,
      type: 'website',
      url: `https://cybersecuritymarketingagencies.com/location/${slug}`,
    },
    alternates: {
      canonical: `https://cybersecuritymarketingagencies.com/location/${slug}`,
    },
  };
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = locations[slug as keyof typeof locations];

  if (!location) {
    notFound();
  }

  // Get local agencies, alphabetical - no agency benefits from data-file order
  const localAgencies = getAllAgencies()
    .filter(agency =>
      location.keywords.some(keyword =>
        agency.location.toLowerCase().includes(keyword.toLowerCase())
      )
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  // Get global/recommended agencies that serve all regions,
  // excluding any already shown in the local list
  const globalAgencies = getAllAgencies().filter(agency =>
    agency.geography?.startsWith("Global") &&
    agency.recommended &&
    !localAgencies.some(local => local.id === agency.id)
  );

  const totalAgencies = localAgencies.length + globalAgencies.length;

  const allAgencies = [...localAgencies, ...globalAgencies];

  const breadcrumbData = breadcrumbSchema([
    { label: 'Home', url: '/' },
    { label: `Agencies in ${location.name}`, url: `/location/${slug}` },
  ]);

  const collectionSchema = collectionPageSchema(
    `Cybersecurity Marketing Agencies in ${location.name}`,
    `Top-rated cybersecurity marketing agencies serving ${location.name}`,
    `/location/${slug}`,
    allAgencies
  );

  return (
    <div className="min-h-screen bg-white">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
      <Script
        id="collection-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <SiteNav />

      <header className="bg-band border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav className="text-sm text-neutral-600 mb-4">
            <Link href="/" className="hover:text-accent">Home</Link>
            <span className="text-neutral-500 mx-2">/</span>
            <span className="text-ink">{location.name}</span>
          </nav>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-ink mb-4">
            {location.name}
          </h1>
          <p className="text-neutral-800">
            Cybersecurity marketing agencies serving {location.name}
          </p>
        </div>
      </header>

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <TldrSummary points={[
          `${totalAgencies} cybersecurity marketing agencies serving ${location.name}.`,
          `Includes ${localAgencies.length} local ${localAgencies.length === 1 ? 'agency' : 'agencies'} and ${globalAgencies.length} global ${globalAgencies.length === 1 ? 'firm' : 'firms'} with international reach.`,
          'All agencies vetted for cybersecurity domain expertise and documented client results.',
        ]} />

        <div className="mb-12">
          <h2 className="text-2xl font-heading font-bold text-ink mb-4">
            {totalAgencies} agencies available
          </h2>
          <p className="text-ink mb-4">
            These{' '}
            <Link href="/" className="text-ink hover:text-accent font-bold underline">
              cybersecurity marketing agencies
            </Link>{' '}
            serve clients in {location.name}. Includes both local agencies and global firms with international capabilities.
          </p>
          <p className="text-neutral-800">
            Want more options? Check the full{' '}
            <Link href="/" className="text-ink hover:text-accent font-bold underline">
              cybersecurity marketing agencies
            </Link>{' '}
            directory to see all regions.
          </p>
        </div>

        {/* Global/Recommended Agencies Section */}
        {globalAgencies.length > 0 && (
          <div className="mb-16">
            <div className="bg-panel border border-line p-8 mb-8 rounded-md">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">⭐</span>
                <h3 className="text-3xl font-heading font-bold text-ink">
                  Top recommended: serves {location.name}
                </h3>
              </div>
              <p className="text-neutral-800 text-lg">
                These global agencies work with clients in {location.name} and worldwide
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {globalAgencies.map((agency) => (
                <AgencyCard key={agency.id} agency={agency} />
              ))}
            </div>
          </div>
        )}

        {/* Local Agencies Section */}
        {localAgencies.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-heading font-bold text-ink mb-6">
              Local agencies in {location.name}
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {localAgencies.map((agency) => (
                <AgencyCard key={agency.id} agency={agency} />
              ))}
            </div>
          </div>
        )}

        {totalAgencies === 0 && (
          <div className="text-center py-12 bg-panel border border-line rounded-md">
            <p className="text-ink text-lg font-heading font-bold">No agencies found</p>
            <p className="text-neutral-600 text-sm mt-2">Check main directory for all locations</p>
          </div>
        )}

        <div className="bg-panel border border-line p-10 mt-12 rounded-md">
          <h3 className="text-2xl font-heading font-bold text-ink mb-4">
            About the {location.name} cybersecurity market
          </h3>
          <div className="text-ink space-y-4">
            <p>
              Cybersecurity is growing in {location.name}. More threats, more regulations, more demand for security products. The{' '}
              <Link href="/" className="text-ink hover:text-accent font-bold underline">
                cybersecurity marketing agencies
              </Link>{' '}
              here know how to reach security buyers in the region.
            </p>
            <p>
              When picking from{' '}
              <Link href="/" className="text-ink hover:text-accent font-bold underline">
                cybersecurity marketing agencies
              </Link>{' '}
              in {location.name}, check:
            </p>
            <ul className="list-none space-y-2 text-neutral-800">
              <li className="text-neutral-800"><span className="text-accent" aria-hidden="true">&#8226;</span> Do they know the local market?</li>
              <li className="text-neutral-800"><span className="text-accent" aria-hidden="true">&#8226;</span> Experience with regional compliance (GDPR, etc.)?</li>
              <li className="text-neutral-800"><span className="text-accent" aria-hidden="true">&#8226;</span> Understand local buyer behavior?</li>
              <li className="text-neutral-800"><span className="text-accent" aria-hidden="true">&#8226;</span> Past work with security companies?</li>
            </ul>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(locations).map((slug) => ({
    slug: slug,
  }));
}
