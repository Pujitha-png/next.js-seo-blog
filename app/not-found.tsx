import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 - Not Found',
  description: 'The page you are looking for could not be found.',
};

export default function NotFound() {
  return (
    <div className="text-center py-20 md:py-32">
      <div className="mb-8">
        <div className="text-9xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-300 bg-clip-text mb-4">
          404
        </div>
      </div>
      <div data-testid="not-found-message" className="mb-12">
        <p className="text-3xl md:text-4xl font-bold mb-4">Page Not Found</p>
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
          Sorry, the page you are looking for could not be found. It might have been moved or deleted.
        </p>
      </div>
      
      <div className="mb-12">
        <svg
          className="w-40 h-40 mx-auto text-slate-300 dark:text-slate-700 opacity-50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={0.5}
            d="M9 12l2 2m4-4l2 2m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/"
          className="inline-block bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg"
        >
          Go Home
        </Link>
        <Link
          href="/blog"
          className="inline-block bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 font-semibold py-3 px-8 rounded-lg transition-all"
        >
          Read Blog Posts
        </Link>
      </div>
    </div>
  );
}
