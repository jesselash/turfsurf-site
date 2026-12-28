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
    '/posters/zaza-1.webp',
    '/posters/doggie-portraits.webp',
    '/posters/portals.webp',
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
    '/posters/i-spy.webp',
    '/posters/coexist.webp',
    '/posters/chess-and-social.webp',
    '/posters/Nokia-Snake.webp',
    '/posters/fiesta-island.webp',
    '/posters/loma-portal.webp',
    '/posters/lazy-loop.webp',
    '/posters/100.webp',
    '/posters/scavenger-hunt.webp',
    '/posters/zaza-2.webp',
  ],
];

const posterImages = Array.from(
  { length: Math.max(...posterColumns.map((column) => column.length)) },
  (_, index) => posterColumns.map((column) => column[index]).filter(Boolean),
).flat();

const eagerImageCount = Math.ceil(posterImages.length / 2);

function PortfolioImage({
  imageUrl,
  eager,
}: {
  imageUrl: string;
  eager: boolean;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  
  return (
    <>
      <img
        src={imageUrl}
        alt="Portfolio item"
        className="w-full h-auto block cursor-pointer"
        loading={eager ? 'eager' : 'lazy'}
        onClick={() => setLightboxOpen(true)}
      />
      <Lightbox
        isOpen={lightboxOpen}
        imageUrl={imageUrl}
        imageUrls={posterImages}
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
        <div className="px-3 md:px-6 lg:px-10 py-8 md:ml-24 md:mr-24 md:pt-[30px]">
          <div className="grid grid-cols-2 items-start gap-3 md:gap-6 lg:hidden">
            {[0, 1].map((columnIndex) => (
              <div key={columnIndex} className="flex min-w-0 flex-col gap-3 md:gap-6">
                {posterImages
                  .filter((_, imageIndex) => imageIndex % 2 === columnIndex)
                  .map((imageUrl) => (
                    <PortfolioImage
                      key={imageUrl}
                      imageUrl={imageUrl}
                      eager={posterImages.indexOf(imageUrl) < eagerImageCount}
                    />
                  ))}
              </div>
            ))}
          </div>
          <div className="hidden grid-cols-3 gap-8 lg:grid">
            {posterColumns.map((column, columnIndex) => (
              <div key={columnIndex} className="flex flex-col gap-8">
                {column.map((imageUrl) => (
                  <PortfolioImage
                    key={imageUrl}
                    imageUrl={imageUrl}
                    eager={posterImages.indexOf(imageUrl) < eagerImageCount}
                  />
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
