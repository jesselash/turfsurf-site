'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#111] text-[#ceff00] min-h-[560px] flex flex-col overflow-hidden py-10 md:py-16">
      {/* Mobile Layout */}
      <div className="md:hidden flex flex-col px-3 gap-8">
        {/* Title */}
        <div>
          <h2 className="text-[#ceff00] text-xl font-bold underline underline-offset-4 mb-8">
            TURF SURF STUDIO
          </h2>
        </div>

        {/* Description */}
        <p className="text-[#ceff00] text-sm font-light leading-relaxed uppercase">
          A SAN DIEGO BASED BRAND DESIGN STUDIO FOCUSED ON MAKING COOL SHIT FOR OUR COMMUNITY. SEE YOU OUT THERE!
        </p>

        {/* Copyright */}
        <p className="text-[#ceff00] text-sm font-light">
          © 2026. All Rights Reserved.
        </p>

        {/* Divider */}
        <div className="border-t border-[#ceff00] opacity-30" />

        {/* Navigation Links */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 bg-[rgba(206,255,0,0.03)] px-4 py-3 text-sm font-bold uppercase"
          >
            Contact
          </Link>
          <span
            className="text-[#ceff00] text-sm font-bold uppercase opacity-50 cursor-not-allowed"
          >
            Mentorship
          </span>
          <a
            href="https://www.instagram.com/turfsurf.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
          >
            <Image
              src="/instagram.svg"
              alt="Instagram"
              width={24}
              height={24}
              className="w-6 h-6"
            />
          </a>
        </div>

        {/* Logo Animation */}
        <div className="mt-8 flex justify-center overflow-hidden">
          <Image
            src="/footer-logo.gif"
            alt=""
            width={200}
            height={200}
            className="w-[200px] h-[200px] pointer-events-none animate-footer-scroll"
            aria-hidden="true"
            unoptimized
          />
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex md:flex-col px-[40px] relative h-full overflow-hidden">
        {/* Top section - Title/Copyright on left, Description on right */}
        <div className="grid grid-cols-2 gap-8 mb-16 w-full">
          {/* Left - Title, Instagram, Copyright */}
          <div className="flex flex-wrap items-center gap-4 lg:gap-10">
            <p className="text-[#ceff00] text-[20px] font-bold tracking-wide underline underline-offset-4 whitespace-nowrap">
              TURF SURF STUDIO
            </p>
            <a href="https://www.instagram.com/turfsurf.studio" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <Image
                src="/instagram.svg"
                alt="Instagram"
                width={24}
                height={24}
                className="w-6 h-6"
              />
            </a>
            <p className="text-[#ceff00] text-[20px] font-normal whitespace-nowrap">
              © 2026
            </p>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 bg-[rgba(206,255,0,0.03)] px-4 py-3 text-xs font-bold uppercase"
            >
              Contact
            </Link>
          </div>

          {/* Right - Description */}
          <p className="text-[#ceff00] text-[12px] font-light leading-relaxed">
            TURF SURF STUDIO IS BASED IN SAN DIEGO, CALIFORNIA AND FOCUSED ON MAKING COOL SHIT FOR OUR COMMUNITY. SEE YOU OUT THERE
          </p>
        </div>

        {/* Center - Scrolling logo animation */}
        <div className="flex-1 w-full relative overflow-hidden flex items-center">
          <Image
            src="/footer-logo.gif"
            alt=""
            width={300}
            height={300}
            className="w-[300px] h-[300px] animate-footer-scroll pointer-events-none"
            aria-hidden="true"
            unoptimized
          />
        </div>
      </div>
    </footer>
  );
}
