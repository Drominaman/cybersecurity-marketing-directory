import Link from 'next/link';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteNav />

      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          <div className="text-9xl font-heading font-bold text-black mb-6">
            404
          </div>
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-black mb-4">
            Page not found
          </h1>
          <p className="text-black mb-10">
            The page you asked for does not exist or has moved.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="bg-accent text-white px-8 py-4 font-heading font-bold hover:bg-accent-dark transition-all hover:shadow-md rounded-sm"
            >
              Directory home
            </Link>
            <Link
              href="/blog"
              className="bg-white text-black px-8 py-4 font-heading font-bold hover:bg-panel transition-all border border-line hover:shadow-md rounded-md"
            >
              Blog
            </Link>
            <Link
              href="/best-for/seo"
              className="bg-white text-black px-8 py-4 font-heading font-bold hover:bg-panel transition-all border border-line hover:shadow-md rounded-md"
            >
              Browse services
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
