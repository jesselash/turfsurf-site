'use client';

import Link from 'next/link';
import Image from 'next/image';

// Updated design with white backgrounds
export default function Header() {
  return (
    <header className="bg-[#ccff00] text-black relative">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-10 py-5 w-full">
        <Link href="/" className="inline-block">
          <Image
            src="/logo.svg"
            alt="Turf Surf Studio"
            width={48}
            height={48}
            className="h-12 w-auto brightness-0"
          />
        </Link>
        <div className="flex gap-10 font-semibold text-sm uppercase tracking-wide">
          <Link href="/mentorship" className="hover:underline underline-offset-4 transition-none">
            Mentorship
          </Link>
          <Link href="/contact" className="hover:underline underline-offset-4 transition-none">
            Contact
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-10 py-16 md:py-24" style={{ marginLeft: '96px', marginRight: '96px' }}>
        <div className="mx-auto">
          <div className="mb-6 text-sm uppercase font-semibold tracking-wide">
            Turf Surf Studio
          </div>
          <h1 className="text-5xl md:text-8xl font-black leading-tight max-w-4xl relative inline-block">
            A brand design studio focused on making cool{' '}
            <span className="relative inline-block">
              shit
              <Image
                src="/ts-spin.gif"
                alt=""
                width={80}
                height={80}
                className="absolute left-1/2 transform -translate-x-1/2 h-[1.5em] w-auto"
                style={{ lineHeight: 'inherit', top: '-20px' }}
                aria-hidden="true"
              />
            </span>
            {' '}for our community.
          </h1>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#ffffff] border-t-2 border-black">
        <div className="mx-auto" style={{ marginLeft: '96px', marginRight: '96px' }}>
          <div className="flex flex-col md:flex-row items-center justify-between py-6 gap-4">
            <p className="text-sm md:text-base font-medium text-black">
              Want to work together? Make us smile and say howdy!
            </p>
            <Link
              href="/contact"
              className="bg-black text-[#ccff00] px-8 py-3 rounded-full font-semibold text-sm uppercase tracking-wide hover:opacity-80 transition-opacity whitespace-nowrap"
            >
              Say howdy!
            </Link>
          </div>
        </div>
      </section>
    </header>
  );
}
