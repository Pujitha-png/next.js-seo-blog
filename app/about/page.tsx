import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn more about our Next.js SEO Blog platform and our mission.',
  openGraph: {
    title: 'About Us',
    description: 'Learn more about our Next.js SEO Blog platform and our mission.',
    url: 'http://localhost:3000/about',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <section className="mb-16">
        <h1 className="text-5xl font-bold mb-6">About Us</h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
          Welcome to the Next.js SEO Blog Platform—a modern, performant, and SEO-optimized blogging solution built with cutting-edge web technologies.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
        <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          We believe that creating high-performance, SEO-friendly websites shouldn&apos;t require deep expertise in complex technologies. Our mission is to demonstrate how Next.js, when combined with best practices in web development, can create stunning, fast, and search-engine-optimized blog platforms.
        </p>
        <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
          By open-sourcing this project, we aim to provide a reference implementation that developers can learn from, extend, and deploy with confidence.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: 'Static Site Generation',
              description: 'All pages are pre-rendered at build time for maximum performance and SEO benefits.',
            },
            {
              title: 'MDX Support',
              description: 'Write powerful blog posts using Markdown with embedded React components.',
            },
            {
              title: 'SEO Optimized',
              description: 'Built-in meta tags, Open Graph support, XML sitemaps, and RSS feeds.',
            },
            {
              title: 'Image Optimization',
              description: 'Automatic image optimization using Next.js Image component for fast loading.',
            },
            {
              title: 'Dark Mode',
              description: 'Built-in theme toggle for seamless light and dark mode switching.',
            },
            {
              title: 'Docker Ready',
              description: 'Fully containerized with Docker and Docker Compose for easy deployment.',
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-slate-100 dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800"
            >
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Technology Stack</h2>
        <div className="bg-slate-100 dark:bg-slate-900 rounded-lg p-8 border border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold mb-4 text-lg">Frontend</h3>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li>✓ Next.js 14</li>
                <li>✓ React 18</li>
                <li>✓ TypeScript</li>
                <li>✓ Tailwind CSS</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-lg">Content & Tools</h3>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li>✓ MDX (next-mdx-remote)</li>
                <li>✓ Gray-matter</li>
                <li>✓ Reading-time</li>
                <li>✓ next-seo</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-lg">Deployment</h3>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li>✓ Docker</li>
                <li>✓ Docker Compose</li>
                <li>✓ Node.js</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-lg">Development</h3>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li>✓ ESLint</li>
                <li>✓ PostCSS</li>
                <li>✓ Autoprefixer</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Why Choose This Platform?</h2>
        <ul className="space-y-3 text-lg text-slate-700 dark:text-slate-300">
          <li className="flex items-start">
            <span className="text-blue-600 dark:text-blue-400 font-bold mr-3">⚡</span>
            <span>
              <strong>Lightning Fast:</strong> Static site generation means near-instant page loads
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 dark:text-blue-400 font-bold mr-3">🔍</span>
            <span>
              <strong>SEO-Friendly:</strong> Built-in best practices for search engine optimization
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 dark:text-blue-400 font-bold mr-3">📱</span>
            <span>
              <strong>Responsive:</strong> Works beautifully on all devices and screen sizes
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 dark:text-blue-400 font-bold mr-3">🐳</span>
            <span>
              <strong>Easy Deployment:</strong> Docker containerization for hassle-free deployment
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 dark:text-blue-400 font-bold mr-3">📝</span>
            <span>
              <strong>Developer Friendly:</strong> TypeScript support and clear project structure
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 dark:text-blue-400 font-bold mr-3">🎨</span>
            <span>
              <strong>Beautiful Design:</strong> Tailwind CSS with dark mode support included
            </span>
          </li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Getting Started</h2>
        <p className="text-lg text-slate-700 dark:text-slate-300 mb-6">
          Ready to build your own blog platform? Getting started is easy:
        </p>
        <ol className="space-y-3 text-lg text-slate-700 dark:text-slate-300 list-decimal list-inside">
          <li>Clone the repository</li>
          <li>Install dependencies with npm install</li>
          <li>Add your blog posts in the posts/ directory</li>
          <li>Run npm run dev for local development</li>
          <li>Deploy with Docker Compose</li>
        </ol>
      </section>

      <section className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-8 border border-blue-200 dark:border-blue-800">
        <h2 className="text-2xl font-bold mb-4">Questions?</h2>
        <p className="text-lg text-slate-700 dark:text-slate-300 mb-6">
          Check out our blog posts for detailed guides on specific topics, or refer to the README.md for complete documentation.
        </p>
        <div className="flex gap-4">
          <a
            href="/blog"
            className="inline-block bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded transition-colors"
          >
            Read Blog Posts
          </a>
          <a
            href="/"
            className="inline-block bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600 text-slate-900 dark:text-slate-100 font-semibold py-2 px-6 rounded transition-colors"
          >
            Back Home
          </a>
        </div>
      </section>
    </div>
  );
}
