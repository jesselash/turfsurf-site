import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import MentorshipGallery from '@/components/MentorshipGallery';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'Mentorship | Turf Surf',
  description: 'Meet the Turf Surf mentorship community and explore recent mentee work.',
};

const mentees = [
  {
    name: 'Kayden Pham',
    status: 'Hired',
    school: 'SDSU',
    bio: 'Kayden graduated from San Diego Statue University with a BA in Graphic Design.',
    image: '/mentorship/people/kayden.png',
    labelColor: 'bg-white',
  },
  {
    name: 'Victor Contreras',
    status: 'Open to work',
    school: 'SDSU',
    image: '/mentorship/people/victor.png',
    labelColor: 'bg-neon-lime',
  },
  {
    name: 'Audrey Hill',
    status: 'Hired',
    school: 'USD',
    image: '/mentorship/people/audrey.png',
    labelColor: 'bg-white',
  },
  {
    name: 'Christa Kloha',
    status: 'Hired',
    school: 'UCSD',
    image: '/mentorship/people/christa.png',
    labelColor: 'bg-white',
  },
];

const testimonials = [
  {
    quote: 'Jesse consistently brings a thoughtful, collaborative energy to every project, which makes working together inspiring, impactful, and—let’s be honest—a lot of fun.',
    name: 'Viv',
    role: 'Designer',
    image: '/mentorship/testimonials/viv.png',
    side: true,
  },
  {
    quote: 'Jesse’s knowledge of design is incredibly broad, and every time we meet, he introduces me to new styles, design history, and ways of thinking that have expanded my own perspective as a designer. I appreciate that he genuinely cares about our growth, not just as designers in the program, but as people beginning our careers.',
    name: 'Kayden Pham',
    role: 'Mentee',
    image: '/mentorship/testimonials/kayden.png',
    side: false,
  },
  {
    quote: 'That fact that we landed with such an incredible logo that reflects the vision and spirit of the company (without any of those values written down) speaks to your incredible capability for pushing through ambiguity.',
    name: 'Mike',
    role: 'Extremely Decent',
    image: '/mentorship/testimonials/mike.png',
    side: true,
  },
];

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <rect width="24" height="24" rx="2" fill="currentColor" />
      <path
        d="M6.5 9.2H3.8v8.2h2.7V9.2ZM5.15 8.05a1.56 1.56 0 1 0 0-3.12 1.56 1.56 0 0 0 0 3.12ZM19.9 12.7c0-2.45-1.32-3.6-3.08-3.6a2.66 2.66 0 0 0-2.42 1.33V9.2h-2.7v8.2h2.7v-4.55c0-1.2.23-2.36 1.72-2.36 1.47 0 1.49 1.38 1.49 2.44v4.47h2.7l-.01-4.7h-.4Z"
        fill="white"
      />
    </svg>
  );
}

