'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="flex min-h-[560px] w-full max-w-full flex-col overflow-hidden bg-[#111] py-10 text-[#ceff00] md:py-16">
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
          TURF SURF STUDIO IS BASED IN ALWAYS SUNNY SAN DIEGO, CALIFORNIA
        </p>

        {/* Copyright */}
        <p className="text-[#ceff00] text-sm font-light">
          © 2026. All Rights Reserved.
        </p>

        {/* Divider */}
        <div className="border-t border-[#ceff00] opacity-30" />

        {/* Navigation Links */}
        <div className="flex items-center justify-between gap-4">
          <span
            className="text-[#ceff00] text-sm font-bold uppercase opacity-50 cursor-not-allowed"
          >
            Contact
          </span>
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
        <div className="relative mt-8 h-[200px] w-full overflow-hidden">
          <Image
            src="/footer-logo.gif"
            alt=""
            width={200}
            height={200}
            className="animate-footer-scroll pointer-events-none absolute left-0 top-0 h-[200px] w-[200px] select-none"
            aria-hidden="true"
            unoptimized
            draggable={false}
          />
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex md:flex-col px-[40px] relative h-full overflow-hidden">
        {/* Top section - Title/Copyright on left, Description on right */}
        <div className="grid grid-cols-2 items-center gap-8 mb-16 w-full">
          {/* Left - Title, Instagram, Copyright */}
          <div className="flex gap-[40px] items-center">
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
          </div>

          {/* Right - Description */}
          <p className="text-[#ceff00] text-[12px] font-light leading-relaxed">
            TURF SURF STUDIO IS BASED IN ALWAYS SUNNY SAN DIEGO, CALIFORNIA
          </p>
        </div>

        {/* Center - Scrolling logo animation */}
        <div className="relative h-[300px] w-full overflow-hidden">
          <Image
            src="/footer-logo.gif"
            alt=""
            width={300}
            height={300}
            className="animate-footer-scroll pointer-events-none absolute left-0 top-0 h-[300px] w-[300px] select-none"
            aria-hidden="true"
            unoptimized
            draggable={false}
          />
        </div>
      </div>
    </footer>
  );
}
