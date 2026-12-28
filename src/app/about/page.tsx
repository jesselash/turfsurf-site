import Image from 'next/image';
import AboutLogoGrid from '@/components/AboutLogoGrid';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import TransitionLink from '@/components/TransitionLink';

export const metadata = {
  title: 'About | Turf Surf',
  description:
    'Meet Jesse Lash, the designer behind Turf Surf Studio in San Diego.',
};

export default function About() {
  return (
    <main className="overflow-hidden bg-white text-[#1a1a1a]">
      <PageHeader title="About" active="about" />

      <section className="bg-white px-6 py-16 sm:px-8 md:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1040px] grid-cols-1 items-start gap-12 md:grid-cols-[minmax(0,1.45fr)_minmax(280px,1fr)] md:gap-10 lg:gap-16">
          <div className="text-[19px] leading-[1.25] md:pt-2 lg:text-[20px]">
            <div className="space-y-5">
              <p>
                My name&apos;s Jesse! My day job is doing UI/UX design in tech.
                Because that work tends to skew a bit more strategic and
                systems-oriented, I started Turf Surf as a creative outlet and
                artistic practice that allows me to both metaphorically and
                literally play with a broader palette.
              </p>
              <p>
                I tend to design for local organizations, non-profits, and
                communities I&apos;m passionate about.
              </p>
              <p>
                I love teaching teaching and strive to be a resource for the next
                generation of designers, helping to equip them with the tools
                they need to succeed in their early career. The small mentorship
                program I run is part of that.
              </p>
            </div>

            <div className="mt-10 bg-[#f4ffb8] px-5 py-5 text-[15px] leading-[1.3]">
              <p>
                If you&apos;d like to chat, you can add me on LinkedIn, or
                better yet... say howdy!
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:max-w-[360px] md:max-w-[390px]">
              <TransitionLink
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#ceff00] bg-[#ceff00] px-4 py-3 text-sm font-bold uppercase text-[#111] hover:border-[#111] hover:bg-[#111] hover:text-[#ceff00]"
              >
                Howdy
              </TransitionLink>
              <a
                href="https://www.linkedin.com/in/jesselash/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[#ceff00] bg-white px-4 py-3 text-sm font-bold uppercase text-[#111] hover:border-[#111] hover:bg-[#111] hover:text-white"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#111] text-white group-hover:bg-white group-hover:text-[#111]">
                  <span className="text-[10px] leading-none">in</span>
                </span>
                LinkedIn
              </a>
            </div>
          </div>

          <figure>
            <div className="relative aspect-[2/3] overflow-hidden rounded-[64px] bg-[#f3f3f3] after:pointer-events-none after:absolute after:inset-0 after:rounded-[64px] after:border-[3px] after:border-[#ceff00] after:content-['']">
              <Image
                src="/jesse.webp"
                alt="Jesse Lash, founder of Turf Surf Studio"
                width={1443}
                height={2165}
                className="h-full w-full object-cover"
                priority
                sizes="(max-width: 767px) calc(100vw - 48px), 390px"
              />
            </div>
            <figcaption className="mt-2 text-center text-sm leading-none">
              Photo:{' '}
              <a
                href="https://www.kirklashphotos.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline"
              >
                Kirklash Photos
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <AboutLogoGrid />

      <Footer />
    </main>
  );
}
