'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-neon-lime text-dark-bg">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-10 py-5 max-w-7xl mx-auto w-full">
        <div className="text-2xl font-bold">
          <span className="inline-block">◔</span>
        </div>
        <div className="flex gap-10 font-semibold text-sm uppercase tracking-wide">
          <Link href="/mentorship" className="hover:opacity-70 transition-opacity">
            Mentorship
          </Link>
          <Link href="/contact" className="hover:opacity-70 transition-opacity">
            Contact
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-10 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6 text-sm uppercase font-semibold tracking-wide">
            Turf Surf Studio
          </div>
          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            A brand design studio focused on making cool shit for our community.
          </h1>
        </div>
      </section>
    </header>
  );
}
