'use client';

import { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyNav from '@/components/StickyNav';
import Lightbox from '@/components/Lightbox';

// Portfolio grid data - 36 items with their aspect ratios matching the Figma design
const portfolioGrid = [
  // Column 1
  { id: 1, aspectRatio: '277/420' },
  { id: 2, aspectRatio: '1886/2400' },
  { id: 3, aspectRatio: '1080/1350' },
  { id: 4, aspectRatio: '339/338' },
  { id: 5, aspectRatio: '3277/4096' },
  { id: 6, aspectRatio: '1800/2604' },
  { id: 7, aspectRatio: '1080/1350' },
  { id: 8, aspectRatio: '339/367' },
  { id: 9, aspectRatio: '1080/1440' },
  { id: 10, aspectRatio: '2480/3508' },
  { id: 11, aspectRatio: '1080/1350' },
  { id: 12, aspectRatio: '1080/1350' },
  // Column 2
  { id: 13, aspectRatio: '327/299' },
  { id: 14, aspectRatio: '2160/2749' },
  { id: 15, aspectRatio: '2400/3106' },
  { id: 16, aspectRatio: '3218/4096' },
  { id: 17, aspectRatio: '367/404' },
  { id: 18, aspectRatio: '338/426' },
  { id: 19, aspectRatio: '340/337' },
  { id: 20, aspectRatio: '1585/2449' },
  { id: 21, aspectRatio: '2430/3078' },
  { id: 22, aspectRatio: '2526/3200' },
  { id: 23, aspectRatio: '1785/2526' },
  { id: 24, aspectRatio: '2160/2700' },
  // Column 3
  { id: 25, aspectRatio: '339/564' },
  { id: 26, aspectRatio: '1080/1350' },
  { id: 27, aspectRatio: '1080/1350' },
  { id: 28, aspectRatio: '3234/4096' },
  { id: 29, aspectRatio: '1080/1350' },
  { id: 30, aspectRatio: '2305/2881' },
  { id: 31, aspectRatio: '1080/1350' },
  { id: 32, aspectRatio: '1080/1350' },
  { id: 33, aspectRatio: '1080/1350' },
  { id: 34, aspectRatio: '2160/3040' },
  { id: 35, aspectRatio: '339/409' },
  { id: 36, aspectRatio: '1080/1350' },
];

// Free dog images from Unsplash
const dogImages = [
  'https://images.unsplash.com/photo-1633722715463-d30628519ce0?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1633722715463-d30628519ce0?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1534361322935-d33e08dd23c5?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=1000&fit=crop',
  'https://images.unsplash.com/photo-1546527868-ccbb7ee1dac2?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1633722715463-d30628519ce0?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1540573133985-87b6da9d7f92?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=1000&fit=crop',
  'https://images.unsplash.com/photo-1633722715463-d30628519ce0?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1534351590531-bbf63ad52a54?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1633722715463-d30628519ce0?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1546527868-ccbb7ee1dac2?w=800&h=1000&fit=crop',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=1000&fit=crop',
  'https://images.unsplash.com/photo-1633722715463-d30628519ce0?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1540573133985-87b6da9d7f92?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1534351590531-bbf63ad52a54?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1612023782955-51b3dba40613?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1633722715463-d30628519ce0?w=800&h=1000&fit=crop',
  'https://images.unsplash.com/photo-1546527868-ccbb7ee1dac2?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=1000&fit=crop',
  'https://images.unsplash.com/photo-1633722715463-d30628519ce0?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1534361322935-d33e08dd23c5?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1540573133985-87b6da9d7f92?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1612023782955-51b3dba40613?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1633722715463-d30628519ce0?w=800&h=1000&fit=crop',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1534351590531-bbf63ad52a54?w=800&h=1000&fit=crop',
  'https://images.unsplash.com/photo-1546527868-ccbb7ee1dac2?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1633722715463-d30628519ce0?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1612023782955-51b3dba40613?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=1000&fit=crop',
  'https://images.unsplash.com/photo-1540573133985-87b6da9d7f92?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1633722715463-d30628519ce0?w=600&h=800&fit=crop',
  'https://images.unsplash.com/photo-1534361322935-d33e08dd23c5?w=600&h=600&fit=crop',
];

function PortfolioImage({ imageUrl, aspectRatio }: { imageUrl: string; aspectRatio: string }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  
  return (
    <>
      <div
        className="bg-[#e0e0e0] rounded-lg overflow-hidden w-full relative group cursor-pointer"
        style={{ aspectRatio }}
        onClick={() => setLightboxOpen(true)}
      >
        <Image
          src={imageUrl}
          alt="Portfolio item"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#111111] opacity-0 group-hover:opacity-10 transition-opacity duration-200" />
      </div>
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
      <section className="bg-[#ffffff] py-8" style={{ marginLeft: '96px', marginRight: '96px' }}>
        <div className="mx-auto">
          {/* 3-column masonry grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-max">
            {/* Column 1 */}
            <div className="flex flex-col gap-8">
              {portfolioGrid.slice(0, 12).map((item) => (
                <PortfolioImage
                  key={item.id}
                  imageUrl={dogImages[item.id % dogImages.length]}
                  aspectRatio={item.aspectRatio}
                />
              ))}
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-8">
              {portfolioGrid.slice(12, 24).map((item) => (
                <PortfolioImage
                  key={item.id}
                  imageUrl={dogImages[item.id % dogImages.length]}
                  aspectRatio={item.aspectRatio}
                />
              ))}
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-8">
              {portfolioGrid.slice(24, 36).map((item) => (
                <PortfolioImage
                  key={item.id}
                  imageUrl={dogImages[item.id % dogImages.length]}
                  aspectRatio={item.aspectRatio}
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
