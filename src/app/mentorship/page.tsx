import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import MentorshipGallery from '@/components/MentorshipGallery';
import PageHeader from '@/components/PageHeader';
import ParallaxSquares from '@/components/ParallaxSquares';
import LinkedInIcon from '../../../assets/linkedin.svg';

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
    linkedin: 'https://www.linkedin.com/in/kayden-pham-0220b7328/',
  },
  {
    name: 'Victor Contreras',
    status: 'Open to work',
    school: 'SDSU',
    bio: 'Victor graduated from San Diego Statue University with a BA in Graphic Design.',
    image: '/mentorship/people/victor.png',
    labelColor: 'bg-neon-lime',
    linkedin: 'https://www.linkedin.com/in/victor-contreras-19098634b/',
  },
  {
    name: 'Audrey Hill',
    status: 'Hired',
    school: 'USD',
    bio: 'Audrey graduated from the University of San Diego with a BA in Visual Arts, a minor in Art History, and an emphasis in Graphic Design.',
    image: '/mentorship/people/audrey.png',
    labelColor: 'bg-white',
    linkedin: 'https://www.linkedin.com/in/artbyaudreyhill/',
  },
  {
    name: 'Christa Kloha',
    status: 'Open to work',
    school: 'UCSD',
    bio: 'Christa graduated from UC San Diego with a BA in Visual Arts Media.',
    image: '/mentorship/people/christa.png',
    labelColor: 'bg-neon-lime',
    linkedin: 'https://www.linkedin.com/in/christa-kloha/',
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
    quote: 'Jesse has introduced me to new styles, design history, and ways of thinking that have expanded my perspective as a designer. He genuinely cares about our growth, both as designers and as people beginning our careers.',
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

export default function Mentorship() {
  return (
    <main className="overflow-hidden bg-white text-[#222]">
      <PageHeader title="Mentorship" active="mentorship" />

      <section className="bg-white px-5 pb-16 pt-20 sm:px-8 md:pb-24 md:pt-[120px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-8 lg:gap-16">
          <div>
            <p className="text-lg leading-[1.3] sm:text-xl md:text-2xl">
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
          <Image
            src="/mentorship/mentorship.webp"
            alt="Turf Surf mentors and mentees meeting over a video call"
            width={1959}
            height={1255}
            className="h-auto w-full"
            sizes="(max-width: 767px) calc(100vw - 40px), 50vw"
            priority
            unoptimized
          />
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
          <ParallaxSquares />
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
                <span className={`px-4 py-3 text-sm font-bold uppercase leading-4 text-[#111] ${mentee.labelColor}`}>
                  {mentee.status}
                </span>
                <span className={`px-4 py-3 text-sm font-bold uppercase leading-4 text-[#111] ${mentee.labelColor}`}>
                  {mentee.school}
                </span>
              </div>
              <div className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <h4 className="mentee-name">{mentee.name}</h4>
                  <a
                    className="shrink-0 pt-1 opacity-40 transition-opacity hover:opacity-100 focus-visible:opacity-100"
                    href={mentee.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${mentee.name} on LinkedIn`}
                  >
                    <Image src={LinkedInIcon} alt="" width={24} height={24} className="h-6 w-6" />
                  </a>
                </div>
                <p className="mt-3 text-sm leading-[18px]">{mentee.bio}</p>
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
