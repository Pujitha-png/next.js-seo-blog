import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with us. We would love to hear from you!',
  openGraph: {
    title: 'Contact Us',
    description: 'Get in touch with us. We would love to hear from you!',
    url: 'http://localhost:3000/contact',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <section className="mb-16">
        <h1 className="text-5xl font-bold mb-6">Get in Touch</h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          We&apos;d love to hear from you. Whether you have a question, feedback, or just want to say hello, feel free to reach out!
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-slate-100 dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800 text-center">
          <div className="text-4xl mb-4">📧</div>
          <h3 className="font-bold mb-2">Email</h3>
          <p className="text-slate-600 dark:text-slate-400">
            <a href="mailto:pujitha0709@gmail.com" className="text-blue-600 hover:text-blue-800 dark:text-blue-400">
              pujitha0709@gmail.com
            </a>
          </p>
        </div>

        <div className="bg-slate-100 dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800 text-center">
          <div className="text-4xl mb-4">🐦</div>
          <h3 className="font-bold mb-2">Twitter</h3>
          <p className="text-slate-600 dark:text-slate-400">
            <a href="https://twitter.com" className="text-blue-600 hover:text-blue-800 dark:text-blue-400">
              @yourblog
            </a>
          </p>
        </div>

        <div className="bg-slate-100 dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800 text-center">
          <div className="text-4xl mb-4">💻</div>
          <h3 className="font-bold mb-2">GitHub</h3>
          <p className="text-slate-600 dark:text-slate-400">
            <a href="https://github.com/Pujitha-png" className="text-blue-600 hover:text-blue-800 dark:text-blue-400">
              Pujitha-png
            </a>
          </p>
        </div>
      </div>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Contact Form</h2>
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block font-semibold mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Your name"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="your.email@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="subject" className="block font-semibold mb-2">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="What is this about?"
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="block font-semibold mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={6}
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Your message here..."
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Send Message
          </button>
        </form>
      </section>

      <section className="bg-slate-100 dark:bg-slate-900 rounded-lg p-8 border border-slate-200 dark:border-slate-800">
        <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-bold mb-2">What is this blog platform?</h3>
            <p className="text-slate-600 dark:text-slate-400">
              It&apos;s a high-performance, SEO-optimized blog platform built with Next.js. Learn more on our About page.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-2">Can I use this for my own blog?</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Yes! This project is open source. You can clone it, customize it, and deploy it yourself.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-2">How do I add new blog posts?</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Simply add MDX files to the posts/ directory with the proper frontmatter. The blog will automatically pick them up.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-2">How do I deploy this?</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Use Docker! Just run docker-compose up --build and you&apos;re done. Check the README for more deployment options.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
