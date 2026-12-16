'use client';

import { useState } from 'react';
import Link from 'next/link';

const links = [
  { href: '/', label: 'Directory' },
  { href: '/compare', label: 'Compare' },
  { href: '/best-cybersecurity-marketing-agency', label: 'Best agency' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
];

export default function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 group" aria-label="Cybersecurity Marketing Agencies home">
          <span className="grid grid-cols-2 gap-0.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-white" />
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span className="w-2.5 h-2.5 rounded-full bg-white" />
          </span>
          <span className="font-heading font-bold leading-tight text-[15px] sm:text-base">
            Cybersecurity Marketing
            <span className="block text-[11px] font-medium tracking-[0.3em] text-white/70 uppercase">Agencies</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-7 text-sm">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="font-medium text-white hover:text-accent transition-colors">
              {label}
            </Link>
          ))}
          <Link
            href="/submit-agency"
            className="bg-accent hover:bg-accent-dark text-white font-semibold px-5 py-2.5 rounded-sm transition-colors"
          >
            Submit agency
          </Link>
        </div>

        {/* Hamburger button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-xl px-2 py-1 hover:text-accent transition-colors"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/15 bg-ink px-4 pb-5">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm font-medium text-white hover:text-accent transition-colors border-b border-white/15"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/submit-agency"
            onClick={() => setMenuOpen(false)}
            className="mt-4 block text-center bg-accent hover:bg-accent-dark text-white font-semibold px-5 py-3 rounded-sm transition-colors"
          >
            Submit agency
          </Link>
        </div>
      )}
    </nav>
  );
}
