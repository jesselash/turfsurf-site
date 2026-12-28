'use client';

import { useState, useEffect } from 'react';
import SiteNav from './SiteNav';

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
      className={`fixed bottom-0 left-0 right-0 z-40 bg-[#ccff00] pb-[env(safe-area-inset-bottom)] text-black transition-all duration-300 md:bottom-auto md:top-0 md:pb-0 ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-full opacity-0 md:-translate-y-full'
      }`}
    >
      <SiteNav showWordmark />
    </nav>
  );
}
