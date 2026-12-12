'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-dark-bg border-b border-neon-lime/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="text-2xl md:text-3xl font-bold">
            <span className="text-neon-lime">TURF</span>
            <span className="text-white"> SURF</span>
          </Link>

          {/* Navigation */}
          <nav className="flex gap-6 md:gap-8">
            <Link
              href="/"
              className="text-sm md:text-base font-medium hover:text-neon-lime transition-colors"
            >
              Home
            </Link>
            <Link
              href="/contact"
              className="text-sm md:text-base font-medium hover:text-neon-lime transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/mentorship"
              className="text-sm md:text-base font-medium hover:text-neon-lime transition-colors"
            >
              Mentorship
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
