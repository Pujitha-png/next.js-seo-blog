import { getRecentPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Next.js SEO Blog - Home',
  description: 'Discover high-performance, SEO-optimized blog posts built with Next.js',
  openGraph: {
    title: 'Next.js SEO Blog - Home',
    description: 'Discover high-performance, SEO-optimized blog posts built with Next.js',
    url: 'http://localhost:3000',
    type: 'website',
  },
};

export default function HomePage() {
  const recentPosts = getRecentPosts(5);

  return (
    <div>
      <section className="text-center mb-20 py-8">
        <div className="mb-8 animate-fade-in">
          <div className="inline-block mb-6 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-semibold border border-blue-200 dark:border-blue-700">
            ✨ Welcome to Our Blog
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 dark:from-blue-400 dark:via-blue-300 dark:to-blue-200 bg-clip-text text-transparent leading-tight">
            Welcome to the Blog
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed font-medium">
            A high-performance, SEO-optimized blog platform built with Next.js. Discover articles about web development, performance optimization, and modern web technologies. Static generation meets beautiful design.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/blog"
            className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Explore All Posts →
          </a>
          <a
            href="/about"
            className="inline-block bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 font-semibold py-3 px-8 rounded-xl transition-all duration-300 border-2 border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500"
          >
            Learn More
          </a>
        </div>
      </section>

      <section className="mb-20">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-3 flex items-center gap-2"><span className="text-3xl">📚</span> Recent Posts</h2>
          <div className="w-40 h-1.5 bg-gradient-to-r from-blue-600 via-blue-500 to-transparent rounded-full"></div>
        </div>
        <div data-testid="post-list" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          {
            icon: '⚡',
            title: 'Lightning Fast',
            description: 'Static site generation ensures near-instant page loads and excellent Core Web Vitals scores.',
          },
          {
            icon: '🔍',
            title: 'SEO Optimized',
            description: 'Built-in meta tags, sitemaps, and RSS feeds for maximum search engine visibility.',
          },
          {
            icon: '🎨',
            title: 'Beautiful Design',
            description: 'Responsive, modern design with dark mode support and smooth, delightful interactions.',
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-xl p-7 border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group cursor-pointer"
          >
            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{feature.title}</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>

      <section className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 dark:from-blue-900 dark:via-blue-800 dark:to-blue-900 rounded-2xl p-8 md:p-16 border border-blue-400 dark:border-blue-700 text-center mb-20 shadow-xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Want to read more?</h2>
        <p className="text-lg text-blue-50 mb-8 max-w-2xl mx-auto leading-relaxed font-medium">
          Explore our complete collection of articles on web development, Next.js, performance optimization, and modern web technologies.
        </p>
        <a
          href="/blog"
          className="inline-block bg-white hover:bg-slate-100 text-blue-700 font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          View All Posts →
        </a>
      </section>

      <section className="text-center">
        <h3 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-xl mx-auto">
          Get the latest posts delivered to your inbox. Unsubscribe at any time.
        </p>
        <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}
