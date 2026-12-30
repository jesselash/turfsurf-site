'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import TransitionLink from './TransitionLink';

type SiteNavProps = {
  active?: 'about' | 'contact' | 'mentorship';
};

export default function SiteNav({ active }: SiteNavProps) {
  const pathname = usePathname();
  const resolvedActive =
    active ??
    (pathname === '/about'
      ? 'about'
      : pathname === '/mentorship'
        ? 'mentorship'
        : undefined);

  return (
    <nav className="site-nav flex w-full items-center justify-between px-3 py-5 md:px-10">
      <TransitionLink
        href="/"
        className="inline-block text-sm font-semibold uppercase tracking-wide"
      >
        <Image
          src="/logo.svg"
          alt="Turf Surf Studio"
          width={32}
          height={32}
          className="h-8 w-8 brightness-0"
        />
      </TransitionLink>
      <div className="flex gap-4 text-xs font-semibold uppercase tracking-wide md:gap-10 md:text-sm">
        <TransitionLink
          href="/about"
          className={
            resolvedActive === 'about' ? 'underline' : 'hover:underline'
          }
        >
          ABOUT
        </TransitionLink>
        <TransitionLink
          href="/mentorship"
          className={
            resolvedActive === 'mentorship'
              ? 'underline'
              : 'hover:underline'
          }
        >
          MENTORSHIP
        </TransitionLink>
      </div>
    </nav>
  );
}
