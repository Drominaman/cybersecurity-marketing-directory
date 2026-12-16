import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { getPostsByTag, getAllTags, slugify } from '@/lib/blog';
import BlogCard from '@/components/BlogCard';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map(tag => ({ tag: slugify(tag) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const posts = getPostsByTag(tag);

  if (posts.length === 0) {
    return {
      title: 'Tag Not Found',
    };
  }

  const tagName = posts[0]?.tags.find(t => slugify(t) === tag) || tag;
  const title = `${tagName} Articles | Cybersecurity Marketing Blog`;
  const description = `Browse all ${posts.length} articles about ${tagName} in our cybersecurity marketing blog. Expert insights on SEO, content marketing, and growth strategies.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://cybersecuritymarketingagencies.com/blog/tag/${tag}`,
      images: [
        {
          url: `https://cybersecuritymarketingagencies.com/api/placeholder/tag-${tag}/og-image?title=${encodeURIComponent(tagName)}`,
          width: 1200,
          height: 630,
          alt: `${tagName} Articles`,
        },
      ],
    },
    alternates: {
      canonical: `https://cybersecuritymarketingagencies.com/blog/tag/${tag}`,
    },
  };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const posts = getPostsByTag(tag);

  if (posts.length === 0) {
    notFound();
  }

  const tagName = posts[0]?.tags.find(t => slugify(t) === tag) || tag;

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${tagName} Articles`,
    description: `Articles about ${tagName} in cybersecurity marketing`,
    url: `https://cybersecuritymarketingagencies.com/blog/tag/${tag}`,
    breadcrumb: {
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
          name: tagName,
          item: `https://cybersecuritymarketingagencies.com/blog/tag/${tag}`,
        },
      ],
    },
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
            name: post.author,
          },
          url: `https://cybersecuritymarketingagencies.com/blog/${post.slug}`,
        },
      })),
    },
  };

  return (
    <div className="min-h-screen bg-white text-ink">
      <Script
        id="tag-schema"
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
            <span className="text-neutral-600">{tagName}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="border-b border-line bg-band py-16 rounded-md">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-block border border-line bg-white px-6 py-3 mb-6 rounded-md">
            <span className="text-ink text-sm">
              Tag
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-ink mb-6">
            {tagName}
          </h1>
          <p className="text-xl text-neutral-800 max-w-3xl mx-auto mb-8">
            {posts.length} {posts.length === 1 ? 'article' : 'articles'} about {tagName} in cybersecurity marketing.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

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
