import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact | Turf Surf',
  description: 'Get in touch with the Turf Surf team.',
};

export default function Contact() {
  return (
    <main className="bg-dark-bg">
      <Header />
      
      <section className="bg-dark-bg px-6 py-16 md:px-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          {/* Title Section */}
          <div className="mb-20 px-4">
            <p className="text-xs uppercase font-semibold tracking-wide text-dark-text mb-4">
              Turf Surf Studio
            </p>
            <h1 className="text-7xl md:text-8xl font-black" style={{ textShadow: '0px 2px 0px #CCFF00' }}>
              Contact
            </h1>
          </div>

          {/* Form Container - Centered and constrained width */}
          <div className="max-w-2xl mx-auto px-4">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
