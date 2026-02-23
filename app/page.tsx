import Link from 'next/link';
import Hero from '@/components/Hero';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Capturing Nature's Majesty"
        subtitle="Award-winning landscape photography from around the world"
      />

      {/* Featured Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Welcome</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Explore a collection of breathtaking landscape photographs capturing the beauty
            and grandeur of nature from diverse locations around the globe.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Gallery Card */}
            <Link
              href="/gallery"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow group"
            >
              <div className="text-4xl mb-4">📸</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                Gallery
              </h3>
              <p className="text-gray-600">
                Browse through curated collections of landscape photography
              </p>
            </Link>

            {/* Award Winners Card */}
            <Link
              href="/award-winners"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow group"
            >
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                Award Winners
              </h3>
              <p className="text-gray-600">
                View award-winning photographs recognized for their excellence
              </p>
            </Link>

            {/* What's New Card */}
            <Link
              href="/whats-new"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow group"
            >
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                What's New
              </h3>
              <p className="text-gray-600">
                Discover the latest additions to the photography collection
              </p>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
