import PageHeader from '@/components/PageHeader';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact | Turf Surf',
  description: 'Get in touch with the Turf Surf team.',
};

export default function Contact() {
  return (
    <main className="bg-white">
      <PageHeader title="Contact" />

      <section className="bg-white px-6 pt-16 pb-16 md:px-12 md:pt-40 md:pb-28">
        <div className="max-w-[1080px] mx-auto">
          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
