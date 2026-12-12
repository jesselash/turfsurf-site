'use client';

export default function Hero() {
  return (
    <section className="bg-dark-bg min-h-[500px] md:min-h-[600px] flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Welcome to <span className="text-neon-lime">TURF SURF</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Discover innovative projects, connect with mentors, and elevate your skills through
            our community platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-neon-lime text-dark-bg px-8 py-3 rounded-lg font-semibold hover:bg-white transition-all">
              Explore Portfolio
            </button>
            <button className="border-2 border-neon-lime text-neon-lime px-8 py-3 rounded-lg font-semibold hover:bg-neon-lime hover:text-dark-bg transition-all">
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
