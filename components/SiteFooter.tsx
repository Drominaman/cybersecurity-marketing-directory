import Link from 'next/link';

const columns = [
  {
    title: 'Browse',
    links: [
      { href: '/', label: 'Directory' },
      { href: '/compare', label: 'Compare agencies' },
      { href: '/best-cybersecurity-marketing-agency', label: 'Best agency guide' },
      { href: '/blog', label: 'Blog' },
      { href: '/awards/2026', label: 'Agency of the Year 2026' },
    ],
  },
  {
    title: 'By service',
    links: [
      { href: '/best-for/seo', label: 'SEO' },
      { href: '/best-for/ai-visibility', label: 'AI Visibility' },
      { href: '/best-for/content-marketing', label: 'Content Marketing' },
      { href: '/best-for/pr-media-relations', label: 'PR & Media' },
    ],
  },
  {
    title: 'By region',
    links: [
      { href: '/location/usa', label: 'United States' },
      { href: '/location/europe', label: 'Europe' },
      { href: '/location/uk', label: 'United Kingdom' },
    ],
  },
  {
    title: 'About us',
    links: [
      { href: '/about', label: 'About' },
      { href: '/methodology', label: 'Methodology' },
      { href: '/submit-agency', label: 'Submit agency' },
      { href: '/contact', label: 'Contact' },
      { href: '/sitemap-html', label: 'Sitemap' },
      { href: '/feed.xml', label: 'RSS feed', plain: true },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-heading font-semibold text-sm text-white mb-3">{col.title}</h3>
              <ul className="space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {l.plain ? (
                      <a href={l.href} className="text-white/75 hover:text-accent transition-colors">{l.label}</a>
                    ) : (
                      <Link href={l.href} className="text-white/75 hover:text-accent transition-colors">{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/15 pt-6 flex flex-col md:flex-row md:items-start md:justify-between gap-4 text-xs text-white/70">
          <p className="max-w-md leading-relaxed">
            A directory of cybersecurity marketing agencies, with named clients, documented work and a published methodology. Run by the team behind Content Visit.
          </p>
          <p className="md:text-right">&copy; {new Date().getFullYear()} Cybersecurity Marketing Agencies</p>
        </div>
      </div>
    </footer>
  );
}
