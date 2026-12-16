import { Agency } from '@/types/agency';
import { getAgencyLogoUrl } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { externalRel } from '@/lib/external-rel';

const SERVICE_SLUGS: Record<string, string> = {
  'SEO': 'seo',
  'AI Visibility': 'ai-visibility',
  'Content Marketing': 'content-marketing',
  'PR & Media Relations': 'pr-media-relations',
  'Lead Generation': 'lead-generation',
  'Thought Leadership': 'thought-leadership',
  'Technical Content Strategy': 'technical-content-strategy',
  'PPC': 'ppc',
  'Social Media': 'social-media',
  'Brand Strategy': 'brand-strategy',
  'Website Development': 'website-development',
  'Digital Marketing': 'digital-marketing',
  'Video Marketing': 'video-marketing',
  'Podcast Marketing': 'podcast-marketing',
  'Demand Generation': 'demand-generation',
  'Sales Enablement': 'sales-enablement',
  'Marketing Analytics': 'marketing-analytics',
};

interface AgencyCardProps {
  agency: Agency;
}

export default function AgencyCard({ agency }: AgencyCardProps) {
  const badges = agency.editorBadges || [];
  const logoUrl = getAgencyLogoUrl(agency);

  return (
    <div className="bg-panel border border-line p-4 sm:p-6 hover:shadow-md transition-all relative rounded-md">
      {agency.featured && (
        <span
          className="absolute top-3 right-3 text-[10px] text-neutral-500"
          title="Sponsored placement. See our methodology for how featured listings work."
        >
          Sponsored
        </span>
      )}
      {logoUrl && (
        <div className="mb-3 flex items-center gap-3">
          <Image
            src={logoUrl}
            alt={`${agency.name} logo`}
            width={32}
            height={32}
            className="bg-white rounded-sm"
            unoptimized
          />
        </div>
      )}
      {badges.length > 0 && (
        <div className="mb-3">
          {badges.map((badge) => (
            <div
              key={badge}
              className="inline-block bg-white border border-line text-ink px-2 py-1 text-xs font-bold mr-1 mb-1 rounded-md"
            >
              {badge}
            </div>
          ))}
        </div>
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-heading font-bold text-ink mb-2">{agency.name}</h3>
          <p className="text-neutral-800 text-sm mb-3">{agency.shortDescription}</p>
        </div>
        {agency.rating && (
          <div className="border border-line bg-white px-3 py-2 ml-4 flex-shrink-0 rounded-md">
            <div className="text-lg font-heading font-bold text-ink">{agency.rating}</div>
            <div className="text-xs text-neutral-800 font-bold">Rating</div>
          </div>
        )}
      </div>

      <div className="space-y-2 mb-4 text-xs">
        {agency.location && (
          <div className="flex items-center gap-2 text-neutral-800">
            <span>{agency.location}</span>
          </div>
        )}

        {agency.teamSize && (
          <div className="flex items-center gap-2 text-neutral-800">
            <span>{agency.teamSize}</span>
          </div>
        )}

        {agency.yearFounded && (
          <div className="flex items-center gap-2 text-neutral-800">
            <span>Founded {agency.yearFounded}</span>
          </div>
        )}
      </div>

      {agency.notableClients && agency.notableClients.length > 0 && (
        <div className="mb-4">
          <div className="text-xs font-bold text-ink mb-2">Clients</div>
          <p className="text-neutral-800 text-xs leading-relaxed">
            {agency.notableClients.join(', ')}
          </p>
        </div>
      )}

      <div className="mb-4">
        <div className="text-xs font-bold text-ink mb-2">Services</div>
        <div className="flex flex-wrap gap-2">
          {agency.services.slice(0, 4).map((service) => {
            const slug = SERVICE_SLUGS[service];
            return slug ? (
              <Link
                key={service}
                href={`/best-for/${slug}`}
                className="bg-white border border-line text-ink px-2 py-1 text-xs font-medium hover:border-accent hover:text-accent transition-colors rounded-sm"
              >
                {service}
              </Link>
            ) : (
              <span key={service} className="bg-white border border-line text-ink px-2 py-1 text-xs font-medium rounded-sm">
                {service}
              </span>
            );
          })}
          {agency.services.length > 4 && (
            <Link
              href={`/agency/${agency.id}`}
              className="text-neutral-600 text-xs py-1 font-bold hover:text-accent transition-colors"
            >
              +{agency.services.length - 4}
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <Link
          href={`/agency/${agency.id}`}
          className="block w-full text-center bg-accent text-white px-3 py-3.5 font-heading font-bold hover:bg-accent-dark transition-colors text-xs sm:text-sm rounded-sm"
        >
          View profile
        </Link>
        <Link
          href={agency.website}
          target="_blank"
          rel={externalRel(agency.website)}
          className="block w-full text-center bg-white text-ink border border-ink hover:bg-ink hover:text-white px-3 py-3.5 font-heading font-bold transition-colors text-xs sm:text-sm rounded-sm"
        >
          Visit website
        </Link>
      </div>
    </div>
  );
}
