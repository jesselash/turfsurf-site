'use client';

import Image from 'next/image';
import { useState } from 'react';

const logoTiles = [
  {
    name: 'Wealthfront',
    src: '/about/logos/wealthfront.svg',
    background: '#4840BB',
    textColor: '#FFFFFF',
    role: 'Senior Staff Designer',
    years: '2025 - Present',
    width: 150,
    height: 140,
    imageClassName: 'w-[28%]',
  },
  {
    name: 'Turf Surf',
    src: '/logo.svg',
    background: '#CEFF00',
    textColor: '#11181F',
    role: 'Founder',
    years: '2026 - Present',
    width: 1300,
    height: 1300,
    imageClassName: 'h-[77px] w-auto brightness-0 md:h-[126px]',
  },
  {
    name: 'Nav',
    src: '/about/logos/nav.jpg',
    background: '#10151E',
    textColor: '#FFFFFF',
    role: 'Design Lead',
    years: '2023 - 2025',
    width: 1152,
    height: 840,
    imageClassName: 'h-full w-full object-cover',
  },
  {
    name: 'Step',
    src: '/about/logos/step.jpg',
    background: '#FFFFFF',
    textColor: '#11181F',
    role: 'Lead Product Designer',
    years: '2022 - 2023',
    width: 1152,
    height: 840,
    imageClassName: 'h-full w-full object-cover',
  },
  {
    name: 'Square',
    src: '/about/logos/square.svg',
    background: '#006AFF',
    textColor: '#FFFFFF',
    role: 'Senior Product Designer',
    years: '2017 - 2022',
    width: 135,
    height: 135,
    imageClassName: 'w-[24%]',
  },
  {
    name: 'NASA',
    src: '/about/logos/nasa.svg',
    background: '#E4002B',
    textColor: '#FFFFFF',
    role: 'Volunteer Designer',
    years: '2020 - 2021',
    width: 308,
    height: 86,
    imageClassName: 'w-[52%]',
  },
  {
    name: 'Mesosphere',
    src: '/about/logos/mesosphere.jpg',
    background: '#10151E',
    textColor: '#FFFFFF',
    role: 'Product Designer',
    years: '2015 - 2017',
    width: 652,
    height: 368,
    imageClassName: 'h-full w-full scale-50 object-cover',
  },
  {
    name: 'H1 Studio',
    src: '/about/logos/h1-studio.svg',
    background: '#11181F',
    textColor: '#FFFFFF',
    role: 'Designer',
    years: '2013 - 2014',
    width: 279,
    height: 120,
    imageClassName: 'w-[48%]',
  },
  {
    name: 'Grooveshark',
    src: '/about/logos/grooveshark.jpg',
    background: '#EC8522',
    textColor: '#FFFFFF',
    role: 'Product Designer',
    years: '2011 - 2013',
    width: 1152,
    height: 840,
    imageClassName: 'h-full w-full scale-[1.2] object-cover',
  },
];

export default function AboutLogoGrid() {
  const [activeTile, setActiveTile] = useState<string | null>(null);

  return (
    <section
      aria-label="Selected client work"
      className="grid grid-cols-2 md:grid-cols-3"
    >
      {logoTiles.map((tile) => {
        const isActive = activeTile === tile.name;

        return (
          <article
            key={tile.name}
            className={`relative aspect-[1152/840] items-center justify-center overflow-hidden outline-none ${
              tile.name === 'Grooveshark' ? 'hidden md:flex' : 'flex'
            }`}
            style={{
              backgroundColor: tile.background,
              color: tile.textColor,
            }}
            tabIndex={0}
            aria-label={`${tile.name}: ${tile.role}, ${tile.years}`}
            onFocus={() => setActiveTile(tile.name)}
            onBlur={() => setActiveTile(null)}
            onPointerEnter={() => setActiveTile(tile.name)}
            onPointerLeave={() => setActiveTile((current) =>
              current === tile.name ? null : current,
            )}
          >
            <Image
              src={tile.src}
              alt={`${tile.name} logo`}
              width={tile.width}
              height={tile.height}
              className={`${tile.imageClassName} transition-opacity duration-200 ${
                isActive ? 'opacity-20' : 'opacity-100'
              }`}
              sizes="(max-width: 767px) 50vw, 33vw"
            />
            <div
              className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-3 pb-3 text-[8px] font-bold uppercase leading-tight transition-opacity duration-200 sm:px-5 sm:pb-5 sm:text-[10px] lg:px-8 lg:pb-6 lg:text-[14px] ${
                isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
              aria-hidden={!isActive}
            >
              <span>{tile.role}</span>
              <span className="whitespace-nowrap">{tile.years}</span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
