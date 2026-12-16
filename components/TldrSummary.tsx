import type { ReactNode } from 'react';

interface TldrSummaryProps {
  // Plain text, or JSX when a point needs a link.
  points: ReactNode[];
}

export default function TldrSummary({ points }: TldrSummaryProps) {
  return (
    <div className="tldr-summary bg-panel rounded-md p-6 sm:p-8 mb-10">
      <h2 className="text-lg font-semibold text-ink mb-4">TL;DR</h2>
      <ul className="space-y-2.5">
        {points.map((point, i) => (
          <li key={i} className="text-neutral-800 flex items-start gap-3 text-[15px] leading-relaxed">
            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
