'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyNav from '@/components/StickyNav';
import Lightbox from '@/components/Lightbox';

// Portfolio posters
const posterColumns = [
  [
    '/posters/coffee-cycle-tote-1.webp',
    '/posters/portals.webp',
    '/posters/doggie-portraits.webp',
    '/posters/zaza-1.webp',
    '/posters/time-travel.webp',
    '/posters/OB-Kickers.webp',
    '/posters/south-paw-punch.webp',
    '/posters/little-free-library.webp',
    '/posters/soledad-turkey.webp',
    '/posters/sufferfest.webp',
    '/posters/you-work-I-surf.webp',
    '/posters/locals-summer.webp',
  ],
  [
    '/posters/mailbox-mania.webp',
    '/posters/Lower-Sunset-District.webp',
    '/posters/bread-weed-champs.webp',
    '/posters/butterfly-3k.webp',
    '/posters/leash-lasso-jpg.webp',
    '/posters/meditate-with-coffee.webp',
    '/posters/castle-in-the-sky.webp',
    '/posters/ABCDEFUCKICE.webp',
    '/posters/crabbers-crawl.webp',
    '/posters/melt-ice.webp',
    '/posters/OBF-CIS.webp',
    '/posters/secret-stairs.webp',
  ],
  [
    '/posters/malice.webp',
    '/posters/Camp-Kirklash.webp',
    '/posters/coexist.webp',
    '/posters/sd-chess-and-social.webp',
    '/posters/Nokia-Snake.webp',
    '/posters/fiesta-island.webp',
    '/posters/loma-portal.webp',
    '/posters/lazy-loop.webp',
    '/posters/100.webp',
    '/posters/scavenger-hunt.webp',
    '/posters/zaza-2.webp',
    '/posters/chess-and-social.webp',
  ],
];

const posterImages = Array.from(
  { length: Math.max(...posterColumns.map((column) => column.length)) },
  (_, index) => posterColumns.map((column) => column[index]).filter(Boolean),
).flat();

function PortfolioImage({ imageUrl }: { imageUrl: string }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  
  return (
    <>
      <img
        src={imageUrl}
        alt="Portfolio item"
        className="w-full h-auto block cursor-pointer"
        onClick={() => setLightboxOpen(true)}
      />
      <Lightbox
        isOpen={lightboxOpen}
        imageUrl={imageUrl}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}

export default function Home() {
  return (
    <main>
      <StickyNav />
      <Header />
      
      {/* Portfolio Grid Section */}
      <section className="bg-[#ffffff]">
        <div className="px-3 md:px-6 lg:px-10 py-8 md:ml-24 md:mr-24">
          <div className="columns-2 gap-3 md:gap-6 lg:hidden">
            {posterImages.map((imageUrl) => (
              <div
                key={imageUrl}
                className="mb-3 break-inside-avoid md:mb-6 lg:mb-8"
              >
                <PortfolioImage
                  imageUrl={imageUrl}
                />
              </div>
            ))}
          </div>
          <div className="hidden grid-cols-3 gap-8 lg:grid">
            {posterColumns.map((column, columnIndex) => (
              <div key={columnIndex} className="flex flex-col gap-8">
                {column.map((imageUrl) => (
                  <PortfolioImage key={imageUrl} imageUrl={imageUrl} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