export default function Mentorship() {
  return (
    <main className="overflow-hidden bg-white text-[#222]">
      <PageHeader title="Mentorship" active="mentorship" />

      <section className="relative bg-white px-5 pb-16 pt-20 sm:px-8 md:pb-24 md:pt-[120px]">
        <Image
          src="/mentorship/frog.png"
          alt=""
          width={640}
          height={651}
          className="pointer-events-none absolute right-5 top-[-42px] z-10 w-20 -rotate-6 md:left-[44%] md:right-auto md:top-[-66px] md:w-32"
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 lg:grid-cols-[581px_minmax(0,1fr)] lg:gap-[7.5%]">
          <div>
            <div className="text-[26px] leading-[1.05] sm:text-[32px]">
              <p>Is graphic design your passion?</p>
              <p>Looking to grow your career?</p>
              <p className="font-bold">We’re your people.</p>
            </div>
            <p className="mt-7 text-lg leading-[1.55] sm:text-2xl">
              We run a small, grassroots mentorship program focused on developing on the job skills
              while volunteering our design services for local community organizations. The senior
              design staff who run this program do so to help grow the next generation of designers,
              so that our craft might continue to flourish.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex h-[51px] w-[200px] items-center justify-center rounded-full bg-neon-lime text-base font-bold uppercase text-[#222] hover:bg-[#222] hover:text-neon-lime"
            >
              Say howdy!
            </Link>
          </div>
          <div className="overflow-hidden rounded-[7px] border border-[#d0d1d6] bg-[#cdcfd5] shadow-[0_8px_23px_rgba(0,0,0,0.15),0_2px_2px_rgba(0,0,0,0.1)]">
            <div className="flex h-6 items-center gap-2 px-3">
              <span className="h-2 w-2 rounded-full bg-[#ff6159]" />
              <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            </div>
            <div className="relative">
              <Image
                src="/mentorship/video-call.png"
                alt="Turf Surf mentors and mentees meeting over a video call"
                width={1024}
                height={587}
                className="h-auto w-full"
                priority
              />
              <span className="absolute inset-0 bg-neon-lime mix-blend-color" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 md:py-20">
        <div className="relative mx-auto grid max-w-[1200px] gap-8 md:grid-cols-3">
          <div className="flex min-h-[220px] items-center bg-neon-lime px-8 md:min-h-[240px]">
            <h2 className="text-[28px] leading-[1.1] sm:text-[32px]">
              Grow your portfolio with real client work
            </h2>
          </div>
          <div className="flex min-h-[220px] items-center bg-neon-lime px-8 md:min-h-[240px]">
            <h2 className="text-[28px] leading-[1.1] sm:text-[32px]">
              Get 1-on-1 mentorship with senior designers
            </h2>
          </div>
          <div className="flex min-h-[220px] items-center bg-neon-lime px-8 md:min-h-[240px]">
            <h2 className="text-[28px] leading-[1.1] sm:text-[32px]">
              Build community with other local designers
            </h2>
          </div>
          <span className="absolute -left-6 top-[-24px] hidden h-12 w-12 bg-[#313131] md:block" aria-hidden="true" />
          <span className="absolute bottom-[-34px] left-[53.5%] hidden h-12 w-12 bg-[#313131] md:block" aria-hidden="true" />
          <span className="absolute -right-6 top-24 hidden h-12 w-12 bg-[#313131] md:block" aria-hidden="true" />
        </div>
      </section>

      <section className="bg-white px-5 pb-8 pt-16 sm:px-8 md:pb-12 md:pt-20">
        <h2 className="mb-12 text-center text-[32px] font-bold leading-none tracking-[-0.02em] md:mb-16">
          Mentees past and present
        </h2>
        <div className="mx-auto grid max-w-[1664px] grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {mentees.map((mentee) => (
            <article key={mentee.name} className="relative min-w-0 bg-white">
              <div className="aspect-[2500/3498] w-full overflow-hidden bg-[#d9d9d9]">
                <Image
                  src={mentee.image}
                  alt={`${mentee.name}, Turf Surf mentee`}
                  width={2500}
                  height={3498}
                  className="h-full w-full object-cover grayscale"
                  sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, 25vw"
                />
              </div>
              <div className="absolute -left-3 -top-3 flex flex-wrap gap-3">
                <span className={`px-4 py-3 text-base font-bold uppercase text-[#111] sm:text-lg xl:text-[24px] ${mentee.labelColor}`}>
                  {mentee.status}
                </span>
                <span className={`px-4 py-3 text-base font-bold uppercase text-[#111] sm:text-lg xl:text-[24px] ${mentee.labelColor}`}>
                  {mentee.school}
                </span>
              </div>
              <div className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[28px] font-bold leading-none sm:text-[32px]">{mentee.name}</h3>
                  <span className="shrink-0 pt-1 text-[#222]/40" aria-label="LinkedIn profile unavailable">
                    <LinkedInMark />
                  </span>
                </div>
                {mentee.bio && (
                  <p className="mt-3 text-base leading-[1.4] sm:text-lg">{mentee.bio}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <MentorshipGallery />

      <section className="bg-neon-lime px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-[1344px] items-center gap-5 lg:grid-cols-[326px_minmax(0,652px)_326px]">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className={`bg-[#111] text-white ${
                testimonial.side
                  ? `px-8 py-4 ${index === 0 ? 'lg:order-1' : 'lg:order-3'}`
                  : 'px-8 py-7 lg:order-2 lg:px-16 lg:py-8'
              }`}
            >
              <p
                className={
                  testimonial.side
                    ? 'text-[10px] leading-[1.3]'
                    : 'text-[15px] leading-[1.4] sm:text-base'
                }
              >
                {testimonial.quote}
              </p>
              <div className={`flex items-center ${testimonial.side ? 'mt-3 gap-1.5' : 'mt-6 gap-2'}`}>
                <Image
                  src={testimonial.image}
                  alt=""
                  width={testimonial.side ? 32 : 64}
                  height={testimonial.side ? 32 : 64}
                  className={`${testimonial.side ? 'h-8 w-8' : 'h-16 w-16'} rounded-full object-cover`}
                />
                <div className={testimonial.side ? 'text-[9px] leading-tight' : 'text-base leading-tight'}>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="mt-1 text-white/80">{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
