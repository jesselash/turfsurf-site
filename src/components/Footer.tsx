'use client';

import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-[#111] relative overflow-hidden py-10 min-h-[565px]">
      {/* Background Logo Animation - full width traversal */}
      <div className="absolute top-1/4 left-0 animate-roll pointer-events-none" style={{ width: '200vw', height: '300px' }}>
        <div className="relative w-full h-full">
          <Image
            src="/ts-logo.svg"
            alt=""
            width={500}
            height={500}
            className="w-[500px] h-[500px]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex gap-[72px] items-start justify-center relative max-w-7xl mx-auto w-full z-10 px-[40px]">
        {/* Left Section - Logo & Social */}
        <div className="flex flex-col items-start flex-1">
          <div className="flex gap-[72px] items-start w-full mb-8">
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
            </div>
            <p className="text-[#ceff00] text-[20px] font-normal whitespace-nowrap">
              © 2026
            </p>
          </div>
        </div>

        {/* Right Section - Description */}
        <div className="flex items-start">
          <p className="text-[#ceff00] text-[14px] font-light leading-relaxed max-w-sm uppercase">
            TURF SURF STUDIO IS BASED IN SAN DIEGO, CALIFORNIA AND FOCUSED ON MAKING COOL SHIT FOR OUR COMMUNITY. SEE YOU OUT THERE
          </p>
        </div>
      </div>
    </footer>
  );
}
