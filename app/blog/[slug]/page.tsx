import { Children, isValidElement } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { getAllSlugs, getPostBySlug, getAllPosts, slugify } from '@/lib/blog';
import TldrSummary from '@/components/TldrSummary';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { articleSchema as buildArticleSchema, breadcrumbSchema as buildBreadcrumbSchema } from '@/lib/seo';
import { externalRel } from '@/lib/external-rel';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  const ogImageUrl = post.coverImage ||
    `https://cybersecuritymarketingagencies.com/api/placeholder/${slug}/og-image?title=${encodeURIComponent(post.title)}`;

  return {
    title: `${post.title} | Cybersecurity Marketing Tips`,
    description: post.metaDescription,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      type: 'article',
      publishedTime: post.publishedDate,
      modifiedTime: post.updatedDate || post.publishedDate,
      authors: [post.author],
      url: `https://cybersecuritymarketingagencies.com/blog/${post.slug}`,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.metaDescription,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: `https://cybersecuritymarketingagencies.com/blog/${post.slug}`,
    },
  };
}

function mdxImage(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <figure className="my-8">
      <img
        className="w-full border border-line shadow-lg"
        loading="lazy"
        {...props}
      />
      {props.alt && (
        <figcaption className="text-center text-sm text-neutral-500 mt-2 italic">
          {props.alt}
        </figcaption>
      )}
    </figure>
  );
}

const mdxComponents = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="text-3xl md:text-4xl font-heading font-bold text-ink mb-6 mt-10" {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-2xl md:text-3xl font-heading font-bold text-ink mb-4 mt-8" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-xl font-heading font-bold text-neutral-800 mb-3 mt-6" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => {
    // Markdown compiles a standalone `![alt](url)` line into a paragraph
    // whose only child is our custom img component (which renders a
    // <figure>). <figure> cannot legally sit inside a <p>, which caused a
    // hydration mismatch - so skip the <p> wrapper for image-only paragraphs.
    const children = Children.toArray(props.children).filter(
      (child) => typeof child !== 'string' || child.trim() !== ''
    );
    const onlyChild = children.length === 1 ? children[0] : null;
    const isImageOnly =
      isValidElement(onlyChild) && (onlyChild.type === mdxImage || onlyChild.type === 'img');
    if (isImageOnly) {
      return <>{onlyChild}</>;
    }
    return <p className="text-neutral-800 mb-4 leading-relaxed" {...props} />;
  },
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-none space-y-2 mb-6 ml-4" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal list-inside space-y-2 mb-6 ml-4 text-neutral-800" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="text-neutral-800 flex items-start gap-2">
      <span className="mt-1 text-accent" aria-hidden="true">&#8226;</span>
      <span {...props} />
    </li>
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      className="text-ink hover:text-accent underline transition-colors"
      {...props}
      rel={props.href && /^https?:\/\//.test(props.href) ? externalRel(props.href) : props.rel}
    />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-4 border-line pl-4 my-6 italic text-neutral-600" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code className="bg-white border border-line px-2 py-1 text-sm text-neutral-800 rounded-md" {...props} />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className="bg-panel border border-line p-4 overflow-x-auto mb-6 text-sm rounded-md" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="text-ink font-bold" {...props} />
  ),
  hr: () => (
    <hr className="border-t border-line my-8" />
  ),
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full bg-white border border-line rounded" {...props} />
    </div>
  ),
  thead: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="bg-panel" {...props} />
  ),
  tbody: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <tbody {...props} />
  ),
  tr: (props: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr className="border-b border-line" {...props} />
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th className="px-4 py-3 text-left text-ink font-bold border border-line" {...props} />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className="px-4 py-3 text-ink border border-line" {...props} />
  ),
  img: mdxImage,
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllPosts();
  const relatedPosts = allPosts
    .filter(p => p.slug !== post.slug)
    .filter(p => p.tags.some(tag => post.tags.includes(tag)))
    .slice(0, 3);

  const formattedDate = new Date(post.publishedDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const articleSchema = {
    ...buildArticleSchema({
      title: post.title,
      description: post.metaDescription,
      slug: post.slug,
      datePublished: post.publishedDate,
      dateModified: post.updatedDate || post.publishedDate,
      author: post.author,
      image: post.coverImage || `https://cybersecuritymarketingagencies.com/api/placeholder/${post.slug}/og-image?title=${encodeURIComponent(post.title)}`,
    }),
    keywords: post.keywords.join(', '),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '.text-gray-300'],
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { label: 'Home', url: '/' },
    { label: 'Blog', url: '/blog' },
    { label: post.title, url: `/blog/${post.slug}` },
  ]);

  return (
    <div className="min-h-screen bg-white text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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
            <span className="text-neutral-600 truncate max-w-xs">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article */}
      <article id="main-content" className="max-w-4xl mx-auto px-4 py-12">
        {/* Article Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-4 text-sm mb-6">
            <time dateTime={post.publishedDate} className="text-ink">
              {formattedDate}
            </time>
            {post.readingTime && (
              <>
                <span className="text-neutral-500">•</span>
                <span className="text-neutral-600">{post.readingTime} min read</span>
              </>
            )}
            <span className="text-neutral-500">•</span>
            <Link
              href={`/blog/author/${slugify(post.author)}`}
              className="text-ink hover:text-accent underline transition-colors"
            >
              {post.author}
            </Link>
            {post.updatedDate && post.updatedDate !== post.publishedDate && (
              <>
                <span className="text-neutral-500">•</span>
                <span className="text-neutral-600 text-xs">
                  Updated: {new Date(post.updatedDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </>
            )}
          </div>

          <h1 className="text-3xl md:text-5xl font-heading font-bold text-ink mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-xl text-neutral-600 mb-6">
            {post.excerpt}
          </p>

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <Link
                  key={tag}
                  href={`/blog/tag/${slugify(tag)}`}
                  className="bg-white border border-line text-neutral-800 px-3 py-1 text-xs font-bold hover:border-accent hover:text-accent transition-colors rounded-md"
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}
        </header>

        <TldrSummary points={[
          post.metaDescription,
          `By ${post.author} - ${post.readingTime ? `${post.readingTime} min read` : 'Quick read'}.`,
          ...(post.tags.length > 0 ? [`Topics: ${post.tags.join(', ')}.`] : []),
        ]} />

        {/* Article Content */}
        <div className="border border-line bg-panel p-6 md:p-10 mb-10 rounded-md">
          <div className="prose max-w-none">
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="border border-line bg-panel p-6 mb-10 rounded-md">
            <h2 className="text-xl font-heading font-bold text-ink mb-6">
              Related Articles
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {relatedPosts.map(related => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="block bg-white border border-line p-4 hover:border-accent transition-colors rounded-md"
                >
                  <h3 className="text-sm font-bold text-ink mb-2 line-clamp-2">
                    {related.title}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    {related.readingTime} min read
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back to Blog */}
        <div className="text-center">
          <Link
            href="/blog"
            className="inline-block bg-accent text-white px-8 py-4 font-heading font-bold hover:bg-accent-dark transition-all hover:shadow-md rounded-sm"
          >
            ◄ Back to All Articles
          </Link>
        </div>
      </article>

      <SiteFooter />
    </div>
  );
}
