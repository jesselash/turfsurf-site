'use client';

import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-[#111] relative overflow-x-hidden overflow-y-visible h-[565px]">
      <div className="flex gap-[72px] items-start justify-center pb-[24px] pt-[40px] px-[40px] h-full relative max-w-7xl mx-auto w-full">
        {/* Left Section - Logo & Social */}
        <div className="flex flex-col items-start justify-center flex-1">
          <div className="flex gap-[72px] items-start w-full mb-8">
            <div className="flex gap-[40px] items-center">
              <p className="text-[#ceff00] text-[20px] font-bold tracking-wide underline underline-offset-4 whitespace-nowrap">
                TURF SURF STUDIO
              </p>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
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

        {/* Background Logo */}
        <div className="absolute -bottom-20 left-1/3 opacity-80 animate-roll z-0">
          <Image
            src="/ts-logo.svg"
            alt=""
            width={500}
            height={500}
            className="w-[500px] h-[500px] pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>
    </footer>
  );
}
