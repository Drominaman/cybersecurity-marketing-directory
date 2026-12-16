'use client';

import { useState, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import AgencyCard from '@/components/AgencyCard';
import { Agency } from '@/types/agency';

const MARKET_FILTERS = [
  { value: '', label: 'All markets', keywords: [] },
  { value: 'usa', label: 'USA', keywords: ['USA', 'United States', 'America', 'US', 'California', 'New York', 'San Diego', 'Irvine', 'Sacramento', 'NYC', 'NY', 'CA'] },
  { value: 'europe', label: 'Europe', keywords: ['Europe', 'European', 'EU', 'DACH', 'Germany', 'France', 'Netherlands', 'Switzerland'] },
  { value: 'uk', label: 'UK', keywords: ['UK', 'United Kingdom', 'London', 'Britain'] },
  { value: 'global', label: 'Global', keywords: ['Global'] },
];

interface AgencySearchProps {
  agencies: Agency[];
  allServices: string[];
}

function AgencySearchInner({ agencies, allServices }: AgencySearchProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedService, setSelectedService] = useState(searchParams.get('service') || '');
  const [selectedMarket, setSelectedMarket] = useState(searchParams.get('market') || '');

  const updateURL = useCallback((q: string, service: string, market: string) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (service) params.set('service', service);
    if (market) params.set('market', market);
    const queryString = params.toString();
    router.replace(queryString ? `?${queryString}` : window.location.pathname, { scroll: false });
  }, [router]);

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
    updateURL(value, selectedService, selectedMarket);
  }, [selectedService, selectedMarket, updateURL]);

  const handleServiceChange = useCallback((value: string) => {
    setSelectedService(value);
    updateURL(searchTerm, value, selectedMarket);
  }, [searchTerm, selectedMarket, updateURL]);

  const handleMarketChange = useCallback((value: string) => {
    setSelectedMarket(value);
    updateURL(searchTerm, selectedService, value);
  }, [searchTerm, selectedService, updateURL]);

  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedService('');
    setSelectedMarket('');
    updateURL('', '', '');
  }, [updateURL]);

  const filteredAgencies = agencies.filter(agency => {
    const matchesSearch = searchTerm === '' ||
      agency.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agency.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesService = selectedService === '' ||
      agency.services.includes(selectedService);

    let matchesMarket = true;
    if (selectedMarket !== '') {
      const marketFilter = MARKET_FILTERS.find(m => m.value === selectedMarket);
      if (marketFilter) {
        const locationMatch = marketFilter.keywords.some(keyword =>
          agency.location.toLowerCase().includes(keyword.toLowerCase())
        );
        const isGlobalRecommended = agency.geography?.startsWith('Global') && agency.recommended;
        matchesMarket = locationMatch || !!isGlobalRecommended;
      }
    }

    return matchesSearch && matchesService && matchesMarket;
  });

  const hasActiveFilters = searchTerm !== '' || selectedService !== '' || selectedMarket !== '';

  return (
    <>
      {/* Search and Filter */}
      <div className="mb-12 bg-panel border border-line p-4 sm:p-6 md:p-8 rounded-md">
        <h2 className="text-xl sm:text-2xl font-heading font-bold text-ink mb-6">
          Search directory
        </h2>
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          <div>
            <label htmlFor="search" className="block text-xs font-bold text-neutral-800 mb-2">
              Search database
            </label>
            <input
              id="search"
              type="text"
              placeholder="Search agencies..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink placeholder-neutral-400 rounded-md"
            />
          </div>
          <div>
            <label htmlFor="service" className="block text-xs font-bold text-neutral-800 mb-2">
              Filter by service
            </label>
            <select
              id="service"
              value={selectedService}
              onChange={(e) => handleServiceChange(e.target.value)}
              className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink text-base rounded-md"
            >
              <option value="">All services</option>
              {allServices.map(service => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="market" className="block text-xs font-bold text-neutral-800 mb-2">
              Filter by market
            </label>
            <select
              id="market"
              value={selectedMarket}
              onChange={(e) => handleMarketChange(e.target.value)}
              className="w-full px-4 py-3 border border-line focus:border-ink outline-none bg-white text-ink text-base rounded-md"
            >
              {MARKET_FILTERS.map(market => (
                <option key={market.value} value={market.value}>{market.label}</option>
              ))}
            </select>
          </div>
        </div>
        {hasActiveFilters && (
          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-ink font-bold animate-pulse">
              {filteredAgencies.length} RESULTS FOUND
            </div>
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 bg-white text-ink border border-ink hover:bg-ink hover:text-white font-semibold text-xs transition-colors rounded-sm"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Agency Grid (also includes the featured agency, in its normal alphabetical spot, tagged Sponsored) */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAgencies.map((agency) => (
          <AgencyCard key={agency.id} agency={agency} />
        ))}
      </div>

      {filteredAgencies.length === 0 && (
        <div className="text-center py-12 bg-panel border border-line rounded-md">
          <p className="text-ink text-lg font-heading font-bold animate-pulse">No matches found</p>
          <p className="text-neutral-800 text-sm mt-2">Try different search parameters</p>
        </div>
      )}
    </>
  );
}

export default function AgencySearch({ agencies, allServices }: AgencySearchProps) {
  return (
    <Suspense fallback={null}>
      <AgencySearchInner agencies={agencies} allServices={allServices} />
    </Suspense>
  );
}
