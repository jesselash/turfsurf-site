import SiteNav from './SiteNav';

interface PageHeaderProps {
  title: string;
  active?: 'about' | 'contact' | 'mentorship';
}

export default function PageHeader({ title, active = title.toLowerCase() as PageHeaderProps['active'] }: PageHeaderProps) {
  return (
    <header className="relative z-10 bg-neon-lime text-black">
      <SiteNav active={active} />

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
