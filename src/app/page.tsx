'use client';

import Link from 'next/link';
import ThemeToggle from './components/ThemeToggle'; // Adjust path if needed

export default function Home() {
  const pages = [
    { href: '/roman', label: 'Roman Numerals' },
    { href: '/pagination', label: 'Pagination' },
    { href: '/debounced-search', label: 'Debounced Search' },
    { href: '/login', label: 'Login' },
    { href: '/infinite-scroll', label: 'Infinite Scroll' },
    { href: '/comments', label: 'Comments' },
    { href: '/file-upload', label: 'File Upload' },
  ];

  return (
    <main className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-center flex-grow">Project Pages</h1>
          <ThemeToggle />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="block shadow hover:shadow-md transition p-4 rounded-lg border"
              style={{
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
              }}
            >
              <span className="font-semibold">{page.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
