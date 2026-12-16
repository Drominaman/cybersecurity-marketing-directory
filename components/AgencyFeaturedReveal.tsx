'use client';

import { useState } from 'react';
import { Agency } from '@/types/agency';
import AgencyFeaturedProfile from './AgencyFeaturedProfile';

/**
 * Featured agency teaser with a single "Read more" that drops the full profile
 * down inline (same mechanism as cybersectool's featured listing). The featured
 * agency also appears in its normal alphabetical spot in the grid below,
 * tagged "Sponsored" there - this teaser is an additional, disclosed placement,
 * not a substitute for its regular listing.
 */
export default function AgencyFeaturedReveal({ agency }: { agency: Agency }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-8">
      {open ? (
        <>
          <AgencyFeaturedProfile agency={agency} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-expanded={true}
            className="w-full mt-2 border border-accent text-accent px-3 py-2 font-semibold text-xs hover:bg-accent hover:text-white transition-colors rounded-sm"
          >
            Read less ▲
          </button>
        </>
      ) : (
        <div className="bg-panel border border-accent p-4 sm:p-5 rounded-md">
          <h2 className="text-ink font-heading font-bold text-lg mb-2">
            {agency.name}: Our Featured Cybersecurity Marketing Agency
          </h2>
          <p className="text-ink text-sm mb-3">{agency.shortDescription}</p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={false}
            className="border border-accent text-accent px-4 py-2 font-semibold text-xs hover:bg-accent hover:text-white transition-colors rounded-sm"
          >
            Read more ▼
          </button>
        </div>
      )}
    </div>
  );
}
