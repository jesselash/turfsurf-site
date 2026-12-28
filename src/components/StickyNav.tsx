'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function StickyNav() {
  const [isVisible, setIsVisible] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show sticky nav only when user scrolls UP, then keep it visible
      if (currentScrollY < lastScrollY && currentScrollY > 300) {
        setIsVisible(true);
      } else if (currentScrollY < 300) {
        setIsVisible(false);
      }
      // Once visible, stay visible (don't hide on scroll down)
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 bg-[#ccff00] text-black z-40 transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
    >
      <div className="flex w-full items-center justify-between gap-4 px-4 py-5 sm:px-10">
        <Link href="/" className="inline-block">
          <Image
            src="/logo.svg"
            alt="Turf Surf Studio"
            width={48}
            height={48}
            className="h-12 w-auto brightness-0"
          />
        </Link>
        <div className="flex gap-5 text-sm font-semibold uppercase tracking-wide sm:gap-10">
          <Link href="/about" className="hover:underline">
            About
          </Link>
          <Link href="/mentorship" className="hover:underline">
            Mentorship
          </Link>
        </div>
      </div>
    </nav>
  );
}
