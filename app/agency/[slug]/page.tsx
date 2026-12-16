import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getAllAgencies } from '@/lib/agencies';
import { getAgencyLogoUrl } from '@/lib/utils';
import TldrSummary from '@/components/TldrSummary';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import type { Metadata } from 'next';
import { externalRel } from '@/lib/external-rel';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const agency = getAllAgencies().find(a => a.id === slug);

  if (!agency) {
    return {
      title: 'Agency Not Found',
    };
  }

  const badges = agency.editorBadges || [];
  const badgeText = badges.length > 0 ? ` - ${badges.join(', ')}` : '';

  return {
    title: `${agency.name} - Cybersecurity Marketing Agency${badgeText}`,
    description: `${agency.name} is a specialized cybersecurity marketing agency${badgeText}. ${agency.shortDescription} Compare with other cybersecurity marketing agencies.`,
    openGraph: {
      title: `${agency.name} - Cybersecurity Marketing Agency`,
      description: `${agency.shortDescription} Part of the cybersecurity marketing agencies directory.`,
      type: 'website',
      url: `https://cybersecuritymarketingagencies.com/agency/${slug}`,
    },
    alternates: {
      canonical: `https://cybersecuritymarketingagencies.com/agency/${slug}`,
    },
  };
}

export default async function AgencyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const agency = getAllAgencies().find(a => a.id === slug);

  if (!agency) {
    notFound();
  }

  // Get related agencies (same location or similar services)
  const relatedAgencies = getAllAgencies()
    .filter(a => a.id !== agency.id)
    .filter(a => {
      const sameLocation = a.location === agency.location;
      const similarServices = a.services.some(s => agency.services.includes(s));
      return sameLocation || similarServices;
    })
    .slice(0, 3);

  // Get badges for SEO markup
  const badges = agency.editorBadges || [];

  // Breadcrumb schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://cybersecuritymarketingagencies.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": agency.name,
        "item": `https://cybersecuritymarketingagencies.com/agency/${slug}`
      }
    ]
  };

  // Collect sameAs URLs for schema
  const sameAsUrls: string[] = [
    ...(agency.linkedinUrl ? [agency.linkedinUrl] : []),
    ...(agency.clutchUrl ? [agency.clutchUrl] : []),
    ...(agency.g2Url ? [agency.g2Url] : []),
    ...(agency.designRushUrl ? [agency.designRushUrl] : []),
  ];

  const logoUrl = getAgencyLogoUrl(agency);

  // Schema.org markup for the agency
  const agencySchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": agency.name,
    "url": agency.website,
    "description": agency.description,
    ...(sameAsUrls.length > 0 && { "sameAs": sameAsUrls }),
    "knowsAbout": [
      ...agency.services,
      ...(agency.specialties || []),
      ...(badges.length > 0 ? badges.map(badge => badge.replace('Best for ', '')) : []),
      "Cybersecurity Marketing"
    ],
    ...((badges.length > 0 || (agency.awards && agency.awards.length > 0)) && {
      "award": [
        ...badges,
        ...(agency.awards || []).map(a => `${a.name} ${a.year}${a.status === 'nominated' ? ' (Nominee)' : a.status === 'won' ? ' (Winner)' : ''}`)
      ]
    }),
    "makesOffer": agency.services.map(service => ({
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": service,
        "description": `${service} services for cybersecurity companies`
      }
    })),
    ...(agency.location && {
      "address": {
        "@type": "PostalAddress",
        "addressRegion": agency.location
      }
    })
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agencySchema) }}
      />

      <div className="min-h-screen bg-white">
        <SiteNav />

        {/* Header */}
        <header className="bg-band border-b border-line relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
            {/* Breadcrumbs */}
            <nav className="text-sm text-neutral-800 mb-4">
              <Link href="/" className="hover:text-accent">Home</Link>
              <span className="text-neutral-500 mx-2">/</span>
              <span className="text-ink">{agency.name}</span>
            </nav>

            <div className="flex items-start justify-between">
              <div>
                {agency.featured && (
                  <div className="mb-4">
                    <Link
                      href="/methodology#featured"
                      className="text-[10px] text-neutral-500 hover:text-accent transition-colors"
                      title="Sponsored placement. See our methodology for how featured listings work."
                    >
                      Sponsored
                    </Link>
                  </div>
                )}
                <div className="flex items-center gap-4 mb-4">
                  {logoUrl && (
                    <Image
                      src={logoUrl}
                      alt={`${agency.name} logo`}
                      width={48}
                      height={48}
                      className="bg-white rounded-sm"
                      unoptimized
                    />
                  )}
                  <h1 className="text-4xl md:text-6xl font-heading font-bold text-ink">
                    {agency.name}
                  </h1>
                </div>
                <p className="text-neutral-800 text-lg">
                  Cybersecurity marketing agency
                </p>
              </div>

              {agency.rating && (
                <div className="border border-line bg-white px-8 py-4 text-center rounded-md">
                  <div className="text-4xl font-heading font-bold text-ink">{agency.rating}</div>
                  <div className="text-xs text-neutral-800 font-bold">Rating</div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          <TldrSummary points={[
            `${agency.name} is a cybersecurity marketing agency${agency.location ? ` based in ${agency.location}` : ''}.`,
            `Services: ${agency.services.slice(0, 4).join(', ')}${agency.services.length > 4 ? ` +${agency.services.length - 4} more` : ''}.`,
            ...(badges.length > 0 ? [`Editor picks: ${badges.join(', ')}.`] : []),
            agency.shortDescription,
          ]} />

          {/* Quick Stats */}
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {agency.location && (
              <div className="bg-panel border border-line p-4 rounded-md">
                <div className="text-neutral-800 text-xs font-bold mb-1">Region</div>
                <div className="text-ink font-heading font-bold text-lg">{agency.location}</div>
              </div>
            )}
            {agency.minBudget && (
              <div className="bg-panel border border-line p-4 rounded-md">
                <div className="text-neutral-800 text-xs font-bold mb-1">Min budget</div>
                <div className="text-ink font-heading font-bold text-lg">{agency.minBudget}</div>
              </div>
            )}
            {agency.yearFounded && (
              <div className="bg-panel border border-line p-4 rounded-md">
                <div className="text-neutral-800 text-xs font-bold mb-1">Established</div>
                <div className="text-ink font-heading font-bold text-lg">{agency.yearFounded}</div>
              </div>
            )}
            {agency.teamSize && (
              <div className="bg-panel border border-line p-4 rounded-md">
                <div className="text-neutral-800 text-xs font-bold mb-1">Team size</div>
                <div className="text-ink font-heading font-bold text-lg">{agency.teamSize}</div>
              </div>
            )}
          </div>

          {/* Editor's Choice - Only for agencies with badges */}
          {badges.length > 0 && (
            <div className="bg-panel border border-line p-8 mb-12 rounded-md">
              <div className="flex items-start gap-4">
                <div className="text-4xl">⭐</div>
                <div>
                  <h2 className="text-2xl font-heading font-bold text-ink mb-4">
                    Editor&apos;s Choice
                  </h2>
                  <p className="text-ink text-lg mb-4">
                    We picked {agency.name} as best for:
                  </p>
                  <ul className="space-y-2 text-ink text-base">
                    {badges.map(badge => (
                      <li key={badge} className="flex items-center gap-3">
                        <span className="text-accent" aria-hidden="true">&#8226;</span>
                        <span><strong>{badge.replace('Best for ', '')}</strong></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Editor's Note - honest editorial context including weaknesses */}
          {agency.editorNotes && (
            <div className="bg-panel border border-line p-8 mb-12 rounded-md">
              <div className="flex items-start gap-4">
                <div className="text-4xl">📝</div>
                <div>
                  <h2 className="text-2xl font-heading font-bold text-ink mb-4">
                    Editor&apos;s Note
                  </h2>
                  <p className="text-ink text-base leading-relaxed">{agency.editorNotes}</p>
                </div>
              </div>
            </div>
          )}

          {/* Awards */}
          {agency.awards && agency.awards.length > 0 && (
            <div className="bg-panel border border-line p-8 mb-12 rounded-md">
              <div className="flex items-start gap-4">
                <div className="text-4xl">🏅</div>
                <div>
                  <h2 className="text-2xl font-heading font-bold text-ink mb-4">
                    Awards & Recognition
                  </h2>
                  <ul className="space-y-3">
                    {agency.awards.map((award, index) => (
                      <li key={index} className="flex items-center gap-3 text-ink">
                        <span className="text-accent" aria-hidden="true">&#8226;</span>
                        <span>
                          <strong>{award.name}</strong> ({award.year})
                          {award.status === 'nominated' && <span className="ml-2 bg-white border border-line px-2 py-0.5 text-xs font-bold rounded-md">Nominee</span>}
                          {award.status === 'finalist' && <span className="ml-2 bg-white border border-line px-2 py-0.5 text-xs font-bold rounded-md">Finalist</span>}
                          {award.status === 'won' && <span className="ml-2 bg-accent text-white px-2 py-0.5 text-xs font-bold rounded-sm">Winner</span>}
                          {award.url && (
                            <a href={award.url} target="_blank" rel={externalRel(award.url)} className="ml-2 text-neutral-600 hover:text-accent text-sm underline">
                              View
                            </a>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Overview */}
          <div className="bg-panel border border-line p-10 mb-12 rounded-md">
            <h2 className="text-3xl font-heading font-bold text-ink mb-6">
              Agency overview
            </h2>
            <p className="text-ink text-lg leading-relaxed mb-6">
              {agency.description}
            </p>
            <p className="text-neutral-800 text-base mb-4">
              {agency.name} is a specialized cybersecurity marketing agency that helps security companies
              grow their business through strategic marketing initiatives.
              {agency.location ? ` Based in ${agency.location}, they have` : ' They have'}{' '}
              {agency.yearFounded ? `been in business since ${agency.yearFounded}` : 'extensive experience'}
              {' '}working with cybersecurity vendors, MSSPs, and security service providers.
            </p>
            <p className="text-neutral-800 text-base">
              Want to see other options? Check the full{' '}
              <Link href="/" className="text-ink hover:text-accent font-bold underline">
                cybersecurity marketing agencies
              </Link>{' '}
              directory to compare {agency.name} with other agencies.
            </p>
          </div>

          {/* Strengths */}
          {agency.pros && agency.pros.length > 0 && (
            <div className="bg-panel border border-line p-10 mb-12 rounded-md">
              <h2 className="text-3xl font-heading font-bold text-ink mb-6">
                Strengths
              </h2>
              <ul className="space-y-3">
                {agency.pros.map((pro, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-green-700 mt-0.5 flex-shrink-0 text-accent" aria-hidden="true">&#8226;</span>
                    <span className="text-neutral-800">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Services */}
          <div className="bg-panel border border-line p-10 mb-12 rounded-md">
            <h2 className="text-3xl font-heading font-bold text-ink mb-6">
              Services
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold text-ink mb-4">Core Services</h3>
                <div className="space-y-2">
                  {agency.services.map((service) => (
                    <div key={service} className="flex items-center gap-3">
                      <span className="text-ink text-xl">✓</span>
                      <span className="text-ink font-semibold">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {agency.specialties && agency.specialties.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-ink mb-4">Specializations</h3>
                  <div className="flex flex-wrap gap-3">
                    {agency.specialties.map((specialty) => (
                      <span key={specialty} className="bg-white border border-line px-4 py-2 text-neutral-800 font-bold text-sm rounded-md">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Case Studies */}
          {/* Notable Clients (shown when the agency lists clients but no full case studies) */}
          {agency.notableClients && agency.notableClients.length > 0 && !(agency.caseStudies && agency.caseStudies.length > 0) && (
            <div className="bg-panel border border-line p-10 mb-12 rounded-md">
              <h2 className="text-3xl font-heading font-bold text-ink mb-6">
                Notable clients
              </h2>
              <div className="flex flex-wrap gap-3">
                {agency.notableClients.map((client) => (
                  <span key={client} className="bg-white border border-line px-4 py-2 text-ink font-bold rounded-md">
                    {client}
                  </span>
                ))}
              </div>
            </div>
          )}

          {agency.caseStudies && agency.caseStudies.length > 0 && (
            <div className="bg-panel border border-line p-10 mb-12 rounded-md">
              <h2 className="text-3xl font-heading font-bold text-ink mb-6">
                Proven results
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {agency.caseStudies.map((caseStudy, index) => (
                  <div key={index} className="bg-white border border-line p-6 rounded-md">
                    <div className="font-bold mb-2 text-ink text-lg">
                      🏆 {caseStudy.client}
                    </div>
                    <div className="text-ink font-heading font-bold text-xl mb-3">
                      +{caseStudy.results}
                    </div>
                    <p className="text-neutral-800 leading-relaxed">
                      {caseStudy.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Client Reviews */}
          {agency.reviews && agency.reviews.length > 0 && (
            <div className="bg-panel border border-line p-10 mb-12 rounded-md">
              <h2 className="text-3xl font-heading font-bold text-ink mb-4">
                Client reviews
              </h2>
              {(agency.clutchUrl || agency.designRushUrl || agency.g2Url || agency.reviewsPageUrl) && (
                <p className="text-neutral-800 text-sm mb-6">
                  Verified reviews on{' '}
                  {[
                    agency.clutchUrl && <a key="c" href={agency.clutchUrl} target="_blank" rel={externalRel(agency.clutchUrl)} className="text-ink underline hover:text-accent">Clutch</a>,
                    agency.designRushUrl && <a key="d" href={agency.designRushUrl} target="_blank" rel={externalRel(agency.designRushUrl)} className="text-ink underline hover:text-accent">DesignRush</a>,
                    agency.g2Url && <a key="g" href={agency.g2Url} target="_blank" rel={externalRel(agency.g2Url)} className="text-ink underline hover:text-accent">G2</a>,
                  ].filter(Boolean).map((el, i) => (
                    <span key={i}>{i > 0 && ' · '}{el}</span>
                  ))}.
                  {agency.reviewsPageUrl && (
                    <>
                      {' '}See the full collection on{' '}
                      <a href={agency.reviewsPageUrl} target="_blank" rel={externalRel(agency.reviewsPageUrl)} className="text-ink underline hover:text-accent">{agency.name}&apos;s own reviews page</a>.
                    </>
                  )}
                </p>
              )}
              <div className="grid md:grid-cols-2 gap-6">
                {agency.reviews.slice(0, 4).map((review, index) => (
                  <figure key={index} className="bg-white border border-line p-6 rounded-md">
                    {review.title && <h3 className="text-ink font-heading font-bold mb-2">{review.title}</h3>}
                    <blockquote className="text-ink leading-relaxed">&ldquo;{review.quote}&rdquo;</blockquote>
                    <figcaption className="text-neutral-800 text-sm mt-4">
                      {review.role}{review.company ? `, ${review.company}` : ''}
                      {review.source && (
                        <>
                          {' · '}
                          {review.sourceUrl ? (
                            <a href={review.sourceUrl} target="_blank" rel={externalRel(review.sourceUrl)} className="text-ink underline hover:text-accent">via {review.source}</a>
                          ) : (
                            <span>via {review.source}</span>
                          )}
                        </>
                      )}
                      {((review.body && review.body.length > 0) || (review.answers && review.answers.length > 0)) && (
                        <>
                          {' · '}
                          <Link href={`/agency/${slug}/reviews#review-${index + 1}`} className="text-ink underline hover:text-accent">full review</Link>
                        </>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div className="mt-6">
                <Link href={`/agency/${slug}/reviews`} className="text-ink font-bold underline hover:text-accent text-sm">
                  Read all {agency.name} reviews →
                </Link>
              </div>
            </div>
          )}

          {/* Client Types */}
          {agency.clientTypes && agency.clientTypes.length > 0 && (
            <div className="bg-panel border border-line p-10 mb-12 rounded-md">
              <h2 className="text-3xl font-heading font-bold text-ink mb-6">
                Target markets
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                {agency.clientTypes.map((type) => (
                  <div key={type} className="bg-white border border-line p-4 text-center rounded-md">
                    <div className="text-neutral-800 font-bold">{type}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* External Profiles */}
          {(agency.linkedinUrl || agency.clutchUrl || agency.g2Url || agency.designRushUrl) && (
            <div className="bg-panel border border-line p-10 mb-12 rounded-md">
              <h2 className="text-3xl font-heading font-bold text-ink mb-6">
                External profiles
              </h2>
              <div className="flex flex-wrap gap-4">
                {agency.linkedinUrl && (
                  <a
                    href={agency.linkedinUrl}
                    target="_blank"
                    rel={externalRel(agency.linkedinUrl)}
                    className="bg-white border border-line px-6 py-3 text-ink font-bold hover:border-accent transition-colors text-sm rounded-md"
                  >
                    LinkedIn →
                  </a>
                )}
                {agency.clutchUrl && (
                  <a
                    href={agency.clutchUrl}
                    target="_blank"
                    rel={externalRel(agency.clutchUrl)}
                    className="bg-white border border-line px-6 py-3 text-ink font-bold hover:border-accent transition-colors text-sm rounded-md"
                  >
                    Clutch →
                  </a>
                )}
                {agency.g2Url && (
                  <a
                    href={agency.g2Url}
                    target="_blank"
                    rel={externalRel(agency.g2Url)}
                    className="bg-white border border-line px-6 py-3 text-ink font-bold hover:border-accent transition-colors text-sm rounded-md"
                  >
                    G2 Reviews →
                  </a>
                )}
                {agency.designRushUrl && (
                  <a
                    href={agency.designRushUrl}
                    target="_blank"
                    rel={externalRel(agency.designRushUrl)}
                    className="bg-white border border-line px-6 py-3 text-ink font-bold hover:border-accent transition-colors text-sm rounded-md"
                  >
                    DesignRush →
                  </a>
                )}
              </div>
            </div>
          )}

          {/* CTA Section */}
          <div className="bg-band border border-line p-10 mb-12 text-center rounded-md">
            <h2 className="text-3xl font-heading font-bold text-ink mb-4">
              Ready to start?
            </h2>
            <p className="text-ink text-lg mb-8">
              Visit {agency.name} to learn more about their cybersecurity marketing services
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href={agency.website}
                target="_blank"
                rel={externalRel(agency.website)}
                className="bg-accent text-white px-12 py-5 font-heading font-bold hover:bg-accent-dark transition-all inline-flex items-center gap-2 text-lg hover:shadow-md rounded-sm"
              >
                Visit website
              </Link>
              <Link
                href="/"
                className="bg-accent text-white px-12 py-5 font-heading font-bold hover:bg-accent-dark transition-all inline-flex items-center gap-2 text-lg hover:shadow-md rounded-sm"
              >
                Back to directory
              </Link>
            </div>
          </div>

          {/* Related Agencies */}
          {relatedAgencies.length > 0 && (
            <div className="bg-panel border border-line p-10 rounded-md">
              <h2 className="text-3xl font-heading font-bold text-ink mb-6">
                Similar agencies
              </h2>
              <p className="text-neutral-800 mb-8">
                Other{' '}
                <Link href="/" className="text-ink hover:text-accent font-bold underline">
                  cybersecurity marketing agencies
                </Link>{' '}
                with similar services or location:
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedAgencies.map((related) => (
                  <Link
                    key={related.id}
                    href={`/agency/${related.id}`}
                    className="bg-white border border-line p-6 hover:border-accent hover:shadow-md transition-all group rounded-md"
                  >
                    <h3 className="text-xl font-heading font-bold text-ink mb-2 group-hover:text-accent">
                      {related.name}
                    </h3>
                    <p className="text-neutral-800 text-sm mb-3">{related.shortDescription}</p>
                    <div className="text-neutral-800 font-bold text-sm">
                      {related.location}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </main>

        <SiteFooter />
      </div>
    </>
  );
}

export function generateStaticParams() {
  return getAllAgencies().map((agency) => ({
    slug: agency.id,
  }));
}
