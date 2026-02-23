import Hero from '@/components/Hero';
import Link from 'next/link';
import Image from 'next/image';

interface GalleryCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  thumbnail: string;
  photoCount?: number;
}

// Gallery organized by geographic regions, matching the original site structure
const galleryCategories: GalleryCategory[] = [
  {
    id: 'arizona-nevada',
    name: 'Arizona/Nevada',
    slug: 'arizona-nevada',
    description: 'Desert landscapes and dramatic rock formations',
    thumbnail: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35',
    photoCount: 24,
  },
  {
    id: 'alaska',
    name: 'Alaska',
    slug: 'alaska',
    description: 'Glaciers, wilderness, and northern lights',
    thumbnail: 'https://images.unsplash.com/photo-1626126525134-fbbc07afb32c',
    photoCount: 18,
  },
  {
    id: 'california',
    name: 'California',
    slug: 'california',
    description: 'Coastal scenes and mountain ranges',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
    photoCount: 32,
  },
  {
    id: 'new-england',
    name: 'New England',
    slug: 'new-england',
    description: 'Fall foliage and coastal beauty',
    thumbnail: 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63',
    photoCount: 16,
  },
  {
    id: 'hawaii',
    name: 'Hawaii',
    slug: 'hawaii',
    description: 'Tropical paradise and volcanic landscapes',
    thumbnail: 'https://images.unsplash.com/photo-1542259009477-d625272157b7',
    photoCount: 20,
  },
  {
    id: 'intimate-landscapes',
    name: 'Intimate Landscapes',
    slug: 'intimate-landscapes',
    description: 'Close-up details of nature',
    thumbnail: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d',
    photoCount: 28,
  },
  {
    id: 'utah',
    name: 'Utah',
    slug: 'utah',
    description: 'Red rocks and canyon country',
    thumbnail: 'https://images.unsplash.com/photo-1531961086086-54f566729a46',
    photoCount: 26,
  },
  {
    id: 'new-mexico',
    name: 'New Mexico',
    slug: 'new-mexico',
    description: 'High desert and ancient landscapes',
    thumbnail: 'https://images.unsplash.com/photo-1589802829985-817e51171b92',
    photoCount: 14,
  },
  {
    id: 'rocky-mountains',
    name: 'Rocky Mountains',
    slug: 'rocky-mountains',
    description: 'Alpine peaks and pristine wilderness',
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b',
    photoCount: 22,
  },
  {
    id: 'new-zealand',
    name: 'New Zealand',
    slug: 'new-zealand',
    description: 'Fjords, mountains, and emerald lakes',
    thumbnail: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad',
    photoCount: 30,
  },
  {
    id: 'panoramas',
    name: 'Panoramas',
    slug: 'panoramas',
    description: 'Wide-angle vistas and sweeping views',
    thumbnail: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    photoCount: 15,
  },
  {
    id: 'south-america',
    name: 'South America',
    slug: 'south-america',
    description: 'Patagonia, mountains, and diverse landscapes',
    thumbnail: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
    photoCount: 12,
  },
];

export const metadata = {
  title: 'Gallery - Ajit Photography',
  description: 'Browse landscape photography organized by geographic regions',
};

export default function GalleryPage() {
  return (
    <div>
      <Hero
        title="Gallery"
        subtitle="Click on images to enter regional galleries"
      />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Explore landscape photography organized by geographic regions. Each gallery showcases
            the unique character and beauty of different locations around the world.
          </p>

          {/* Regional Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {galleryCategories.map((category) => (
              <Link
                key={category.id}
                href={`/gallery/${category.slug}`}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={category.thumbnail}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Title Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                    {category.photoCount && (
                      <p className="text-sm text-gray-200">{category.photoCount} photos</p>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-600">{category.description}</p>
                  <div className="mt-4 flex items-center text-blue-600 font-medium group-hover:text-blue-700">
                    View Gallery
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Info Box */}
          <div className="mt-16 text-center p-8 bg-blue-50 rounded-lg max-w-4xl mx-auto">
            <p className="text-gray-700">
              📝 <strong>To customize:</strong> Update the regional categories in{' '}
              <code className="bg-white px-2 py-1 rounded text-sm">app/gallery/page.tsx</code>.
              Add your own photos to{' '}
              <code className="bg-white px-2 py-1 rounded text-sm">public/images/</code> and
              create individual gallery pages for each region.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
