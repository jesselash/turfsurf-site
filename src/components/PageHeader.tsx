import Link from 'next/link';
import Image from 'next/image';

interface PageHeaderProps {
  title: string;
  active?: 'contact' | 'mentorship';
}

export default function PageHeader({ title, active = title.toLowerCase() as PageHeaderProps['active'] }: PageHeaderProps) {
  return (
    <header className="relative z-10 bg-neon-lime text-black">
      <nav className="flex items-center justify-between px-10 py-5 w-full">
        <Link href="/" className="inline-block">
          <Image
            src="/logo.svg"
            alt="Turf Surf Studio"
            width={48}
            height={48}
            className="h-12 w-auto brightness-0"
          />
        </Link>
        <div className="flex gap-10 font-semibold text-sm uppercase tracking-wide">
          <Link href="/mentorship" className={active === 'mentorship' ? 'underline' : 'hover:underline'}>
            Mentorship
          </Link>
          <Link href="/contact" className={active === 'contact' ? 'underline' : 'hover:underline'}>
            Contact
          </Link>
        </div>
      </nav>

      <div className="px-6 pt-20 md:px-12 md:pl-24 md:pt-16">
        <p className="mb-2 text-sm md:text-base uppercase font-semibold tracking-wide">
          Turf Surf Studio
        </p>
        <h1 className="-mb-[0.12em] translate-y-[calc(0.1em+3px)] text-6xl md:text-9xl font-black leading-none tracking-tight">
          {title}
        </h1>
      </div>
    </header>
  );
}
