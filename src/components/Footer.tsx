'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] border-t border-[#ccff00]/20 mt-16 md:mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl md:text-2xl font-bold mb-4">
              <span className="text-[#ccff00]">TURF</span>
              <span className="text-white"> SURF</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Innovative portfolio and mentorship platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#ccff00] font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-[#ccff00] text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-[#ccff00] text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/mentorship" className="text-gray-300 hover:text-[#ccff00] text-sm">
                  Mentorship
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-[#ccff00] font-semibold mb-4">Follow</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-[#ccff00] text-sm">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#ccff00] text-sm">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#ccff00] text-sm">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#ccff00]/20 pt-8">
          <p className="text-center text-gray-400 text-sm">
            © {currentYear} Turf Surf. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
