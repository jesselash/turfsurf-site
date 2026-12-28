'use client';

import { useState } from 'react';
import Lightbox from '@/components/Lightbox';

type Mentee = 'Kayden' | 'Victor' | 'Audrey' | 'Christa';
type Filter = 'All' | Mentee;

interface Project {
  title: string;
  image: string;
  width: number;
  height: number;
  credits: Mentee[];
}

const projects: Project[] = [
  {
    title: 'Coffee Cycle tote',
    image: '/mentorship/projects/coffee-cycle-tote.png',
    width: 828,
    height: 1044,
    credits: ['Victor'],
  },
  {
    title: 'March Malice',
    image: '/mentorship/projects/march-malice.png',
    width: 1609,
    height: 2048,
    credits: [],
  },
  {
    title: 'Little Free Library',
    image: '/mentorship/projects/little-free-library.png',
    width: 1624,
    height: 2048,
    credits: ['Victor'],
  },
  {
    title: 'South Paw Punch',
    image: '/mentorship/projects/south-paw-punch.png',
    width: 1609,
    height: 2048,
    credits: [],
  },
  {
    title: 'Rolando Village poster',
    image: '/mentorship/projects/rolando-village.png',
    width: 3218,
    height: 4096,
    credits: [],
  },
  {
    title: 'Bread Weed Club challenge',
    image: '/mentorship/projects/bwc-challenge.png',
    width: 3249,
    height: 4096,
    credits: [],
  },
  {
    title: 'Community lettering project',
    image: '/mentorship/projects/community-lettering.png',
    width: 1624,
    height: 2048,
    credits: ['Victor'],
  },
  {
    title: 'Butterfly 3000 poster',
    image: '/mentorship/projects/butterfly-3000.png',
    width: 1548,
    height: 2048,
    credits: [],
  },
  {
    title: 'Fiesta Island',
    image: '/mentorship/projects/fiesta-island.png',
    width: 1325,
    height: 2048,
    credits: ['Victor'],
  },
  {
    title: 'Crabber challenge',
    image: '/mentorship/projects/crabber-challenge.png',
    width: 1624,
    height: 2048,
    credits: ['Victor'],
  },
  {
    title: 'Loma Portal',
    image: '/mentorship/projects/loma-portal.png',
    width: 1616,
    height: 2048,
    credits: [],
  },
];

const filters: Filter[] = ['All', 'Kayden', 'Victor', 'Audrey', 'Christa'];

export default function MentorshipGallery() {
  const [filter, setFilter] = useState<Filter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const visibleProjects = filter === 'All'
    ? projects
    : projects.filter((project) => project.credits.includes(filter));

  return (
    <section className="bg-white px-5 pb-24 pt-16 text-[#222] sm:px-8 md:pb-32 md:pt-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-center md:justify-between">
          <h2 className="text-[32px] font-bold leading-none tracking-[-0.02em]">Recent work</h2>
          <div className="flex flex-wrap gap-3" aria-label="Filter recent work by mentee">
            {filters.map((item) => {
              const selected = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={selected}
                  className={`rounded-full border border-neon-lime px-4 py-2 text-sm font-bold uppercase leading-4 ${
                    selected
                      ? 'bg-neon-lime text-[#111]'
                      : 'bg-white text-[#111]/60 hover:bg-neon-lime hover:text-[#111]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {visibleProjects.length > 0 ? (
          <div className="columns-1 gap-5 sm:columns-2 sm:gap-6 lg:columns-3 lg:gap-8">
            {visibleProjects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="mb-5 block w-full cursor-zoom-in break-inside-avoid overflow-hidden bg-transparent text-left sm:mb-6 lg:mb-8"
                aria-label={`Enlarge ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  width={project.width}
                  height={project.height}
                  className="h-auto w-full"
                  loading={index < 6 ? 'eager' : 'lazy'}
                />
              </button>
            ))}
          </div>
        ) : (
          <p className="border-t border-[#222]/20 py-12 text-lg text-[#222]">
            No projects with verified {filter} credits have been added yet.
          </p>
        )}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          isOpen
          imageUrl={visibleProjects[lightboxIndex].image}
          imageUrls={visibleProjects.map((project) => project.image)}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  );
}
