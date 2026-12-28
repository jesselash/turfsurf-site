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
      className={`fixed top-0 left-0 right-0 bg-[#ccff00] text-black z-40 transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
    >
      <SiteNav showWordmark />
    </nav>
  );
}
