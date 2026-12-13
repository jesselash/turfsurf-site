'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function StickyNav() {
  const [isVisible, setIsVisible] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show sticky nav when scrolling up and we're past the hero
      if (currentScrollY < lastScrollY && currentScrollY > 300) {
        setIsVisible(true);
      } else if (currentScrollY < 300) {
        setIsVisible(false);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 bg-[#1a1a1a] border-b border-[#333333] z-40 transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
    >
      <div className="flex items-center justify-center gap-10 px-6 py-4">
        <Link href="/mentorship" className="font-semibold text-sm uppercase tracking-wide hover:underline underline-offset-4">
          Mentorship
        </Link>
        <Link href="/contact" className="font-semibold text-sm uppercase tracking-wide hover:underline underline-offset-4">
          Contact
        </Link>
      </div>
    </nav>
  );
}
