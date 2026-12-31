'use client';

import { useState } from 'react';
import Lightbox from '@/components/Lightbox';

type Mentee = 'Kayden' | 'Victor' | 'Christa';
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
    title: 'A to Z',
    image: '/mentorship/projects/a to z.webp',
    width: 1325,
    height: 2048,
    credits: ['Kayden', 'Victor'],
  },
  {
    title: 'Christa BWC - February',
    image: '/mentorship/projects/christa-bwc-feb.webp',
    width: 1548,
    height: 2048,
    credits: ['Christa'],
  },
  {
    title: 'Christa - March 2026',
    image: '/mentorship/projects/christa-mar-26.webp',
    width: 3249,
    height: 4096,
    credits: ['Christa'],
  },
  {
    title: 'Christa - May 2026',
    image: '/mentorship/projects/christa-may-26.webp',
    width: 1616,
    height: 2048,
    credits: ['Christa'],
  },
  {
    title: 'Kayden - February 2026',
    image: '/mentorship/projects/kayden-feb-26.webp',
    width: 3218,
    height: 4096,
    credits: ['Kayden'],
  },
  {
    title: 'Kayden - July 2026',
    image: '/mentorship/projects/kayden-jul-26.webp',
    width: 1609,
    height: 2048,
    credits: ['Kayden'],
  },
  {
    title: 'Victor - March 2026',
    image: '/mentorship/projects/victor-mar-26.webp',
    width: 828,
    height: 1044,
    credits: ['Victor'],
  },
  {
    title: 'Victor - April 2026',
    image: '/mentorship/projects/victor-apr-26.webp',
    width: 3450,
    height: 4350,
    credits: ['Victor'],
  },
  {
    title: 'Victor - May 2026',
    image: '/mentorship/projects/victor-may-26.webp',
    width: 792,
    height: 1008,
    credits: ['Victor'],
  },
  {
    title: 'Victor - June 2026',
    image: '/mentorship/projects/victor-jun-26.webp',
    width: 3300,
    height: 4200,
    credits: ['Victor'],
  },
  {
    title: 'Victor - July 2026',
    image: '/mentorship/projects/victor-jul-26.webp',
    width: 2400,
    height: 3026,
    credits: ['Victor'],
  },
  {
    title: 'Victor - August 2026',
    image: '/mentorship/projects/victor-aug-26.webp',
    width: 3301,
    height: 4200,
    credits: ['Victor'],
  },
  {
    title: 'Victor - September 2026',
    image: '/mentorship/projects/victor-sep-26.webp',
    width: 2400,
    height: 3026,
    credits: ['Victor'],
  },
  {
    title: 'Victor - October 2026',
    image: '/mentorship/projects/victor-oct-26.webp',
    width: 3300,
    height: 4200,
    credits: ['Victor'],
  },
  {
    title: 'Victor - November 2026',
    image: '/mentorship/projects/victor-nov-26.webp',
    width: 3375,
    height: 4275,
    credits: ['Victor'],
  },
  {
    title: 'Victor - December 2026',
    image: '/mentorship/projects/victor-dec-26.webp',
    width: 2400,
    height: 3040,
    credits: ['Victor'],
  },
];

const filters: Filter[] = ['All', 'Kayden', 'Victor', 'Christa'];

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
                className="mb-5 block w-full cursor-pointer break-inside-avoid bg-transparent text-left hover:bg-transparent sm:mb-6 lg:mb-8 lg:hover:relative lg:hover:z-10"
                aria-label={`Enlarge ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  width={project.width}
                  height={project.height}
                  className="h-auto w-full transition-[transform,box-shadow] duration-300 lg:hover:relative lg:hover:z-10 lg:hover:scale-[1.02] lg:hover:shadow-[0_4px_16px_0_rgba(0,0,0,0.15)]"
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
