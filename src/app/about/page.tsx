import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'About | Turf Surf',
  description: 'Learn more about Turf Surf Studio.',
};

export default function About() {
  return (
    <main className="min-h-screen bg-white text-[#222]">
      <PageHeader title="About" active="about" />

      <section className="px-6 py-20 sm:px-8 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-2xl">More about Turf Surf Studio coming soon.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
