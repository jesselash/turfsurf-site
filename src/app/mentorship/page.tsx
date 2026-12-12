import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PlaceholderImage from '@/components/PlaceholderImage';

export const metadata = {
  title: 'Mentorship | Turf Surf',
  description: 'Meet the Turf Surf mentorship team and explore our community projects.',
};

export default function Mentorship() {
  const teamMembers = [
    { name: 'Kristina Ormesby', role: 'Creative Director' },
    { name: 'Raven Moss', role: 'Design Lead' },
    { name: 'Jamie Chen', role: 'Community Manager' },
    { name: 'Alex Martinez', role: 'Strategy Lead' },
    { name: 'Taylor Singh', role: 'Visual Designer' },
    { name: 'Morgan Davis', role: 'Brand Strategist' },
  ];

  const projectShowcase = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <main className="bg-dark-bg">
      <Header />

      {/* Mission Section */}
      <section className="bg-dark-bg px-6 py-16 md:px-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs uppercase font-semibold tracking-wide text-gray-500 mb-6">
                Turf Surf Studio
              </p>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Mentorship
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Is graphic design your passion? Looking to grow your career? We&apos;re your people.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                We run a small, grassroots mentorship program focused on developing on the job skills while volunteering our design services for local community organizations. The senior design staff who run this program do so to help grow the next generation of designers, so that our craft might continue to flourish.
              </p>
              <a
                href="/contact"
                className="inline-block bg-neon-lime text-dark-bg px-8 py-3 font-bold text-sm uppercase tracking-wide hover:bg-white transition-colors"
              >
                Say howdy! →
              </a>
            </div>
            <div className="rounded-lg overflow-hidden">
              <PlaceholderImage width={400} height={400} />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-dark-bg px-6 py-16 md:px-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="text-4xl font-bold text-neon-lime">✦</div>
              <h3 className="text-xl font-bold">Grow your portfolio with real client work</h3>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-bold text-neon-lime">✦</div>
              <h3 className="text-xl font-bold">Get 1-on-1 mentorship with senior designers</h3>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-bold text-neon-lime">✦</div>
              <h3 className="text-xl font-bold">Build community with other local designers</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="bg-dark-bg px-6 py-16 md:px-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">
            Mentees past and present
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <div className="mb-4 aspect-square overflow-hidden rounded-lg bg-placeholder-grey">
                  <PlaceholderImage width={300} height={300} />
                </div>
                <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                <p className="text-neon-lime text-sm font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="bg-neon-lime text-dark-bg px-6 py-16 md:px-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Recent work and projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {projectShowcase.map((item) => (
              <div key={item} className="aspect-square bg-dark-bg rounded-lg overflow-hidden hover:opacity-90 transition-opacity">
                <PlaceholderImage width={300} height={300} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-dark-bg px-6 py-16 md:px-12 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to grow with us?</h2>
          <p className="text-gray-400 text-lg mb-8">
            Join our mentorship program and become part of a creative community pushing boundaries.
          </p>
          <a
            href="/contact"
            className="inline-block bg-neon-lime text-dark-bg px-8 py-3 font-bold text-sm uppercase tracking-wide hover:bg-white transition-colors"
          >
            Get started →
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
