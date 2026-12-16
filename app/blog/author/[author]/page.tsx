import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllAuthors, getPostsByAuthor, slugify } from '@/lib/blog';
import BlogCard from '@/components/BlogCard';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

interface Props {
  params: Promise<{ author: string }>;
}

export async function generateStaticParams() {
  const authors = getAllAuthors();
  return authors.map((author) => ({ author: author.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { author: authorSlug } = await params;
  const authors = getAllAuthors();
  const author = authors.find((a) => a.slug === authorSlug);

  if (!author) {
    return {
      title: 'Author Not Found',
    };
  }

  const title = `Articles by ${author.name} | Cybersecurity Marketing Blog`;
  const description = `Browse all ${author.postCount} ${author.postCount === 1 ? 'article' : 'articles'} by ${author.name} on cybersecurity marketing, SEO, AI visibility, and growth strategies.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://cybersecuritymarketingagencies.com/blog/author/${authorSlug}`,
      images: [
        {
          url: `https://cybersecuritymarketingagencies.com/api/placeholder/author-${authorSlug}/og-image?title=${encodeURIComponent(`Articles by ${author.name}`)}`,
          width: 1200,
          height: 630,
          alt: `Articles by ${author.name}`,
        },
      ],
    },
    alternates: {
      canonical: `https://cybersecuritymarketingagencies.com/blog/author/${authorSlug}`,
    },
  };
}

export default async function AuthorPage({ params }: Props) {
  const { author: authorSlug } = await params;
  const authors = getAllAuthors();
  const author = authors.find((a) => a.slug === authorSlug);

  if (!author) {
    notFound();
  }

  const posts = getPostsByAuthor(authorSlug);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://cybersecuritymarketingagencies.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://cybersecuritymarketingagencies.com/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: author.name,
        item: `https://cybersecuritymarketingagencies.com/blog/author/${authorSlug}`,
      },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Articles by ${author.name}`,
    description: `All articles written by ${author.name} on cybersecurity marketing.`,
    url: `https://cybersecuritymarketingagencies.com/blog/author/${authorSlug}`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: posts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedDate,
          author: {
            '@type': 'Organization',
            name: author.name,
          },
          url: `https://cybersecuritymarketingagencies.com/blog/${post.slug}`,
        },
      })),
    },
  };

  return (
    <div className="min-h-screen bg-white text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <SiteNav />

      {/* Breadcrumb */}
      <div className="bg-panel border-b border-line">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/" className="text-ink hover:text-accent transition-colors">
              Home
            </Link>
            <span className="text-accent" aria-hidden="true">&#8226;</span>
            <Link href="/blog" className="text-ink hover:text-accent transition-colors">
              Blog
            </Link>
            <span className="text-accent" aria-hidden="true">&#8226;</span>
            <span className="text-neutral-600">{author.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="border-b border-line bg-band py-16 rounded-md">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-block border border-line bg-white px-6 py-3 mb-6 rounded-md">
            <span className="text-ink text-sm">
              Author
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-ink mb-6">
            {author.name}
          </h1>
          {author.bio && (
            <p className="text-xl text-neutral-800 max-w-3xl mx-auto mb-8">
              {author.bio}
            </p>
          )}
          <div className="inline-block border border-line bg-white px-6 py-3 rounded-md">
            <span className="text-ink text-lg">
              {author.postCount} {author.postCount === 1 ? 'article' : 'articles'} published
            </span>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {posts.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-heading font-bold text-ink mb-4">
              No Articles Yet
            </h2>
            <p className="text-neutral-600 max-w-md mx-auto">
              This author hasn&apos;t published any articles yet. Check back soon.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-block bg-accent text-white px-8 py-4 font-heading font-bold hover:bg-accent-dark transition-all hover:shadow-md rounded-sm"
          >
            ◄ All Articles
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
