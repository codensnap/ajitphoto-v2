import Hero from '@/components/Hero';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact - Ajit Photography',
  description: 'Get in touch about prints, exhibitions, or collaborations',
};

export default function ContactPage() {
  return (
    <div>
      <Hero
        title="Contact"
        subtitle="Let's start a conversation"
      />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
              <p className="text-gray-600 mb-8">
                Whether you're interested in purchasing prints, discussing exhibition opportunities,
                or just want to say hello, I'd love to hear from you.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Prints & Licensing</h3>
                  <p className="text-gray-600">
                    All photographs are available as limited edition fine art prints.
                    Custom sizes and framing options available.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">Exhibitions & Shows</h3>
                  <p className="text-gray-600">
                    Interested in featuring my work? Check out upcoming{' '}
                    <a href="/shows" className="text-blue-600 hover:underline">
                      shows and exhibitions
                    </a>.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">Response Time</h3>
                  <p className="text-gray-600">
                    I typically respond to inquiries within 2-3 business days.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
