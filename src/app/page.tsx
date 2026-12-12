import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  // Portfolio items data - in production, this would come from CMS or API
  const portfolioItems = Array.from({ length: 36 }).map((_, i) => ({
    id: i,
    aspectRatio: i % 5 === 0 ? '1/1.3' : i % 7 === 0 ? '1/0.8' : '1/1.2',
  }));

  return (
    <main className="bg-dark-bg">
      <Header />
      
      {/* Portfolio Grid Section */}
      <section className="bg-dark-bg px-6 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          {/* 3-column masonry grid on desktop, 2 on tablet, 1 on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-max">
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                className="bg-placeholder-grey rounded-lg overflow-hidden group cursor-pointer hover:opacity-80 transition-opacity"
                style={{ aspectRatio: item.aspectRatio }}
              >
                <div className="w-full h-full bg-gradient-to-br from-placeholder-grey to-gray-400" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
