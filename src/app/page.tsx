import PlaceholderImage from '@/components/PlaceholderImage';

export default function Home() {
  const portfolioItems = Array.from({ length: 24 }, (_, i) => i + 1);

  return (
    <main className="bg-dark-bg">
      {/* Hero Section */}
      <section className="bg-dark-bg py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                A brand design studio focused on making cool <span className="text-neon-lime">shit</span> for our community.
              </h1>
              <p className="text-gray-400 text-lg mb-8">
                We create bold, vibrant designs that stand out. From visual identity to digital experiences.
              </p>
              <button className="bg-neon-lime text-dark-bg px-8 py-3 rounded-lg font-semibold hover:bg-white transition-all">
                Get in touch →
              </button>
            </div>
            <div>
              <PlaceholderImage width={400} height={400} />
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="bg-dark-bg px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Our Work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {portfolioItems.map((item) => (
              <div key={item} className="group cursor-pointer hover:opacity-80 transition-opacity">
                <PlaceholderImage width={300} height={300} />
                <p className="text-gray-400 text-sm mt-3">Project {item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
