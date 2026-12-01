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
      <div className="min-h-screen bg-black">
        <SiteNav />

        {/* Hero Header */}
        <header className="bg-gray-950 border-b-8 border-white relative">
          <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 4px)'}}></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-black text-white tracking-wider mb-4">
              CYBERSECURITY MARKETING AGENCIES 2026
            </h1>
            <div className="flex items-center gap-4 text-white font-mono">
              <span>&#9632;</span>
              <p className="text-base md:text-lg">
                The ultimate directory of specialized cybersecurity marketing agencies
              </p>
            </div>
            <div className="mt-8">
              <a
                href="#agency-search"
                className="inline-block border-4 border-white px-6 py-3 text-white font-mono uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
              >
                &#9632; Find an agency &rarr;
              </a>
            </div>
            <p className="mt-8 text-white text-xs font-mono uppercase tracking-wider">Last updated: June 2026</p>
            <p className="mt-2 text-white text-xs">
              All listed agencies are assessed for cybersecurity industry expertise and documented client work to provide a vetted selection.
              {featuredAgency && (
                <>
                  {' '}
                  <Link href="/methodology#featured" className="underline hover:text-gray-300">Certain placements may be paid.</Link>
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
              className="text-white underline hover:text-gray-300"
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
            <div key={label} className="bg-gray-900 border-4 border-white p-4 text-center">
              <div className="text-3xl sm:text-4xl font-black text-white">{value}</div>
              <div className="text-gray-400 text-xs font-mono uppercase tracking-wider mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Client Island: Search/Filter + Agency Grid */}
        <section id="agency-search">
          <AgencySearch agencies={allAgencies} allServices={allServices} />
        </section>

        {/* Best Agency CTA */}
        <div className="mt-20 mb-12 bg-gray-900 border-4 border-white p-8 shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-black text-white mb-3 uppercase tracking-wider">
                &#9733; WHO IS THE BEST CYBERSECURITY MARKETING AGENCY?
              </h2>
              <p className="text-white text-base">
                Read our comprehensive guide comparing the top agencies for AI Visibility, SEO, and content marketing
              </p>
            </div>
            <Link
              href="/best-cybersecurity-marketing-agency"
              className="bg-white text-black px-8 py-4 font-black uppercase tracking-wider border-4 border-gray-200 hover:bg-gray-200 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] whitespace-nowrap"
            >
              VIEW GUIDE →
            </Link>
          </div>
        </div>

        {/* Trending Now (live, from this site's own page-view beacon) */}
        <TrendingSection agencyNamesById={agencyNamesById} postTitlesBySlug={postTitlesBySlug} />

        {/* Recently Verified */}
        {recentlyVerified.length > 0 && (
          <div className="bg-gray-900 border-4 border-white p-10 mt-20">
            <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-wider">
              &#9632; Recently Verified
            </h2>
            <p className="text-gray-300 mb-8">
              The most recently fact-checked profiles in the directory. See our <Link href="/methodology" className="underline hover:text-gray-300">methodology</Link> for how verification works.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {recentlyVerified.map((agency) => (
                <Link
                  key={agency.id}
                  href={`/agency/${agency.id}`}
                  className="flex items-center justify-between gap-3 bg-black border-2 border-white/20 px-4 py-3 hover:bg-gray-800 transition-colors group"
                >
                  <span className="text-white text-sm font-bold group-hover:text-gray-300 truncate">{agency.name}</span>
                  <span className="text-gray-400 text-xs font-mono whitespace-nowrap">{agency.lastVerified}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Introduction Section - Keyword Rich */}
        <div className="mb-12 bg-gray-900 border-4 border-white p-8">
          <h2 className="text-3xl font-black text-white mb-6 uppercase tracking-wider">
            &#9632; Find the Best Cybersecurity Marketing Agencies
          </h2>
          <div className="text-white space-y-4 text-lg leading-relaxed">
            <p>
              This is a directory of cybersecurity marketing agencies for 2026. Whether you&apos;re looking for a cybersecurity marketing company, firm, or full-service agency, we&apos;ve got you covered. The cybersecurity market is projected to reach{' '}
              <a href="https://cybersecurityventures.com/cybersecurity-market-report/" target="_blank" rel={externalRel("https://cybersecurityventures.com/cybersecurity-market-report/")} className="underline hover:text-gray-300">over $10 trillion in annual cybercrime costs</a> according to Cybersecurity Ventures, making effective cybersecurity marketing services critical for security vendors. If you run a cybersecurity startup, MSSP, or enterprise security vendor, you need a marketing partner who gets your space.
            </p>
            <p>
              Marketing security products is hard. You&apos;re dealing with complex tech, long sales cycles, and technical buyers. Every cyber security marketing agency in this directory has been vetted through{' '}
              <a href="https://clutch.co/agencies/digital-marketing/cybersecurity" target="_blank" rel={externalRel("https://clutch.co/agencies/digital-marketing/cybersecurity")} className="underline hover:text-gray-300">third-party review platforms like Clutch</a>,{' '}
              <a href="https://www.linkedin.com/" target="_blank" rel={externalRel("https://www.linkedin.com/")} className="underline hover:text-gray-300">LinkedIn company profiles</a>, and documented client results.
            </p>
            <p className="text-white font-bold">
              &#9632; Browse the directory above and find the right partner for your security company.
            </p>
          </div>
        </div>

        {/* Comparison Table */}
        {allAgencies.length > 0 && (
          <div className="mt-20">
            <h2 className="text-3xl font-black text-white mb-4 uppercase tracking-wider">
              &#9632; STATS COMPARISON
            </h2>
            <p className="text-white mb-4 font-mono">
              COMPARE ALL AGENCIES SIDE-BY-SIDE
            </p>
            <p className="text-gray-300 mb-10">
              Compare all cybersecurity marketing agencies side-by-side.
            </p>
            <ComparisonTable agencies={allAgencies} />
          </div>
        )}

        {/* SEO Content Section */}
        <div className="mt-20 prose prose-lg max-w-none">
          <div className="bg-gray-900 border-4 border-white p-10">
            <h2 className="text-3xl font-black text-white mb-6 uppercase tracking-wider">
              &#9632; How to Choose the Best Cybersecurity Marketing Agencies
            </h2>
            <div className="text-white space-y-6 text-base">
              <p>
                Picking the right cybersecurity marketing agency matters. Whether you call it a cybersecurity marketing company, a cyber security marketing firm, or a marketing services provider - the key is finding a partner with real security industry experience. The sales cycles are long, the products are technical, and you need someone who&apos;s worked in this space before. Here&apos;s what to look for:
              </p>

              <h3 className="text-xl font-black text-white mt-8 mb-4 uppercase tracking-wider border-b-2 border-white pb-2">
                → WHAT TO LOOK FOR
              </h3>

              <ul className="space-y-3 list-none pl-0">
                <li className="text-gray-300">
                  <strong className="text-white">&#9632; Industry Experience:</strong> Agencies with proven cybersecurity marketing experience.
                  They must understand technical specs, compliance requirements, and buyer personas.
                </li>
                <li className="text-gray-300">
                  <strong className="text-white">&#9632; Service Range:</strong> Verify they offer the capabilities you need:
                  SEO, content, PPC, PR, or full-service programmes.
                </li>
                <li className="text-gray-300">
                  <strong className="text-white">&#9632; Track Record:</strong> Review their results with other security companies.
                  Look for concrete outcomes: lead volume, traffic growth, pipeline impact.
                </li>
                <li className="text-gray-300">
                  <strong className="text-white">&#9632; Technical Depth:</strong> Must translate complex security concepts into messages
                  that resonate with both technical and business buyers.
                </li>
                <li className="text-gray-300">
                  <strong className="text-white">&#9632; Budget Fit:</strong> Different agencies serve different company stages.
                  Match their pricing and engagement model to your budget and growth goals.
                </li>
              </ul>

              <h3 className="text-xl font-black text-white mt-8 mb-4 uppercase tracking-wider border-b-2 border-white pb-2">
                → CORE SERVICES TO EXPECT
              </h3>

              <ul className="space-y-2 list-none pl-0 border-l-4 border-white pl-6">
                <li className="text-gray-300">&#9632; <Link href="/blog/cybersecurity-seo-agency" className="underline hover:text-gray-400">Search Engine Optimization (SEO)</Link> for security keywords</li>
                <li className="text-gray-300">&#9632; <Link href="/blog/cybersecurity-content-marketing-agency" className="underline hover:text-gray-400">Content marketing</Link> and thought leadership programmes</li>
                <li className="text-gray-300">&#9632; Pay-per-click (PPC) advertising on Google and LinkedIn</li>
                <li className="text-gray-300">&#9632; Public relations and media campaigns</li>
                <li className="text-gray-300">&#9632; Account-based marketing (ABM) for enterprise accounts</li>
                <li className="text-gray-300">&#9632; Social media management</li>
                <li className="text-gray-300">&#9632; Website design and development</li>
                <li className="text-gray-300">&#9632; Marketing automation and lead nurture</li>
              </ul>

              <p className="mt-8 text-white font-semibold border-t-2 border-white pt-6">
                <span className="text-white">&#9632;</span> Every agency here has worked with security companies. Compare them, check their case studies, and pick the one that fits your budget and needs.
              </p>
            </div>
          </div>
        </div>

        {/* Service Links for SEO */}
        <div className="bg-gray-900 border-4 border-white p-10 mt-20">
          <h2 className="text-3xl font-black text-white mb-8 uppercase tracking-wider">
            &#9632; BROWSE BY SERVICE
          </h2>
          <p className="text-gray-300 mb-6">
            Find the best cybersecurity marketing agency for your specific needs.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { href: '/best-for/seo', label: 'BEST FOR SEO', desc: 'Search engine optimization experts', service: 'SEO' },
              { href: '/best-for/ai-visibility', label: 'BEST FOR AI VISIBILITY', desc: 'AI search and GEO specialists', service: 'AI Visibility' },
              { href: '/best-for/content-marketing', label: 'BEST FOR CONTENT', desc: 'Content marketing specialists', service: 'Content Marketing' },
              { href: '/best-for/pr-media-relations', label: 'BEST FOR PR', desc: 'Media relations and PR experts', service: 'PR & Media Relations' },
              { href: '/best-for/lead-generation', label: 'BEST FOR LEAD GEN', desc: 'Demand generation specialists', service: 'Lead Generation' },
              { href: '/best-for/ppc', label: 'BEST FOR PPC', desc: 'Paid advertising experts', service: 'PPC' },
            ].map(({ href, label, desc, service }) => {
              const count = serviceCounts.find(s => s.service === service)?.count ?? 0;
              return (
                <Link
                  key={href}
                  href={href}
                  className="bg-black border-2 border-white/20 p-4 hover:bg-gray-800 transition-all hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-white font-black text-lg group-hover:text-gray-300">
                      &#9632; {label}
                    </div>
                    <div className="text-gray-500 text-xs font-mono whitespace-nowrap">{count} agencies</div>
                  </div>
                  <div className="text-gray-400 text-sm mt-1">{desc}</div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Location Links for GEO SEO */}
        <div className="bg-gray-900 border-4 border-white p-10 mt-20">
          <h2 className="text-3xl font-black text-white mb-8 uppercase tracking-wider">
            &#9632; BROWSE BY REGION
          </h2>
          <p className="text-gray-300 mb-6">
            Filter by region if you want an agency that knows your local market.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <Link
              href="/location/usa"
              className="bg-black border-2 border-white/20 p-4 text-center hover:bg-gray-800 transition-all hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] group"
            >
              <div className="text-white font-black text-lg group-hover:text-gray-300">
                &#9632; UNITED STATES
              </div>
              <div className="text-gray-400 text-sm mt-1">View US agencies</div>
            </Link>

            <Link
              href="/location/europe"
              className="bg-black border-2 border-white/20 p-4 text-center hover:bg-gray-800 transition-all hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] group"
            >
              <div className="text-white font-black text-lg group-hover:text-gray-300">
                &#9632; EUROPE
              </div>
              <div className="text-gray-400 text-sm mt-1">View European agencies</div>
            </Link>

            <Link
              href="/location/uk"
              className="bg-black border-2 border-white/20 p-4 text-center hover:bg-gray-800 transition-all hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] group"
            >
              <div className="text-white font-black text-lg group-hover:text-gray-300">
                &#9632; UNITED KINGDOM
              </div>
              <div className="text-gray-400 text-sm mt-1">View UK agencies</div>
            </Link>
          </div>
        </div>

        {/* Audience/Niche Links */}
        <div className="bg-gray-900 border-4 border-white p-10 mt-20">
          <h2 className="text-3xl font-black text-white mb-8 uppercase tracking-wider">
            &#9632; BROWSE BY AUDIENCE
          </h2>
          <p className="text-gray-300 mb-6">
            Find the right cybersecurity marketing agency for your company type.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <Link
              href="/best-for-audience/startups"
              className="bg-black border-2 border-white/20 p-4 text-center hover:bg-gray-800 transition-all hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] group"
            >
              <div className="text-white font-black text-lg group-hover:text-gray-300">
                &#9632; STARTUPS
              </div>
              <div className="text-gray-400 text-sm mt-1">Agencies for early-stage cyber companies</div>
            </Link>

            <Link
              href="/best-for-audience/enterprise"
              className="bg-black border-2 border-white/20 p-4 text-center hover:bg-gray-800 transition-all hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] group"
            >
              <div className="text-white font-black text-lg group-hover:text-gray-300">
                &#9632; ENTERPRISE
              </div>
              <div className="text-gray-400 text-sm mt-1">Agencies for Fortune 500 security vendors</div>
            </Link>

            <Link
              href="/best-for-audience/mssp"
              className="bg-black border-2 border-white/20 p-4 text-center hover:bg-gray-800 transition-all hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] group"
            >
              <div className="text-white font-black text-lg group-hover:text-gray-300">
                &#9632; MSSPs
              </div>
              <div className="text-gray-400 text-sm mt-1">Agencies for managed security providers</div>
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
