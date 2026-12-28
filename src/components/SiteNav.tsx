import Image from 'next/image';
import Link from 'next/link';

type SiteNavProps = {
  active?: 'contact' | 'mentorship';
};

export default function SiteNav({ active }: SiteNavProps) {
  return (
    <nav className="flex w-full items-center justify-between px-3 py-5 md:px-10">
      <Link href="/" className="inline-block">
        <Image
          src="/logo.svg"
          alt="Turf Surf Studio"
          width={48}
          height={48}
          className="h-12 w-auto brightness-0"
        />
      </Link>
      <div className="flex gap-6 text-xs font-semibold uppercase tracking-wide md:gap-10 md:text-sm">
        <Link href="/" className="hover:underline">
          ABOUT
        </Link>
        <Link
          href="/contact"
          className={active === 'contact' ? 'underline' : 'hover:underline'}
        >
          CONTACT
        </Link>
      </div>
    </nav>
  );
}
