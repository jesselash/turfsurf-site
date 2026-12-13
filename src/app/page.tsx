'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyNav from '@/components/StickyNav';
import Lightbox from '@/components/Lightbox';

// Portfolio posters
const posterImages = [
  '/posters/100 miles.jpg',
  '/posters/ABCDEFUCKICE.jpg',
  '/posters/BWC Snake.jpg',
  '/posters/Bread Weed Champs.jpg',
  '/posters/Butterfly 3000.jpg',
  '/posters/COEXIST.jpg',
  '/posters/Camp Kirklash.jpg',
  '/posters/Coffee Cycle tote.jpg',
  '/posters/Doggie Portraits.jpg',
  '/posters/Extremely Decent Pizza Box.jpg',
  '/posters/Extremely Decent lgoo.jpg',
  '/posters/Fiesta Island.jpg',
  '/posters/La-Beuh.jpg',
  '/posters/Lazy Loop.jpg',
  '/posters/Leash Lasso.jpg',
  '/posters/Little Free Library.jpg',
  '/posters/Locals Summer.jpg',
  '/posters/Loma Portal.jpg',
  '/posters/Lower Sunset District.jpg',
  '/posters/MELT ICE.jpg',
  '/posters/Mailbox Mania.jpg',
  '/posters/March Malice.jpg',
  '/posters/Meditate with Coffee.png',
  '/posters/OB Kickers.jpg',
  '/posters/OBF415 Ad.jpg',
  '/posters/Portal.jpg',
  '/posters/Presidio in the Sky.jpg',
  '/posters/San Diego Chess and Social.jpg',
  '/posters/Scavenger Hunt.jpg',
  '/posters/Secret Stairs.jpg',
  '/posters/Soledad Crawl.jpg',
  '/posters/Soledad Sufferfest 2024.jpg',
  '/posters/Soledad Sufferfest-2025.jpg',
  '/posters/South-Paw-Punch.jpg',
  '/posters/Time Travel.jpg',
  '/posters/You Work I Surf.jpg',
  '/posters/Zaza botle.jpg',
];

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
          {/* 2-column on mobile, 2-columns on tablet, 3-column on desktop */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 lg:gap-8">
            {/* Column 1 */}
            <div className="flex flex-col gap-3 md:gap-6 lg:gap-8">
              {posterImages.slice(0, 13).map((imageUrl, index) => (
                <PortfolioImage
                  key={index}
                  imageUrl={imageUrl}
                />
              ))}
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-3 md:gap-6 lg:gap-8">
              {posterImages.slice(13, 26).map((imageUrl, index) => (
                <PortfolioImage
                  key={index}
                  imageUrl={imageUrl}
                />
              ))}
            </div>

            {/* Column 3 - hidden on mobile and tablet */}
            <div className="hidden lg:flex lg:flex-col gap-8">
              {posterImages.slice(26, 37).map((imageUrl, index) => (
                <PortfolioImage
                  key={index}
                  imageUrl={imageUrl}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
