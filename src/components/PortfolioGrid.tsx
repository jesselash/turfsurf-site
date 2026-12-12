'use client';

import PlaceholderImage from './PlaceholderImage';

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'Project Alpha',
    description: 'An innovative web application showcasing modern design principles.',
    category: 'Web Design',
  },
  {
    id: '2',
    title: 'Project Beta',
    description: 'Mobile-first responsive design for digital products.',
    category: 'Mobile App',
  },
  {
    id: '3',
    title: 'Project Gamma',
    description: 'Brand identity and visual design system development.',
    category: 'Branding',
  },
  {
    id: '4',
    title: 'Project Delta',
    description: 'UI/UX design for enterprise software solutions.',
    category: 'UI/UX',
  },
  {
    id: '5',
    title: 'Project Epsilon',
    description: 'Interactive digital experience design and implementation.',
    category: 'Web Design',
  },
  {
    id: '6',
    title: 'Project Zeta',
    description: 'Strategic design consultation and digital transformation.',
    category: 'Consulting',
  },
];

export default function PortfolioGrid() {
  return (
    <section className="bg-dark-bg py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our <span className="text-neon-lime">Portfolio</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Explore our collection of exceptional projects and creative solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {portfolioItems.map((item) => (
            <div
              key={item.id}
              className="group bg-gradient-to-b from-gray-900 to-gray-800 rounded-lg overflow-hidden border border-neon-lime/20 hover:border-neon-lime transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-neon-lime/20"
            >
              <div className="aspect-video w-full">
                <PlaceholderImage
                  width="100%"
                  height="100%"
                  alt={item.title}
                  className="rounded-t-lg"
                />
              </div>
              <div className="p-6">
                <span className="inline-block text-neon-lime text-sm font-semibold mb-2">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold mb-2 group-hover:text-neon-lime transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
