import Link from 'next/link';
import Image from 'next/image';
import { BlogPostMeta } from '@/types/blog';

interface BlogCardProps {
  post: BlogPostMeta;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.publishedDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const coverImageUrl = post.coverImage ||
    `/api/placeholder/${post.slug}/og-image?title=${encodeURIComponent(post.title)}`;

  return (
    <article className="bg-panel border border-line overflow-hidden hover:shadow-md transition-all relative">
      {post.featured && (
        <div className="absolute top-4 right-4 z-10 bg-white border border-line text-ink px-3 py-1 text-xs font-heading font-bold rounded-md">
          Featured
        </div>
      )}

      {/* Cover Image */}
      <div className="relative w-full h-48 bg-white border-b border-line rounded-md">
        <Image
          src={coverImageUrl}
          alt={post.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="p-6">
        <div className="mb-4">
          <div className="flex items-center gap-4 text-xs text-neutral-600 mb-3">
            <time dateTime={post.publishedDate} className="text-ink">
              {formattedDate}
            </time>
            {post.readingTime && (
              <>
                <span>•</span>
                <span className="text-neutral-800">{post.readingTime} min read</span>
              </>
            )}
            <span>•</span>
            <Link
              href={`/blog/author/${slugify(post.author)}`}
              className="text-neutral-800 hover:text-accent transition-colors"
            >
              {post.author}
            </Link>
          </div>

        <h2 className="text-xl font-heading font-bold text-ink mb-3 leading-tight hover:text-accent transition-colors">
          <Link href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h2>

        <p className="text-neutral-800 text-sm mb-4 line-clamp-3">
          {post.excerpt}
        </p>
      </div>

        {post.tags.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((tag) => (
                <Link
                  key={tag}
                  href={`/blog/tag/${slugify(tag)}`}
                  className="bg-white border border-line text-neutral-800 px-2 py-1 text-xs font-bold hover:border-accent hover:text-accent transition-colors rounded-md"
                >
                  {tag}
                </Link>
              ))}
              {post.tags.length > 3 && (
                <span className="text-neutral-600 text-xs py-1 font-bold">
                  +{post.tags.length - 3}
                </span>
              )}
            </div>
          </div>
        )}

        <Link
          href={`/blog/${post.slug}`}
          className="block w-full text-center bg-accent text-white px-4 py-3 font-heading font-bold hover:bg-accent-dark transition-all text-xs hover:shadow-md rounded-sm"
        >
          Read Article
        </Link>
      </div>
    </article>
  );
}
