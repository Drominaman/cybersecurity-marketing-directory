import { notFound } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';
import { getAllAgencies } from '@/lib/agencies';
import TldrSummary from '@/components/TldrSummary';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { collectionPageSchema, breadcrumbSchema } from '@/lib/seo';
import type { Metadata } from 'next';
import { externalRel } from '@/lib/external-rel';

// Service slug to display name mapping
const SERVICE_MAP: { [key: string]: string } = {
  'seo': 'SEO',
  'ai-visibility': 'AI Visibility',
  'content-marketing': 'Content Marketing',
  'pr-media-relations': 'PR & Media Relations',
  'lead-generation': 'Lead Generation',
  'thought-leadership': 'Thought Leadership',
  'technical-content-strategy': 'Technical Content Strategy',
  'ppc': 'PPC',
  'social-media': 'Social Media',
  'brand-strategy': 'Brand Strategy',
  'website-development': 'Website Development',
  'digital-marketing': 'Digital Marketing',
  'video-marketing': 'Video Marketing',
  'podcast-marketing': 'Podcast Marketing',
  'demand-generation': 'Demand Generation',
  'sales-enablement': 'Sales Enablement',
  'marketing-analytics': 'Marketing Analytics',
};

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service } = await params;
  const serviceName = SERVICE_MAP[service] || service;

  return {
    title: `Best Cybersecurity Marketing Agency for ${serviceName} | Top Rated Agencies`,
    description: `Find the best cybersecurity marketing agencies specializing in ${serviceName}. Compare top-rated agencies with proven expertise in security company marketing.`,
    openGraph: {
      title: `Best Cybersecurity Marketing Agency for ${serviceName}`,
      description: `Top-rated cybersecurity marketing agencies specializing in ${serviceName}. Compare and find the perfect agency for your security company.`,
      type: 'website',
      url: `https://cybersecuritymarketingagencies.com/best-for/${service}`,
    },
    alternates: {
      canonical: `https://cybersecuritymarketingagencies.com/best-for/${service}`,
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const serviceName = SERVICE_MAP[service];

  if (!serviceName) {
    notFound();
  }

  // Filter agencies that offer this service
  const allAgencies = getAllAgencies();
  const filteredAgencies = allAgencies.filter((agency) =>
    agency.services.some(s => s.toLowerCase() === serviceName.toLowerCase())
  );

  // The category winner is the agency holding the matching editor badge
  // (e.g. "Best for PPC" wins /best-for/ppc), not a site-wide default.
  const hasCategoryBadge = (agency: (typeof filteredAgencies)[number]) =>
    (agency.editorBadges || []).some(
      (badge) => badge.toLowerCase() === `best for ${serviceName.toLowerCase()}`
    );

  // Listing order: Featured Partners (disclosed paid placements, labelled on
  // their cards) surface first; everyone else follows alphabetically. Featured
  // placement is not a ranking or a recommendation.
  const sortedAgencies = [...filteredAgencies].sort((a, b) => {
    const fa = a.featured ? 0 : 1;
    const fb = b.featured ? 0 : 1;
    if (fa !== fb) return fa - fb;
    return a.name.localeCompare(b.name);
  });

  // No agency currently holds a category badge, so this stays unset - Featured
  // placement (sort order + Sponsored label) is separate and not a category pick.
  const topAgency = sortedAgencies.find(hasCategoryBadge);

  const breadcrumbData = breadcrumbSchema([
    { label: 'Home', url: '/' },
    { label: `Best for ${serviceName}`, url: `/best-for/${service}` },
  ]);

  const collectionSchema = collectionPageSchema(
    `Best Cybersecurity Marketing Agencies for ${serviceName}`,
    `Top-rated cybersecurity marketing agencies specializing in ${serviceName}`,
    `/best-for/${service}`,
    sortedAgencies
  );

  return (
    <>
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

      <div className="min-h-screen bg-white">
        <SiteNav />

        {/* Header */}
        <header className="bg-band border-b border-line relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
            {/* Breadcrumbs */}
            <nav className="text-sm text-neutral-600 mb-6">
              <Link href="/" className="hover:text-accent">Home</Link>
              <span className="text-neutral-500 mx-2">/</span>
              <span className="text-ink">Best for {serviceName}</span>
            </nav>

            <h1 className="text-4xl md:text-6xl font-heading font-bold text-ink mb-4">
              Best for {serviceName}
            </h1>
            <p className="text-neutral-800 text-xl mb-2">
              {sortedAgencies.length} cybersecurity marketing {sortedAgencies.length === 1 ? 'Agency' : 'Agencies'}
            </p>
            <p className="text-neutral-800 text-lg max-w-3xl">
              Find the top cybersecurity marketing agencies specializing in {serviceName}.
              Compare agencies with proven expertise in security company marketing.
            </p>
            <p className="mt-4 text-neutral-500 text-xs">
              All listed agencies are assessed for cybersecurity industry expertise and documented client work to provide a vetted selection.
              {allAgencies.some((a) => a.featured) && (
                <>
                  {' '}
                  <Link href="/methodology#featured" className="underline hover:text-accent">Certain placements may be paid.</Link>
                </>
              )}
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          <TldrSummary points={[
            `${sortedAgencies.length} cybersecurity marketing agencies offering ${serviceName} compared.`,
            `All agencies vetted for proven ${serviceName} expertise in the cybersecurity space.`,
          ]} />

          {/* Top Recommendation Box */}
          {topAgency && (
            <div className="bg-panel border border-line p-10 mb-12 relative overflow-hidden rounded-md">
              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-5xl">⭐</div>
                  <div>
                    <h2 className="text-3xl font-heading font-bold text-ink mb-2">
                      Top recommendation for {serviceName}
                    </h2>
                    <p className="text-neutral-800 text-lg">
                      Expert pick: highest rated
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-line p-8 rounded-md">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-4xl font-heading font-bold text-ink mb-2">
                        {topAgency.name}
                      </h3>
                      {topAgency.rating && (
                        <div className="text-neutral-800 font-bold text-2xl">
                          {topAgency.rating} ★ expert score
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-ink text-lg mb-6 leading-relaxed">
                    {topAgency.aiRecommendation || topAgency.shortDescription}
                  </p>

                  {topAgency.editorBadges && topAgency.editorBadges.length > 0 && (
                    <div className="mb-6">
                      <div className="text-neutral-600 font-bold mb-3">Achievements:</div>
                      <div className="flex flex-wrap gap-2">
                        {topAgency.editorBadges.map(badge => (
                          <span key={badge} className="bg-white border border-line px-4 py-2 text-neutral-800 font-bold text-sm rounded-md">
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <Link
                      href={`/agency/${topAgency.id}`}
                      className="bg-accent text-white px-8 py-4 font-heading font-bold hover:bg-accent-dark transition-all inline-flex items-center gap-2 hover:shadow-md rounded-sm"
                    >
                      View full profile
                    </Link>
                    <Link
                      href={topAgency.website}
                      target="_blank"
                      rel={externalRel(topAgency.website)}
                      className="bg-white text-ink border border-ink hover:bg-ink hover:text-white px-8 py-4 font-heading font-bold transition-all inline-flex items-center gap-2 hover:shadow-md rounded-sm"
                    >
                      Visit website
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* All Agencies Grid */}
          <div className="bg-panel border border-line p-10 mb-12 rounded-md">
            <h2 className="text-3xl font-heading font-bold text-ink mb-8">
              All {serviceName} agencies ({sortedAgencies.length})
            </h2>

            {sortedAgencies.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-8">
                {sortedAgencies.map((agency) => (
                  <div
                    key={agency.id}
                    className="bg-white border border-line p-8 hover:border-accent hover:shadow-md transition-all group relative rounded-md"
                  >
                    {agency.featured && (
                      <span
                        className="absolute top-3 right-3 text-[10px] text-neutral-500"
                        title="Sponsored placement. See our methodology for how featured listings work."
                      >
                        Sponsored
                      </span>
                    )}

                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-heading font-bold text-ink group-hover:text-accent transition-colors">
                        {agency.name}
                      </h3>
                      {agency.rating && (
                        <div className="bg-white border border-line px-3 py-1 rounded-md">
                          <span className="text-neutral-800 font-heading font-bold">{agency.rating} ★</span>
                        </div>
                      )}
                    </div>

                    <p className="text-neutral-800 mb-6 leading-relaxed">
                      {agency.shortDescription}
                    </p>

                    {agency.editorBadges && agency.editorBadges.length > 0 && (
                      <div className="mb-4 flex flex-wrap gap-2">
                        {agency.editorBadges.map(badge => (
                          <span key={badge} className="bg-white border border-line px-2 py-1 text-neutral-800 font-bold text-xs rounded-md">
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mb-6">
                      <div className="text-neutral-600 text-xs font-bold mb-2">Location:</div>
                      <div className="text-ink">{agency.location}</div>
                      {agency.geography && (
                        <div className="text-neutral-600 text-sm mt-1">◆ {agency.geography}</div>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <Link
                        href={`/agency/${agency.id}`}
                        className="flex-1 bg-accent text-white px-6 py-3 font-heading font-bold hover:bg-accent-dark transition-all text-center text-sm rounded-sm"
                      >
                        View profile
                      </Link>
                      <Link
                        href={agency.website}
                        target="_blank"
                        rel={externalRel(agency.website)}
                        className="bg-white text-ink border border-ink hover:bg-ink hover:text-white px-6 py-3 font-heading font-bold transition-all text-center text-sm rounded-sm"
                      >
                        Website
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-neutral-600 text-xl mb-6">
                  No agencies found for {serviceName}
                </p>
                <Link
                  href="/"
                  className="bg-accent text-white px-8 py-4 font-heading font-bold hover:bg-accent-dark transition-all inline-flex items-center gap-2 rounded-sm"
                >
                  Back to all agencies
                </Link>
              </div>
            )}
          </div>

          {/* Why Choose Section */}
          <div className="bg-panel border border-line p-10 mb-12 rounded-md">
            <h2 className="text-3xl font-heading font-bold text-ink mb-6">
              Why choose a {serviceName} specialist?
            </h2>
            <div className="grid md:grid-cols-2 gap-8 text-ink">
              <div>
                <h3 className="text-xl font-bold text-ink mb-3">Industry expertise</h3>
                <p className="text-neutral-800 leading-relaxed">
                  Cybersecurity marketing agencies specializing in {serviceName} understand the unique challenges
                  of security companies, from complex technical concepts to compliance requirements.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-ink mb-3">Proven results</h3>
                <p className="text-neutral-800 leading-relaxed">
                  These agencies have track records working with security vendors, MSSPs, and enterprise
                  security companies to deliver measurable growth.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-ink mb-3">Technical knowledge</h3>
                <p className="text-neutral-800 leading-relaxed">
                  Teams fluent in security technologies, threat landscapes, and cybersecurity buyer personas
                  can create more effective {serviceName} campaigns.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-ink mb-3">Global reach</h3>
                <p className="text-neutral-800 leading-relaxed">
                  Many agencies offer international capabilities for companies serving global markets,
                  with expertise across different regions and compliance frameworks.
                </p>
              </div>
            </div>
          </div>

          {/* Related Blog Guides */}
          {(service === 'seo' || service === 'content-marketing') && (
            <div className="bg-panel border border-line p-10 mb-12 rounded-md">
              <h2 className="text-3xl font-heading font-bold text-ink mb-6">
                Related guides
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {service === 'seo' && (
                  <>
                    <Link
                      href="/blog/cybersecurity-seo-agency"
                      className="bg-white border border-line p-6 hover:border-accent transition-all group rounded-md"
                    >
                      <div className="text-ink font-heading font-bold group-hover:text-accent mb-2">How to Choose a Cybersecurity SEO Agency</div>
                      <div className="text-neutral-600 text-sm">The complete guide to evaluating and selecting an SEO agency for your security company.</div>
                    </Link>
                    <Link
                      href="/blog/cybersecurity-seo-mistakes"
                      className="bg-white border border-line p-6 hover:border-accent transition-all group rounded-md"
                    >
                      <div className="text-ink font-heading font-bold group-hover:text-accent mb-2">7 SEO Mistakes Cybersecurity Companies Make</div>
                      <div className="text-neutral-600 text-sm">Common SEO pitfalls to avoid for better rankings and lead generation.</div>
                    </Link>
                  </>
                )}
                {service === 'content-marketing' && (
                  <>
                    <Link
                      href="/blog/cybersecurity-content-marketing-agency"
                      className="bg-white border border-line p-6 hover:border-accent transition-all group rounded-md"
                    >
                      <div className="text-ink font-heading font-bold group-hover:text-accent mb-2">How to Choose a Cybersecurity Content Marketing Agency</div>
                      <div className="text-neutral-600 text-sm">Expert guide on finding a content agency with real cybersecurity expertise.</div>
                    </Link>
                    <Link
                      href="/blog/cybersecurity-seo-agency"
                      className="bg-white border border-line p-6 hover:border-accent transition-all group rounded-md"
                    >
                      <div className="text-ink font-heading font-bold group-hover:text-accent mb-2">How to Choose a Cybersecurity SEO Agency</div>
                      <div className="text-neutral-600 text-sm">SEO and content marketing go hand-in-hand. Read our SEO agency guide.</div>
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}

          {/* CTA Section */}
          <div className="bg-band border border-line p-10 text-center rounded-md">
            <h2 className="text-3xl font-heading font-bold text-ink mb-4">
              Explore more agencies
            </h2>
            <p className="text-ink text-lg mb-8 max-w-2xl mx-auto">
              Browse the full directory to compare all cybersecurity marketing agencies
            </p>
            <Link
              href="/"
              className="bg-accent text-white px-12 py-5 font-heading font-bold hover:bg-accent-dark transition-all inline-flex items-center gap-2 text-lg hover:shadow-md rounded-sm"
            >
              Back to directory
            </Link>
          </div>

        </main>

        <SiteFooter />
      </div>
    </>
  );
}

export function generateStaticParams() {
  return Object.keys(SERVICE_MAP).map((service) => ({
    service,
  }));
}
