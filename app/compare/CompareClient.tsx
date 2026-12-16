'use client';

import { Agency } from '@/types/agency';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';
import { externalRel } from '@/lib/external-rel';

interface CompareClientProps {
  agencies: Agency[];
}

export default function CompareClient({ agencies }: CompareClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectorOpen, setSelectorOpen] = useState(false);

  const selectedIds = useMemo(() => {
    const param = searchParams.get('agencies');
    if (!param) return [] as string[];
    return param
      .split(',')
      .map((id) => id.trim())
      .filter((id) => agencies.some((a) => a.id === id));
  }, [searchParams, agencies]);

  const selectedAgencies = useMemo(() => {
    return selectedIds
      .map((id) => agencies.find((a) => a.id === id))
      .filter(Boolean) as Agency[];
  }, [selectedIds, agencies]);

  const updateSelection = useCallback(
    (newIds: string[]) => {
      const params = new URLSearchParams();
      if (newIds.length > 0) {
        params.set('agencies', newIds.join(','));
      }
      const query = params.toString();
      router.replace(`/compare${query ? `?${query}` : ''}`, { scroll: false });
    },
    [router]
  );

  const toggleAgency = useCallback(
    (id: string) => {
      if (selectedIds.includes(id)) {
        updateSelection(selectedIds.filter((sid) => sid !== id));
      } else if (selectedIds.length < 3) {
        updateSelection([...selectedIds, id]);
      }
    },
    [selectedIds, updateSelection]
  );

  const clearAll = useCallback(() => {
    updateSelection([]);
  }, [updateSelection]);

  return (
    <div>
      {/* Agency Selector */}
      <div className="bg-panel border border-line p-6 mb-10 rounded-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl font-heading font-bold text-ink">
              Select agencies to compare
            </h2>
            <p className="text-neutral-600 text-sm mt-1">
              {selectedIds.length}/3 selected
            </p>
          </div>
          <div className="flex gap-3">
            {selectedIds.length > 0 && (
              <button
                onClick={clearAll}
                className="bg-white text-ink px-4 py-2 font-heading font-bold border border-line hover:border-accent hover:border-accent transition-all text-sm rounded-md"
              >
                Clear all
              </button>
            )}
            <button
              onClick={() => setSelectorOpen(!selectorOpen)}
              className="bg-accent text-white px-6 py-2 font-heading font-bold hover:bg-accent-dark transition-all hover:shadow-md text-sm rounded-sm"
            >
              {selectorOpen ? 'Hide list' : 'Choose agencies'}
            </button>
          </div>
        </div>

        {/* Selected agency pills */}
        {selectedIds.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedAgencies.map((agency) => (
              <span
                key={agency.id}
                className="inline-flex items-center gap-2 bg-accent text-white px-3 py-1 font-bold text-sm rounded-sm"
              >
                {agency.name}
                <button
                  onClick={() => toggleAgency(agency.id)}
                  className="hover:text-red-600 font-heading font-bold"
                  aria-label={`Remove ${agency.name}`}
                >
                  X
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Agency checklist */}
        {selectorOpen && (
          <div className="border-t border-line pt-4 mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto">
              {agencies.map((agency) => {
                const isSelected = selectedIds.includes(agency.id);
                const isDisabled = !isSelected && selectedIds.length >= 3;
                return (
                  <label
                    key={agency.id}
                    className={`flex items-center gap-3 p-3 border cursor-pointer transition-all ${
 isSelected
 ? 'border-line bg-white'
 : isDisabled
 ? 'border-line bg-band opacity-40 cursor-not-allowed'
 : 'border-line bg-white hover:border-accent hover:border-accent'
 } rounded-md`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      disabled={isDisabled}
                      onChange={() => toggleAgency(agency.id)}
                      className="sr-only"
                    />
                    <span
                      className={`w-5 h-5 border flex items-center justify-center flex-shrink-0 ${
 isSelected ? 'border-line bg-white' : 'border-line'
 } rounded-md`}
                    >
                      {isSelected && (
                        <span className="text-ink font-heading font-bold text-xs">&#10003;</span>
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="text-ink font-bold text-sm truncate">
                        {agency.name}
                      </div>
                      <div className="text-neutral-500 text-xs truncate">
                        {agency.location}
                        {agency.rating ? ` | ${agency.rating}/5` : ''}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Empty State */}
      {selectedAgencies.length === 0 && (
        <div className="bg-panel border border-line p-12 text-center rounded-md">
          <div className="text-4xl text-ink mb-4"></div>
          <h3 className="text-2xl font-heading font-bold text-ink mb-4">
            No agencies selected
          </h3>
          <p className="text-neutral-600 mb-6 max-w-md mx-auto">
            Select 2-3 agencies above to see a side-by-side comparison of their services,
            ratings, specialties, and more.
          </p>
          <button
            onClick={() => setSelectorOpen(true)}
            className="bg-accent text-white px-8 py-4 font-heading font-bold hover:bg-accent-dark transition-all hover:shadow-md rounded-sm"
          >
            Choose agencies to compare
          </button>
        </div>
      )}

      {/* Comparison Table */}
      {selectedAgencies.length > 0 && (
        <div className="bg-panel border border-line overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Header */}
              <thead className="bg-white border-b border-line rounded-md">
                <tr>
                  <th className="px-6 py-5 text-left text-sm font-heading font-bold text-ink sticky left-0 bg-white z-10 min-w-[140px]">
                    Attribute
                  </th>
                  {selectedAgencies.map((agency) => (
                    <th
                      key={agency.id}
                      className="px-6 py-5 text-center min-w-[220px]"
                    >
                      <div className="font-heading font-bold text-ink text-lg">
                        {agency.name}
                      </div>
                      {agency.rating && (
                        <div className="text-sm text-neutral-800 mt-1">
                          {agency.rating}/5
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-line">
                {/* Location */}
                <tr className="hover:border-accent transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-ink sticky left-0 bg-panel rounded-md">
                    Location
                  </td>
                  {selectedAgencies.map((agency) => (
                    <td
                      key={agency.id}
                      className="px-6 py-4 text-sm text-neutral-800 text-center"
                    >
                      {agency.location || '-'}
                    </td>
                  ))}
                </tr>

                {/* Min Budget */}
                <tr className="hover:border-accent transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-ink sticky left-0 bg-panel rounded-md">
                    Min Budget
                  </td>
                  {selectedAgencies.map((agency) => (
                    <td
                      key={agency.id}
                      className="px-6 py-4 text-sm text-neutral-800 text-center"
                    >
                      {agency.minBudget || 'Contact for quote'}
                    </td>
                  ))}
                </tr>

                {/* Year Founded */}
                <tr className="hover:border-accent transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-ink sticky left-0 bg-panel rounded-md">
                    Year Founded
                  </td>
                  {selectedAgencies.map((agency) => (
                    <td
                      key={agency.id}
                      className="px-6 py-4 text-sm text-neutral-800 text-center"
                    >
                      {agency.yearFounded || '-'}
                    </td>
                  ))}
                </tr>

                {/* Team Size */}
                <tr className="hover:border-accent transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-ink sticky left-0 bg-panel rounded-md">
                    Team Size
                  </td>
                  {selectedAgencies.map((agency) => (
                    <td
                      key={agency.id}
                      className="px-6 py-4 text-sm text-neutral-800 text-center"
                    >
                      {agency.teamSize || '-'}
                    </td>
                  ))}
                </tr>

                {/* Editor Badges */}
                <tr className="hover:border-accent transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-ink sticky left-0 bg-panel rounded-md">
                    Editor Badges
                  </td>
                  {selectedAgencies.map((agency) => {
                    const badges = agency.editorBadges || [];
                    return (
                      <td
                        key={agency.id}
                        className="px-6 py-4 text-center"
                      >
                        {badges.length > 0 ? (
                          <div className="flex flex-wrap gap-1 justify-center">
                            {badges.map((badge) => (
                              <span
                                key={badge}
                                className="bg-accent text-white px-2 py-1 text-xs font-heading font-bold rounded-sm"
                              >
                                {badge}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-neutral-500">-</span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                {/* Services */}
                <tr className="hover:border-accent transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-ink sticky left-0 bg-panel rounded-md">
                    Services
                  </td>
                  {selectedAgencies.map((agency) => (
                    <td key={agency.id} className="px-6 py-4 text-sm text-neutral-800">
                      <ul className="text-left space-y-1">
                        {agency.services.map((service) => (
                          <li key={service} className="flex items-start">
                            <span className="text-ink mr-2">&#10003;</span>
                            {service}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Specialties */}
                <tr className="hover:border-accent transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-ink sticky left-0 bg-panel rounded-md">
                    Specialties
                  </td>
                  {selectedAgencies.map((agency) => (
                    <td key={agency.id} className="px-6 py-4">
                      {agency.specialties && agency.specialties.length > 0 ? (
                        <div className="flex flex-wrap gap-1 justify-center">
                          {agency.specialties.map((specialty) => (
                            <span
                              key={specialty}
                              className="bg-white border border-line text-neutral-800 px-2 py-1 text-xs font-bold rounded-md"
                            >
                              {specialty}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-neutral-500 text-center block">-</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Website + View Profile */}
                <tr className="bg-white">
                  <td className="px-6 py-5 text-sm font-bold text-ink sticky left-0 bg-white">
                    Links
                  </td>
                  {selectedAgencies.map((agency) => (
                    <td key={agency.id} className="px-6 py-5 text-center">
                      <div className="flex flex-col gap-2 items-center">
                        <Link
                          href={`/agency/${agency.id}`}
                          className="inline-block bg-accent text-white px-6 py-2 text-sm font-heading font-bold hover:bg-accent-dark transition-colors hover:shadow-md rounded-sm"
                        >
                          View profile
                        </Link>
                        <Link
                          href={agency.website}
                          target="_blank"
                          rel={externalRel(agency.website)}
                          className="text-neutral-600 hover:text-accent text-xs underline transition-colors"
                        >
                          {agency.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                        </Link>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Helpful tips */}
      {selectedAgencies.length === 1 && (
        <div className="mt-6 bg-panel border border-line p-4 text-center rounded-md">
          <p className="text-neutral-600 text-sm">
            TIP: Select at least one more agency to see a side-by-side comparison.
          </p>
        </div>
      )}
    </div>
  );
}
