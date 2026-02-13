export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-transparent pt-8">
      <div className="absolute inset-x-0 -top-8 pointer-events-none">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-20 text-white dark:text-slate-900">
          <path d="M0,0 C300,100 900,0 1200,80 L1200,120 L0,120 Z" fill="currentColor" opacity="0.06"></path>
        </svg>
      </div>
      <div className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">📝 About</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              A high-performance, SEO-optimized blog platform built with Next.js, styled with a modern glass aesthetic.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">🔗 Links</h3>
            <ul className="space-y-3 text-slate-600 dark:text-slate-300">
              <li>
                <a href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium">
                  Home
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium">
                  Blog
                </a>
              </li>
              <li>
                <a href="/rss.xml" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium">
                  RSS Feed
                </a>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium">
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">🌐 Follow</h3>
            <ul className="space-y-3 text-slate-600 dark:text-slate-300">
              <li>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium">
                  𝕏 Twitter
                </a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-6 text-center border-t border-slate-200 dark:border-slate-800 mt-6">
          <p className="text-slate-600 dark:text-slate-400 font-medium">&copy; {currentYear} Next.js SEO Blog. All rights reserved.</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">Built with Next.js • Tailwind CSS • TypeScript</p>
        </div>
      </div>
    </footer>
  );
}
