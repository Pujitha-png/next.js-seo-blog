import { getPaginatedPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog - All Posts',
  description: 'Browse all blog posts about web development and Next.js',
  openGraph: {
    title: 'Blog - All Posts',
    description: 'Browse all blog posts about web development and Next.js',
    url: 'http://localhost:3000/blog',
    type: 'website',
  },
};

interface BlogPageProps {
  searchParams: { page?: string };
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  const currentPage = parseInt(searchParams.page || '1', 10);
  const { posts, totalPages, hasNextPage, hasPreviousPage } = getPaginatedPosts(currentPage, 10);

  return (
    <div>
      <section className="mb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-300 bg-clip-text text-transparent">
          Blog
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          Explore our collection of articles about web development, Next.js, and modern web technologies.
        </p>
      </section>

      <div data-testid="post-list" className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="space-y-8">
          <div data-testid="pagination" className="flex justify-center items-center gap-2 mb-8 flex-wrap">
            {hasPreviousPage && (
              <Link
                href={`/blog?page=${currentPage - 1}`}
                data-testid="pagination-prev"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg transition-all transform hover:scale-105 font-semibold"
              >
                ← Previous
              </Link>
            )}

            <div className="flex gap-1 flex-wrap justify-center">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Link
                  key={page}
                  href={`/blog?page=${page}`}
                  data-testid={`pagination-page-${page}`}
                  className={`px-3 py-2 rounded-lg font-semibold transition-all ${
                    page === currentPage
                      ? 'bg-blue-600 text-white shadow-lg scale-105'
                      : 'bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transform hover:scale-105'
                  }`}
                >
                  {page}
                </Link>
              ))}
            </div>

            {hasNextPage && (
              <Link
                href={`/blog?page=${currentPage + 1}`}
                data-testid="pagination-next"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg transition-all transform hover:scale-105 font-semibold"
              >
                Next →
              </Link>
            )}
          </div>

          <div className="text-center">
            <p className="text-slate-600 dark:text-slate-400 font-semibold">
              Page <span className="text-blue-600 dark:text-blue-400 font-bold">{currentPage}</span> of{' '}
              <span className="text-blue-600 dark:text-blue-400 font-bold">{totalPages}</span> 
              {' '}({posts.length} posts on this page)
            </p>
          </div>
        </div>
      )}

      {posts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-2xl text-slate-600 dark:text-slate-400">No posts found</p>
        </div>
      )}
    </div>
  );
}
