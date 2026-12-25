import { Agency } from '@/types/agency';
import { getAgencyLogoUrl } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { externalRel } from '@/lib/external-rel';

interface ComparisonTableProps {
  agencies: Agency[];
}

function SectionHeader({ label, colSpan }: { label: string; colSpan: number }) {
  return (
    <tr className="bg-white border-t border-line rounded-md">
      <td
        colSpan={colSpan}
        className="px-3 md:px-6 py-2 text-xs text-black"
      >
        {label}
      </td>
    </tr>
  );
}

export default function ComparisonTable({ agencies }: ComparisonTableProps) {
  if (agencies.length === 0) {
    return null;
  }

  const colCount = agencies.length + 1;

  return (
    <div className="bg-panel border border-line overflow-hidden">
      <div className="overflow-x-auto" role="region" aria-label="Agencies compared" tabIndex={0}>
        <table className="w-full">
          <thead className="bg-white border-b border-line sticky top-0 z-20 rounded-md">
            <tr>
              <th className="px-3 md:px-6 py-4 text-left text-sm font-heading font-bold text-black sticky left-0 bg-white z-10">
                Agency
              </th>
              {agencies.map((agency) => {
                const logoUrl = getAgencyLogoUrl(agency);
                return (
                  <th key={agency.id} className="px-3 md:px-6 py-4 text-center min-w-[150px] md:min-w-[200px]">
                    {logoUrl && (
                      <div className="flex justify-center mb-2">
                        <Image
                          src={logoUrl}
                          alt={`${agency.name} logo`}
                          width={28}
                          height={28}
                          className="bg-white rounded-sm"
                          unoptimized
                        />
                      </div>
                    )}
                    <div className="font-heading font-bold text-black">{agency.name}</div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {/* ── OVERVIEW ── */}
            <SectionHeader label="Overview" colSpan={colCount} />

            {/* Location */}
            <tr className="hover:border-accent">
              <td className="px-3 md:px-6 py-4 text-sm font-bold text-black sticky left-0 bg-panel z-10 rounded-md">
                Location
              </td>
              {agencies.map((agency) => (
                <td key={agency.id} className="px-3 md:px-6 py-4 text-sm text-black text-center">
                  {agency.location || '-'}
                </td>
              ))}
            </tr>

            {/* Geography */}
            <tr className="hover:border-accent">
              <td className="px-3 md:px-6 py-4 text-sm font-bold text-black sticky left-0 bg-panel z-10 rounded-md">
                Geography
              </td>
              {agencies.map((agency) => (
                <td key={agency.id} className="px-3 md:px-6 py-4 text-sm text-black text-center">
                  {agency.geography || '-'}
                </td>
              ))}
            </tr>

            {/* Min Budget */}
            <tr className="hover:border-accent">
              <td className="px-3 md:px-6 py-4 text-sm font-bold text-black sticky left-0 bg-panel z-10 rounded-md">
                Min Budget
              </td>
              {agencies.map((agency) => (
                <td key={agency.id} className="px-3 md:px-6 py-4 text-sm text-center">
                  <span className="text-black">{agency.minBudget || 'Contact for quote'}</span>
                </td>
              ))}
            </tr>

            {/* Pros */}
            {agencies.some(a => a.pros && a.pros.length > 0) && (
              <tr className="hover:border-accent">
                <td className="px-3 md:px-6 py-4 text-sm font-bold text-black sticky left-0 bg-panel z-10 rounded-md">
                  Strengths
                </td>
                {agencies.map((agency) => (
                  <td key={agency.id} className="px-3 md:px-6 py-4 text-sm text-black">
                    {agency.pros && agency.pros.length > 0 ? (
                      <ul className="text-left space-y-1">
                        {agency.pros.slice(0, 2).map((pro, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-black mr-2">+</span>
                            {pro}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      '-'
                    )}
                  </td>
                ))}
              </tr>
            )}

            {/* Cons */}
            {agencies.some(a => a.cons && a.cons.length > 0) && (
              <tr className="hover:border-accent">
                <td className="px-3 md:px-6 py-4 text-sm font-bold text-black sticky left-0 bg-panel z-10 rounded-md">
                  Limitations
                </td>
                {agencies.map((agency) => (
                  <td key={agency.id} className="px-3 md:px-6 py-4 text-sm text-black">
                    {agency.cons && agency.cons.length > 0 ? (
                      <ul className="text-left space-y-1">
                        {agency.cons.slice(0, 2).map((con, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-black mr-2">−</span>
                            {con}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      '-'
                    )}
                  </td>
                ))}
              </tr>
            )}

            {/* ── CAPABILITIES ── */}
            <SectionHeader label="Capabilities" colSpan={colCount} />

            {/* Services */}
            <tr className="hover:border-accent">
              <td className="px-3 md:px-6 py-4 text-sm font-bold text-black sticky left-0 bg-panel z-10 rounded-md">
                Services
              </td>
              {agencies.map((agency) => (
                <td key={agency.id} className="px-3 md:px-6 py-4 text-sm text-black">
                  <ul className="text-left space-y-1">
                    {agency.services.slice(0, 5).map((service) => (
                      <li key={service} className="flex items-start">
                        <span className="text-black mr-2">✓</span>
                        {service}
                      </li>
                    ))}
                    {agency.services.length > 5 && (
                      <li className="text-black italic">+{agency.services.length - 5} more</li>
                    )}
                  </ul>
                </td>
              ))}
            </tr>

            {/* Client Types */}
            <tr className="hover:border-accent">
              <td className="px-3 md:px-6 py-4 text-sm font-bold text-black sticky left-0 bg-panel z-10 rounded-md">
                Client Types
              </td>
              {agencies.map((agency) => (
                <td key={agency.id} className="px-3 md:px-6 py-4 text-sm text-black">
                  {agency.clientTypes && agency.clientTypes.length > 0 ? (
                    <div className="flex flex-wrap gap-1 justify-center">
                      {agency.clientTypes.map((type) => (
                        <span
                          key={type}
                          className="bg-white border border-line text-black px-2 py-1 text-xs font-bold rounded-md"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-center block">-</span>
                  )}
                </td>
              ))}
            </tr>

            {/* Specialties */}
            {agencies.some(a => a.specialties && a.specialties.length > 0) && (
              <tr className="hover:border-accent">
                <td className="px-3 md:px-6 py-4 text-sm font-bold text-black sticky left-0 bg-panel z-10 rounded-md">
                  Specialties
                </td>
                {agencies.map((agency) => (
                  <td key={agency.id} className="px-3 md:px-6 py-4 text-sm text-black">
                    {agency.specialties && agency.specialties.length > 0 ? (
                      <div className="flex flex-wrap gap-1 justify-center">
                        {agency.specialties.map((specialty) => (
                          <span
                            key={specialty}
                            className="bg-white border border-line text-black px-2 py-1 text-xs font-bold rounded-md"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    ) : (
                      '-'
                    )}
                  </td>
                ))}
              </tr>
            )}

            {/* Website CTA */}
            <tr className="bg-white">
              <td className="px-3 md:px-6 py-4 text-sm font-bold text-black sticky left-0 bg-white z-10">
                Website
              </td>
              {agencies.map((agency) => (
                <td key={agency.id} className="px-3 md:px-6 py-4 text-center">
                  <Link
                    href={agency.website}
                    target="_blank"
                    rel={externalRel(agency.website)}
                    className="inline-block bg-accent text-white px-3 md:px-6 py-2 text-sm font-heading font-bold hover:bg-accent-dark transition-colors rounded-sm"
                  >
                    Visit Website
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
