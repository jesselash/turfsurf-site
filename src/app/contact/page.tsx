import ContactForm from '@/components/ContactForm';
import PlaceholderImage from '@/components/PlaceholderImage';

export const metadata = {
  title: 'Contact | Turf Surf',
  description: 'Get in touch with the Turf Surf team.',
};

export default function Contact() {
  return (
    <div className="bg-dark-bg min-h-screen py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-block bg-neon-lime/10 border border-neon-lime px-4 py-2 rounded-full mb-4">
            <span className="text-neon-lime text-sm font-semibold">GET IN TOUCH</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-neon-lime">Contact</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Have a project in mind? Let&apos;s talk about how we can help bring your ideas to life.
          </p>
        </div>

        {/* Form and Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>

          {/* Contact Info with decorative elements */}
          <div className="space-y-8">
            {/* Decorative circle */}
            <div className="flex justify-center md:justify-start">
              <div className="w-48 h-48 border-2 border-neon-lime/30 rounded-full flex items-center justify-center">
                <div className="w-32 h-32 border-2 border-neon-lime/20 rounded-full flex items-center justify-center">
                  <span className="text-neon-lime/50 text-2xl">✦</span>
                </div>
              </div>
            </div>

            {/* Contact methods */}
            <div className="space-y-6">
              <div>
                <p className="text-gray-500 text-sm mb-2">EMAIL</p>
                <a
                  href="mailto:hello@turfsurf.com"
                  className="text-white text-lg hover:text-neon-lime transition-colors font-semibold"
                >
                  hello@turfsurf.com
                </a>
              </div>

              <div>
                <p className="text-gray-500 text-sm mb-2">PHONE</p>
                <a href="tel:+1234567890" className="text-white text-lg hover:text-neon-lime transition-colors font-semibold">
                  +1 (234) 567-890
                </a>
              </div>

              <div>
                <p className="text-gray-500 text-sm mb-3">FOLLOW US</p>
                <div className="space-y-2">
                  <a href="#" className="text-white hover:text-neon-lime transition-colors block">
                    Twitter
                  </a>
                  <a href="#" className="text-white hover:text-neon-lime transition-colors block">
                    LinkedIn
                  </a>
                  <a href="#" className="text-white hover:text-neon-lime transition-colors block">
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer message */}
        <div className="border-t border-neon-lime/20 pt-12 text-center">
          <p className="text-gray-400">
            Response time: 24-48 hours
          </p>
        </div>
      </div>
    </div>
  );
}
