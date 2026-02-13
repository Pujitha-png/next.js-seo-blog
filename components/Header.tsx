'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    setTheme(savedTheme);
  }, []);

  const toggleTheme = () => {
    if (!mounted) return;
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  if (!mounted) {
    return (
      <header className="border-b border-slate-200 dark:border-slate-800">
        <nav className="container mx-auto px-4 py-4 md:py-6 flex justify-between items-center">
          <Link href="/" className="brand-mark">
            <span className="brand-bubble">NB</span>
            <span className="text-lg font-extrabold">NextSEO</span>
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <Link href="/blog" className="hover:text-blue-600">
              Blog
            </Link>
          </div>
        </nav>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="backdrop-blur-sm bg-white/40 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800">
        <nav className="container mx-auto px-4 py-4 md:py-5 flex items-center justify-between gap-6">
          <Link href="/" className="brand-mark">
            <span className="brand-bubble">NB</span>
            <div>
              <div className="text-sm text-slate-500 dark:text-slate-300">🧭</div>
              <div className="text-xl font-extrabold leading-tight">NextSEO</div>
            </div>
          </Link>

          <div className="hidden md:flex gap-6 items-center px-3 py-2 rounded-full bg-white/60 dark:bg-slate-800/50 shadow-sm">
            <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium text-slate-700 dark:text-slate-300">
              Home
            </Link>
            <Link href="/blog" className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium text-slate-700 dark:text-slate-300">
              Blog
            </Link>
            <Link href="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium text-slate-700 dark:text-slate-300">
              About
            </Link>
            <Link href="/contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium text-slate-700 dark:text-slate-300">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button
              data-testid="theme-toggle"
              onClick={toggleTheme}
              className="w-12 h-12 flex items-center justify-center rounded-lg bg-gradient-to-tr from-pink-500 to-teal-400 shadow-lg transform hover:scale-105 transition-all"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill="white" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M12 4v2M12 18v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="3" fill="white" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
