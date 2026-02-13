import { getAllPostsSlugs, getPostBySlug } from '@/lib/posts';
import MDXContent from '@/components/MDXContent';
import Link from 'next/link';
import type { Metadata } from 'next';

interface PostPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const slugs = getAllPostsSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const post = getPostBySlug(params.slug);

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `http://localhost:3000/posts/${post.slug}`,
      type: 'article',
      authors: [post.author],
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default function PostPage({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  return (
    <article data-testid="blog-post" className="max-w-4xl mx-auto">
      <div className="mb-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-semibold transition-colors">
          ← Back to Blog
        </Link>
      </div>

      <header className="mb-12 pb-8 border-b-2 border-slate-200 dark:border-slate-800">
        <div className="mb-4 flex gap-2 flex-wrap">
          {post.tags.map((tag) => (
            <span key={tag} className="inline-block bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-semibold">
              {tag}
            </span>
          ))}
        </div>

        <h1 data-testid="post-title" className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-4">
            <div>
              <p className="font-semibold text-slate-900 dark:text-slate-100">{post.author}</p>
              <time dateTime={post.date} className="text-sm">
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg border border-blue-200 dark:border-blue-800">
            <span data-testid="reading-time" className="font-semibold text-blue-700 dark:text-blue-300">
              ⏱️ {post.readingTime}
            </span>
          </div>
        </div>
      </header>

      <div data-testid="post-content" className="prose prose-lg dark:prose-invert max-w-none mb-12">
        <MDXContent source={post.content} />
      </div>

      <div className="border-t-2 border-slate-200 dark:border-slate-800 pt-12">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-lg p-8 mb-8 border border-blue-200 dark:border-blue-800">
          <h3 className="text-xl font-bold mb-4">About the Author</h3>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            {post.author} is a passionate writer and developer sharing insights about modern web development practices.
          </p>
          <div className="flex gap-4">
            <a href="https://twitter.com" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 font-semibold">
              Twitter
            </a>
            <a href="https://github.com" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 font-semibold">
              GitHub
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/blog"
            className="flex-1 text-center bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105"
          >
            Back to Blog
          </Link>
          <Link
            href="/"
            className="flex-1 text-center bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600 text-slate-900 dark:text-slate-100 font-semibold py-3 px-6 rounded-lg transition-all"
          >
            Home
          </Link>
        </div>
      </div>
    </article>
  );
}
