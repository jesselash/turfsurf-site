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
      {/* Hero Section - Neon Lime Background */}
      <section className="bg-neon-lime text-dark-bg py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Mentorship</h1>
          <p className="text-dark-bg/80 text-lg max-w-2xl mx-auto">
            Building the next generation of creative leaders. We believe in community, collaboration, and bold thinking.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-dark-bg px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                What we <span className="text-neon-lime">believe in</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                At Turf Surf, we&apos;re not just creating designs—we&apos;re building a community. Our mentorship program is designed to help emerging creatives find their voice and develop their skills in a supportive environment.
              </p>
              <ul className="space-y-4 text-gray-400">
                <li className="flex gap-3">
                  <span className="text-neon-lime font-bold">✓</span>
                  <span>Hands-on creative guidance and feedback</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-neon-lime font-bold">✓</span>
                  <span>Portfolio development support</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-neon-lime font-bold">✓</span>
                  <span>Industry connections and opportunities</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-lg overflow-hidden">
                <PlaceholderImage width={240} height={240} />
              </div>
              <div className="aspect-square rounded-lg overflow-hidden">
                <PlaceholderImage width={240} height={240} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="bg-dark-bg px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">
            Meet our <span className="text-neon-lime">mentors</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <div className="mb-4 aspect-square overflow-hidden rounded-lg bg-gray-800">
                  <PlaceholderImage width={300} height={300} />
                </div>
                <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                <p className="text-neon-lime text-sm font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Showcase - Neon Lime Background */}
      <section className="bg-neon-lime text-dark-bg px-4 sm:px-6 lg:px-8 py-16 md:py-20">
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
      <section className="bg-dark-bg px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to grow with us?</h2>
          <p className="text-gray-400 text-lg mb-8">
            Join our mentorship program and become part of a creative community pushing boundaries.
          </p>
          <a
            href="/contact"
            className="inline-block bg-neon-lime text-dark-bg px-8 py-3 rounded-lg font-semibold hover:bg-white transition-all"
          >
            Get started →
          </a>
        </div>
      </section>
    </main>
  );
}
