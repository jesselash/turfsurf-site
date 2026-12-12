import TeamGrid from '@/components/TeamGrid';

export const metadata = {
  title: 'Mentorship | Turf Surf',
  description:
    'Meet our expert mentorship team and learn from industry professionals.',
};

export default function Mentorship() {
  return (
    <div className="bg-dark-bg min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-900 to-dark-bg py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Learn from <span className="text-neon-lime">Industry Experts</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Our mentorship program connects you with experienced professionals who are passionate
              about helping you grow and succeed in your career.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <TeamGrid />

      {/* CTA Section */}
      <section className="bg-dark-bg py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 border border-neon-lime/30 rounded-lg p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your <span className="text-neon-lime">Journey?</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Connect with our mentors and unlock your potential today.
            </p>
            <button className="bg-neon-lime text-dark-bg px-8 py-3 rounded-lg font-semibold hover:bg-white transition-all">
              Get Started
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
