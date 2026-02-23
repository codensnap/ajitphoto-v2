import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Ajit Photography</h3>
            <p className="text-sm">
              Award-winning landscape photography capturing the beauty of nature around the world.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Special Collections */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Collections</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/whats-new" className="hover:text-white transition-colors">
                  What's New
                </Link>
              </li>
              <li>
                <Link href="/award-winners" className="hover:text-white transition-colors">
                  Award Winners
                </Link>
              </li>
              <li>
                <Link href="/shows" className="hover:text-white transition-colors">
                  Upcoming Shows
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {currentYear} Ajit Photography. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
