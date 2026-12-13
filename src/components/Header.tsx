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
          <span className="cursor-not-allowed opacity-50">
            Mentorship
          </span>
          <span className="cursor-not-allowed opacity-50">
            Contact
          </span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-3 md:px-10 py-16 md:py-24 md:ml-24 md:mr-24">
        <div className="w-full">
          <div className="mb-6 text-sm uppercase font-semibold tracking-wide">
            Turf Surf Studio
          </div>
          <h1 className="text-5xl md:text-8xl font-black leading-tight w-full block">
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
      <section className="bg-[#ffffff]">
        {/* Mobile Layout */}
        <div className="md:hidden px-3 py-12">
          <div className="flex flex-col items-center justify-center gap-6 text-center">
            <div className="flex flex-col gap-0">
              <p className="text-lg font-medium text-black leading-tight">
                Want to work together?
              </p>
              <p className="text-lg font-medium text-black leading-tight">
                Make us smile and say howdy!
              </p>
            </div>
            <button
              disabled
              className="bg-black text-[#ccff00] px-8 py-3 rounded-full font-semibold text-sm uppercase tracking-wide opacity-50 cursor-not-allowed whitespace-nowrap text-center w-full"
            >
              Say howdy!
            </button>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block px-10 py-6 ml-24 mr-24">
          <div className="flex items-center justify-between gap-12">
            <p className="text-base font-medium text-black">
              Want to work together? Make us smile and say howdy!
            </p>
            <button
              disabled
              className="bg-black text-[#ccff00] px-8 py-3 rounded-full font-semibold text-sm uppercase tracking-wide opacity-50 cursor-not-allowed whitespace-nowrap flex-shrink-0"
            >
              Say howdy!
            </button>
          </div>
        </div>
      </section>
    </header>
  );
}
