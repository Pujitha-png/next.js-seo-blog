import Link from 'next/link';
import { Post } from '@/lib/posts';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article
      data-testid={`post-card-${post.slug}`}
      className="post-card card-animate border border-slate-200 dark:border-slate-700 p-6 hover:shadow-2xl transition-all duration-300 transform bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 group"
    >
      <div className="post-accent-strip" aria-hidden />
      <div className="mb-4 flex gap-2 flex-wrap">
        {post.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="inline-block bg-gradient-to-r from-blue-100 to-blue-50 dark:from-blue-900/60 dark:to-blue-800/60 text-blue-800 dark:text-blue-200 px-3 py-1.5 rounded-full text-xs font-semibold border border-blue-200 dark:border-blue-700">
            {tag}
          </span>
        ))}
        {post.tags.length > 2 && (
          <span className="inline-block text-xs text-slate-500 dark:text-slate-400 px-2 py-1">
            +{post.tags.length - 2} more
          </span>
        )}
      </div>
      <h2 className="text-2xl mb-3 line-clamp-2 group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors card-title">
        <Link href={`/posts/${post.slug}`} className="hover:opacity-90 transition-opacity">
          {post.title}
        </Link>
        <div className="card-sub-accent" aria-hidden />
      </h2>
      <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-3 leading-relaxed">{post.excerpt}</p>
      <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-3 mb-5 pb-4 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-tr from-pink-50 to-teal-50 text-pink-600 dark:text-pink-400 font-semibold">{post.title?.charAt(0) ?? 'P'}</span>
          <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">📅 {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">⏱️ {post.readingTime}</span>
          <span className="text-xs text-slate-500 dark:text-slate-400 px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800">{post.tags[0] ?? 'General'}</span>
        </div>
      </div>
      <Link
        href={`/posts/${post.slug}`}
        data-testid={`read-more-${post.slug}`}
        className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-600 to-teal-400 hover:from-pink-700 hover:to-teal-500 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-300 transform hover:scale-110 shadow-md hover:shadow-lg"
      >
        Read More
        <span className="group-hover:translate-x-1 transition-transform">→</span>
      </Link>
    </article>
  );
}
