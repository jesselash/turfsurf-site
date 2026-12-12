import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact | Turf Surf',
  description: 'Get in touch with the Turf Surf team.',
};

export default function Contact() {
  return (
    <div className="bg-dark-bg min-h-screen py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get in <span className="text-neon-lime">Touch</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Have a question or proposal? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>

          {/* Contact Information */}
          <div>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-neon-lime mb-2">Email</h3>
                <p className="text-gray-300">
                  <a
                    href="mailto:hello@turfsurf.com"
                    className="hover:text-neon-lime transition-colors"
                  >
                    hello@turfsurf.com
                  </a>
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-neon-lime mb-2">Phone</h3>
                <p className="text-gray-300">
                  <a href="tel:+1234567890" className="hover:text-neon-lime transition-colors">
                    +1 (234) 567-890
                  </a>
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-neon-lime mb-4">Follow Us</h3>
                <div className="space-y-2">
                  <a href="#" className="block text-gray-300 hover:text-neon-lime transition-colors">
                    Twitter
                  </a>
                  <a href="#" className="block text-gray-300 hover:text-neon-lime transition-colors">
                    LinkedIn
                  </a>
                  <a href="#" className="block text-gray-300 hover:text-neon-lime transition-colors">
                    Instagram
                  </a>
                </div>
              </div>

              <div className="pt-8 border-t border-neon-lime/20">
                <h3 className="text-2xl font-bold text-neon-lime mb-2">Response Time</h3>
                <p className="text-gray-300">
                  We typically respond to inquiries within 24 hours during business days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
