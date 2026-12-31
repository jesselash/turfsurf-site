'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyNav from '@/components/StickyNav';
import Lightbox from '@/components/Lightbox';

// Portfolio posters
const posterImages = [
  '/posters/chess-and-social.webp',
  '/posters/mailbox-mania.webp',
  '/posters/malice.webp',
  '/posters/zaza-1.webp',
  '/posters/Lower-Sunset-District.webp',
  '/posters/coffee-cycle-tote-bag-v2.webp',
  '/posters/Camp-Kirklash.webp',
  '/posters/doggie-portraits.webp',
  '/posters/bread-weed-champs.webp',
  '/posters/i-spy.webp',
  '/posters/portals.webp',
  '/posters/butterfly-3k.webp',
  '/posters/coexist.webp',
  '/posters/time-travel.webp',
  '/posters/leash-lasso-jpg.webp',
  '/posters/OB-Kickers.webp',
  '/posters/meditate-with-coffee.webp',
  '/posters/Nokia-Snake.webp',
  '/posters/south-paw-punch.webp',
  '/posters/castle-in-the-sky.webp',
  '/posters/fiesta-island.webp',
  '/posters/little-free-library.webp',
  '/posters/ABCDEFUCKICE.webp',
  '/posters/loma-portal.webp',
  '/posters/soledad-turkey.webp',
  '/posters/crabbers-crawl.webp',
  '/posters/lazy-loop.webp',
  '/posters/sufferfest.webp',
  '/posters/melt-ice.webp',
  '/posters/100.webp',
  '/posters/you-work-I-surf.webp',
  '/posters/OBF-CIS.webp',
  '/posters/scavenger-hunt.webp',
  '/posters/locals-summer.webp',
  '/posters/secret-stairs.webp',
  '/posters/zaza-2.webp',
];

const posterColumns = [0, 1, 2].map((columnIndex) =>
  posterImages.filter((_, imageIndex) => imageIndex % 3 === columnIndex),
);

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
        className="block h-auto w-full cursor-pointer transition-[transform,box-shadow] duration-300 lg:hover:relative lg:hover:z-10 lg:hover:scale-[1.02] lg:hover:shadow-[0_4px_16px_0_rgba(0,0,0,0.15)]"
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
