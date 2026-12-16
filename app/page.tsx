import AgencySearch from '@/components/AgencySearch';
import AgencyFeaturedReveal from '@/components/AgencyFeaturedReveal';
import ComparisonTable from '@/components/ComparisonTable';
import TrendingSection from '@/components/TrendingSection';
import FAQ, { homepageFaqs } from '@/components/FAQ';
import TldrSummary from '@/components/TldrSummary';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import Link from 'next/link';
import { getAllAgenciesFeaturedFirst } from '@/lib/agencies';
import { getAllPosts } from '@/lib/blog';
import { faqSchema } from '@/lib/seo';
import { externalRel } from '@/lib/external-rel';

export default function Home() {
  const allAgencies = getAllAgenciesFeaturedFirst();
  const featuredAgency = allAgencies.find(a => a.featured);
  const posts = getAllPosts();

  const allServices = Array.from(
    new Set(allAgencies.flatMap(a => a.services))
  ).sort();

  const agencyNamesById = Object.fromEntries(allAgencies.map(a => [a.id, a.name]));
  const postTitlesBySlug = Object.fromEntries(posts.map(p => [p.slug, p.title]));

  const recentlyVerified = [...allAgencies]
    .filter(a => a.lastVerified)
    .sort((a, b) => (b.lastVerified! > a.lastVerified! ? 1 : -1))
    .slice(0, 6);

  const serviceCounts = allServices.map(service => ({
    service,
    count: allAgencies.filter(a => a.services.includes(service)).length,
  }));

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Cybersecurity Marketing Agencies Directory",
    "description": "The ultimate directory of specialized cybersecurity marketing agencies offering SEO, AI Visibility, content marketing, PPC, PR, and demand generation services for security companies.",
    "numberOfItems": allAgencies.length,
    "itemListElement": allAgencies.map((agency, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Organization",
        "name": agency.name,
        "description": agency.description,
        "url": agency.website
      }
    }))
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Cybersecurity Marketing Agencies",
    "url": "https://cybersecuritymarketingagencies.com",
    "description": "The ultimate directory of specialized cybersecurity marketing agencies. Find the best cybersecurity marketing agencies for AI Visibility, SEO, content marketing, and PR.",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", ".tldr-summary"]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(homepageFaqs)) }}
      />
      <div className="min-h-screen bg-white">
        <SiteNav />

        {/* Hero Header */}
        <header className="bg-white border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
            <p className="text-accent text-sm font-medium uppercase tracking-wider mb-3">The 2026 directory</p>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-bold text-ink mb-5 max-w-4xl leading-tight">
              Cybersecurity Marketing Agencies 2026
            </h1>
            <p className="text-lg md:text-xl text-neutral-800 max-w-2xl">
              The ultimate directory of specialized cybersecurity marketing agencies
            </p>
            <div className="mt-8">
              <a
                href="#agency-search"
                className="inline-block bg-accent hover:bg-accent-dark text-white font-semibold px-7 py-3.5 rounded-sm transition-colors"
              >
                Find an agency
              </a>
            </div>
            <p className="mt-10 text-neutral-500 text-xs">Last updated: June 2026</p>
            <p className="mt-1 text-neutral-500 text-xs max-w-3xl">
              All listed agencies are assessed for cybersecurity industry expertise and documented client work to provide a vetted selection.
              {featuredAgency && (
                <>
                  {' '}
                  <Link href="/methodology#featured" className="underline hover:text-accent">Certain placements may be paid.</Link>
                </>
              )}
            </p>

            {/* Featured agency: Read more drops the full profile down inline */}
            {featuredAgency && (
              <div className="mt-6">
                <AgencyFeaturedReveal agency={featuredAgency} />
              </div>
            )}
          </div>
        </header>

      {/* Main Content */}
      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <TldrSummary points={[
          <>
            {allAgencies.length} vetted cybersecurity marketing agencies compared for 2026. Among them is
            Content Visit, a{' '}
            <a
              href="https://www.contentvisit.com/"
              target="_blank"
              rel={externalRel('https://www.contentvisit.com/')}
              className="text-ink underline hover:text-accent"
            >
              cybersecurity marketing agency
            </a>{' '}
            founded in 2018 that works only with security companies on SEO, content and AI visibility.
          </>,
          `Other agencies listed alphabetically (not ranked): ${allAgencies.filter(a => a.name !== 'Content Visit').map(a => a.name).sort((a, b) => a.localeCompare(b)).join(', ')}.`,
          'Filter by service (SEO, AI Visibility, PPC, PR) or location (US, UK, Europe).',
          'Every agency reviewed on domain expertise, documented results, and service breadth.',
          'We do not rank or recommend agencies. Compare on documented results and verified profiles.',
        ]} />

        {/* Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Agencies', value: allAgencies.length },
            { label: 'Services', value: allServices.length },
            { label: 'Guides', value: posts.length },
            { label: 'Regions', value: 3 },
          ].map(({ label, value }) => (
            <div key={label} className="bg-panel border border-line p-4 text-center rounded-md">
              <div className="text-3xl sm:text-4xl font-heading font-bold text-ink">{value}</div>
              <div className="text-neutral-600 text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Client Island: Search/Filter + Agency Grid */}
        <section id="agency-search">
          <AgencySearch agencies={allAgencies} allServices={allServices} />
        </section>

        {/* Best Agency CTA */}
        <div className="mt-20 mb-12 bg-panel border border-line p-8 rounded-md">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-heading font-bold text-ink mb-3">
                Who is the best cybersecurity marketing agency?
              </h2>
              <p className="text-ink text-base">
                Read our comprehensive guide comparing the top agencies for AI Visibility, SEO, and content marketing
              </p>
            </div>
            <Link
              href="/best-cybersecurity-marketing-agency"
              className="bg-accent text-white px-8 py-4 font-heading font-bold hover:bg-accent-dark transition-all hover:shadow-md whitespace-nowrap rounded-sm"
            >
              View guide →
            </Link>
          </div>
        </div>

        {/* Trending Now (live, from this site's own page-view beacon) */}
        <TrendingSection agencyNamesById={agencyNamesById} postTitlesBySlug={postTitlesBySlug} />

        {/* Recently Verified */}
        {recentlyVerified.length > 0 && (
          <div className="bg-panel border border-line p-10 mt-20 rounded-md">
            <h2 className="text-3xl font-heading font-bold text-ink mb-2">
              Recently Verified
            </h2>
            <p className="text-neutral-800 mb-8">
              The most recently fact-checked profiles in the directory. See our <Link href="/methodology" className="underline hover:text-accent">methodology</Link> for how verification works.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {recentlyVerified.map((agency) => (
                <Link
                  key={agency.id}
                  href={`/agency/${agency.id}`}
                  className="flex items-center justify-between gap-3 bg-white border border-line px-4 py-3 hover:border-accent transition-colors group rounded-md"
                >
                  <span className="text-ink text-sm font-bold group-hover:text-accent truncate">{agency.name}</span>
                  <span className="text-neutral-600 text-xs whitespace-nowrap">{agency.lastVerified}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Introduction Section - Keyword Rich */}
        <div className="mb-12 bg-panel border border-line p-8 rounded-md">
          <h2 className="text-3xl font-heading font-bold text-ink mb-6">
            Find the Best Cybersecurity Marketing Agencies
          </h2>
          <div className="text-ink space-y-4 text-lg leading-relaxed">
            <p>
              This is a directory of cybersecurity marketing agencies for 2026. Whether you&apos;re looking for a cybersecurity marketing company, firm, or full-service agency, we&apos;ve got you covered. The cybersecurity market is projected to reach{' '}
              <a href="https://cybersecurityventures.com/cybersecurity-market-report/" target="_blank" rel={externalRel("https://cybersecurityventures.com/cybersecurity-market-report/")} className="underline hover:text-accent">over $10 trillion in annual cybercrime costs</a> according to Cybersecurity Ventures, making effective cybersecurity marketing services critical for security vendors. If you run a cybersecurity startup, MSSP, or enterprise security vendor, you need a marketing partner who gets your space.
            </p>
            <p>
              Marketing security products is hard. You&apos;re dealing with complex tech, long sales cycles, and technical buyers. Every cyber security marketing agency in this directory has been vetted through{' '}
              <a href="https://clutch.co/agencies/digital-marketing/cybersecurity" target="_blank" rel={externalRel("https://clutch.co/agencies/digital-marketing/cybersecurity")} className="underline hover:text-accent">third-party review platforms like Clutch</a>,{' '}
              <a href="https://www.linkedin.com/" target="_blank" rel={externalRel("https://www.linkedin.com/")} className="underline hover:text-accent">LinkedIn company profiles</a>, and documented client results.
            </p>
            <p className="text-ink font-bold">
              Browse the directory above and find the right partner for your security company.
            </p>
          </div>
        </div>

        {/* Comparison Table */}
        {allAgencies.length > 0 && (
          <div className="mt-20">
            <h2 className="text-3xl font-heading font-bold text-ink mb-4">
              Stats comparison
            </h2>
            <p className="text-ink mb-4">
              Compare all agencies side-by-side
            </p>
            <p className="text-neutral-800 mb-10">
              Compare all cybersecurity marketing agencies side-by-side.
            </p>
            <ComparisonTable agencies={allAgencies} />
          </div>
        )}

        {/* SEO Content Section */}
        <div className="mt-20 prose prose-lg max-w-none">
          <div className="bg-panel border border-line p-10 rounded-md">
            <h2 className="text-3xl font-heading font-bold text-ink mb-6">
              How to Choose the Best Cybersecurity Marketing Agencies
            </h2>
            <div className="text-ink space-y-6 text-base">
              <p>
                Picking the right cybersecurity marketing agency matters. Whether you call it a cybersecurity marketing company, a cyber security marketing firm, or a marketing services provider - the key is finding a partner with real security industry experience. The sales cycles are long, the products are technical, and you need someone who&apos;s worked in this space before. Here&apos;s what to look for:
              </p>

              <h3 className="text-xl font-heading font-bold text-ink mt-8 mb-4 border-b border-line pb-2">
                What to look for
              </h3>

              <ul className="space-y-3 list-none pl-0">
                <li className="text-neutral-800">
                  <strong className="text-ink">Industry Experience:</strong> Agencies with proven cybersecurity marketing experience.
                  They must understand technical specs, compliance requirements, and buyer personas.
                </li>
                <li className="text-neutral-800">
                  <strong className="text-ink">Service Range:</strong> Verify they offer the capabilities you need:
                  SEO, content, PPC, PR, or full-service programmes.
                </li>
                <li className="text-neutral-800">
                  <strong className="text-ink">Track Record:</strong> Review their results with other security companies.
                  Look for concrete outcomes: lead volume, traffic growth, pipeline impact.
                </li>
                <li className="text-neutral-800">
                  <strong className="text-ink">Technical Depth:</strong> Must translate complex security concepts into messages
                  that resonate with both technical and business buyers.
                </li>
                <li className="text-neutral-800">
                  <strong className="text-ink">Budget Fit:</strong> Different agencies serve different company stages.
                  Match their pricing and engagement model to your budget and growth goals.
                </li>
              </ul>

              <h3 className="text-xl font-heading font-bold text-ink mt-8 mb-4 border-b border-line pb-2">
                Core services to expect
              </h3>

              <ul className="space-y-2 list-none pl-0 border-l-4 border-line pl-6">
                <li className="text-neutral-800"><Link href="/blog/cybersecurity-seo-agency" className="underline hover:text-accent">Search Engine Optimization (SEO)</Link> for security keywords</li>
                <li className="text-neutral-800"><Link href="/blog/cybersecurity-content-marketing-agency" className="underline hover:text-accent">Content marketing</Link> and thought leadership programmes</li>
                <li className="text-neutral-800">Pay-per-click (PPC) advertising on Google and LinkedIn</li>
                <li className="text-neutral-800">Public relations and media campaigns</li>
                <li className="text-neutral-800">Account-based marketing (ABM) for enterprise accounts</li>
                <li className="text-neutral-800">Social media management</li>
                <li className="text-neutral-800">Website design and development</li>
                <li className="text-neutral-800">Marketing automation and lead nurture</li>
              </ul>

              <p className="mt-8 text-ink font-semibold border-t border-line pt-6">
                <span className="text-accent" aria-hidden="true">&#8226;</span> Every agency here has worked with security companies. Compare them, check their case studies, and pick the one that fits your budget and needs.
              </p>
            </div>
          </div>
        </div>

        {/* Service Links for SEO */}
        <div className="bg-panel border border-line p-10 mt-20 rounded-md">
          <h2 className="text-3xl font-heading font-bold text-ink mb-8">
            Browse by service
          </h2>
          <p className="text-neutral-800 mb-6">
            Find the best cybersecurity marketing agency for your specific needs.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { href: '/best-for/seo', label: 'Best for SEO', desc: 'Search engine optimization experts', service: 'SEO' },
              { href: '/best-for/ai-visibility', label: 'Best for AI Visibility', desc: 'AI search and GEO specialists', service: 'AI Visibility' },
              { href: '/best-for/content-marketing', label: 'Best for content', desc: 'Content marketing specialists', service: 'Content Marketing' },
              { href: '/best-for/pr-media-relations', label: 'Best for PR', desc: 'Media relations and PR experts', service: 'PR & Media Relations' },
              { href: '/best-for/lead-generation', label: 'Best for lead gen', desc: 'Demand generation specialists', service: 'Lead Generation' },
              { href: '/best-for/ppc', label: 'Best for PPC', desc: 'Paid advertising experts', service: 'PPC' },
            ].map(({ href, label, desc, service }) => {
              const count = serviceCounts.find(s => s.service === service)?.count ?? 0;
              return (
                <Link
                  key={href}
                  href={href}
                  className="bg-white border border-line p-4 hover:border-accent transition-all hover:shadow-md group rounded-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-ink font-heading font-bold text-lg group-hover:text-accent">
                      {label}
                    </div>
                    <div className="text-neutral-500 text-xs whitespace-nowrap">{count} agencies</div>
                  </div>
                  <div className="text-neutral-600 text-sm mt-1">{desc}</div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Location Links for GEO SEO */}
        <div className="bg-panel border border-line p-10 mt-20 rounded-md">
          <h2 className="text-3xl font-heading font-bold text-ink mb-8">
            Browse by region
          </h2>
          <p className="text-neutral-800 mb-6">
            Filter by region if you want an agency that knows your local market.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <Link
              href="/location/usa"
              className="bg-white border border-line p-4 text-center hover:border-accent transition-all hover:shadow-md group rounded-md"
            >
              <div className="text-ink font-heading font-bold text-lg group-hover:text-accent">
                United States
              </div>
              <div className="text-neutral-600 text-sm mt-1">View US agencies</div>
            </Link>

            <Link
              href="/location/europe"
              className="bg-white border border-line p-4 text-center hover:border-accent transition-all hover:shadow-md group rounded-md"
            >
              <div className="text-ink font-heading font-bold text-lg group-hover:text-accent">
                Europe
              </div>
              <div className="text-neutral-600 text-sm mt-1">View European agencies</div>
            </Link>

            <Link
              href="/location/uk"
              className="bg-white border border-line p-4 text-center hover:border-accent transition-all hover:shadow-md group rounded-md"
            >
              <div className="text-ink font-heading font-bold text-lg group-hover:text-accent">
                United Kingdom
              </div>
              <div className="text-neutral-600 text-sm mt-1">View UK agencies</div>
            </Link>
          </div>
        </div>

        {/* Audience/Niche Links */}
        <div className="bg-panel border border-line p-10 mt-20 rounded-md">
          <h2 className="text-3xl font-heading font-bold text-ink mb-8">
            Browse by audience
          </h2>
          <p className="text-neutral-800 mb-6">
            Find the right cybersecurity marketing agency for your company type.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <Link
              href="/best-for-audience/startups"
              className="bg-white border border-line p-4 text-center hover:border-accent transition-all hover:shadow-md group rounded-md"
            >
              <div className="text-ink font-heading font-bold text-lg group-hover:text-accent">
                Startups
              </div>
              <div className="text-neutral-600 text-sm mt-1">Agencies for early-stage cyber companies</div>
            </Link>

            <Link
              href="/best-for-audience/enterprise"
              className="bg-white border border-line p-4 text-center hover:border-accent transition-all hover:shadow-md group rounded-md"
            >
              <div className="text-ink font-heading font-bold text-lg group-hover:text-accent">
                Enterprise
              </div>
              <div className="text-neutral-600 text-sm mt-1">Agencies for Fortune 500 security vendors</div>
            </Link>

            <Link
              href="/best-for-audience/mssp"
              className="bg-white border border-line p-4 text-center hover:border-accent transition-all hover:shadow-md group rounded-md"
            >
              <div className="text-ink font-heading font-bold text-lg group-hover:text-accent">
                MSSPs
              </div>
              <div className="text-neutral-600 text-sm mt-1">Agencies for managed security providers</div>
            </Link>
          </div>
        </div>

        {/* FAQ Section */}
        <FAQ />
      </main>

        <SiteFooter />
      </div>
    </>
  );
}
