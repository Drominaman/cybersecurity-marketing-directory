import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { getAllPosts, getAllTags, slugify } from '@/lib/blog';
import BlogCard from '@/components/BlogCard';
import TldrSummary from '@/components/TldrSummary';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Cybersecurity Marketing Tips & Insights | Blog',
  description: 'Expert cybersecurity marketing tips, SEO strategies, AI visibility guides, and industry insights. Learn how to market your security company effectively.',
  openGraph: {
    title: 'Cybersecurity Marketing Tips & Insights | Blog',
    description: 'Expert cybersecurity marketing tips, SEO strategies, AI visibility guides, and industry insights.',
    type: 'website',
    url: 'https://cybersecuritymarketingagencies.com/blog',
    images: [
      {
        url: 'https://cybersecuritymarketingagencies.com/api/placeholder/blog-index/og-image?title=Cybersecurity%20Marketing%20Blog',
        width: 1200,
        height: 630,
        alt: 'Cybersecurity Marketing Tips & Insights',
      },
    ],
  },
  alternates: {
    canonical: 'https://cybersecuritymarketingagencies.com/blog',
    types: {
      'application/rss+xml': 'https://cybersecuritymarketingagencies.com/feed.xml',
    },
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Cybersecurity Marketing Tips & Insights',
    description: 'Expert cybersecurity marketing tips, SEO strategies, AI visibility guides, and industry insights.',
    url: 'https://cybersecuritymarketingagencies.com/blog',
    image: {
      '@type': 'ImageObject',
      url: 'https://cybersecuritymarketingagencies.com/api/placeholder/blog-index/og-image?title=Cybersecurity%20Marketing%20Blog',
      width: 1200,
      height: 630,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Cybersecurity Marketing Agencies',
      url: 'https://cybersecuritymarketingagencies.com',
    },
    blogPost: posts.map(post => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedDate,
      dateModified: post.updatedDate || post.publishedDate,
      image: post.coverImage || `https://cybersecuritymarketingagencies.com/api/placeholder/${post.slug}/og-image?title=${encodeURIComponent(post.title)}`,
      author: {
        '@type': 'Organization',
        name: post.author,
      },
      url: `https://cybersecuritymarketingagencies.com/blog/${post.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-white text-ink">
      <Script
        id="blog-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      <SiteNav />

      {/* Hero Section */}
      <section className="border-b border-line bg-band py-16 rounded-md">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-ink mb-6">
            Cybersecurity Marketing Tips
          </h1>
          <p className="text-xl text-neutral-800 max-w-3xl mx-auto mb-8">
            Expert insights on SEO, AI visibility, content marketing, and growth strategies for cybersecurity companies.
          </p>
          <div className="inline-block border border-line bg-white px-6 py-3 rounded-md">
            <span className="text-ink text-lg">
              {posts.length} articles
            </span>
          </div>
        </div>
      </section>

      {/* Tags Section */}
      {tags.length > 0 && (
        <section className="border-b border-line bg-panel py-6 rounded-md">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold text-ink">Topics:</span>
              {tags.map(tag => (
                <Link
                  key={tag}
                  href={`/blog/tag/${slugify(tag)}`}
                  className="bg-white border border-line text-neutral-800 px-3 py-1 text-xs font-bold hover:border-accent hover:border-accent transition-colors rounded-md"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <main className="max-w-7xl mx-auto px-4 py-12">

        <TldrSummary points={[
          `${posts.length} expert articles on cybersecurity marketing strategy.`,
          'Covers SEO, AI visibility, content marketing, PPC, and growth tactics for security companies.',
          'Written by cybersecurity marketing practitioners with real-world experience.',
        ]} />

        {posts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">📝</div>
            <h2 className="text-2xl font-heading font-bold text-ink mb-4">
              Coming Soon
            </h2>
            <p className="text-neutral-600 max-w-md mx-auto">
              We&apos;re working on expert cybersecurity marketing content. Check back soon for tips, guides, and industry insights.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map(post => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </main>

      {/* CTA Section */}
      <section className="border-t border-line bg-panel py-12 rounded-md">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-heading font-bold text-ink mb-4">
            Need Help With Your Cybersecurity Marketing?
          </h2>
          <p className="text-neutral-800 mb-6">
            Browse our directory to find the perfect agency for your security company.
          </p>
          <Link
            href="/"
            className="inline-block bg-accent text-white px-8 py-4 font-heading font-bold hover:bg-accent-dark transition-all hover:shadow-md rounded-sm"
          >
            Browse Agencies
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
