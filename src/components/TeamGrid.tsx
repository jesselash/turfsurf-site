'use client';

import PlaceholderImage from './PlaceholderImage';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
}

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Kayden',
    role: 'Lead Mentor',
    bio: 'Expert in product design and UX strategy with 10+ years of experience.',
  },
  {
    id: '2',
    name: 'Soledad',
    role: 'Technical Mentor',
    bio: 'Full-stack developer and open-source contributor passionate about education.',
  },
  {
    id: '3',
    name: 'Jordan',
    role: 'Strategy Mentor',
    bio: 'Business strategist helping founders scale their ventures successfully.',
  },
  {
    id: '4',
    name: 'Alex',
    role: 'Growth Mentor',
    bio: 'Digital marketing specialist focused on sustainable growth strategies.',
  },
  {
    id: '5',
    name: 'Morgan',
    role: 'Design Mentor',
    bio: 'Award-winning designer specializing in brand identity and visual systems.',
  },
  {
    id: '6',
    name: 'Casey',
    role: 'Innovation Mentor',
    bio: 'Serial entrepreneur and innovation consultant helping teams think big.',
  },
];

export default function TeamGrid() {
  return (
    <section className="bg-dark-bg py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our <span className="text-neon-lime">Mentorship</span> Team
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Learn from industry experts and experienced professionals dedicated to your growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group bg-gradient-to-b from-gray-900 to-gray-800 rounded-lg overflow-hidden border border-neon-lime/20 hover:border-neon-lime transition-all duration-300 hover:shadow-lg hover:shadow-neon-lime/20"
            >
              <div className="aspect-square w-full">
                <PlaceholderImage
                  width="100%"
                  height="100%"
                  alt={member.name}
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-1 group-hover:text-neon-lime transition-colors">
                  {member.name}
                </h3>
                <p className="text-neon-lime text-sm font-semibold mb-3">{member.role}</p>
                <p className="text-gray-400 text-sm">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
