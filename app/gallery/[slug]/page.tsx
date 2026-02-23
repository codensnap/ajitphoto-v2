import { notFound } from 'next/navigation';
import Hero from '@/components/Hero';
import PhotoGrid from '@/components/PhotoGrid';
import type { Photo } from '@/components/PhotoGrid';
import Link from 'next/link';

// Regional gallery data structure
const regionalGalleries: Record<string, {
  name: string;
  description: string;
  photos: Photo[];
}> = {
  'arizona-nevada': {
    name: 'Arizona/Nevada',
    description: 'Desert landscapes, red rocks, and dramatic formations from the American Southwest',
    photos: [
      {
        id: 'az-1',
        src: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35',
        alt: 'Arizona desert landscape',
        title: 'Monument Valley',
        width: 1200,
        height: 800,
      },
      {
        id: 'az-2',
        src: 'https://images.unsplash.com/photo-1444080748397-f442aa95c3e5',
        alt: 'Red rock formations',
        title: 'Desert Sunset',
        width: 1200,
        height: 800,
      },
    ],
  },
  'alaska': {
    name: 'Alaska',
    description: 'Glaciers, wilderness, and the untamed beauty of America\'s last frontier',
    photos: [
      {
        id: 'ak-1',
        src: 'https://images.unsplash.com/photo-1626126525134-fbbc07afb32c',
        alt: 'Alaska glacier',
        title: 'Glacial Beauty',
        width: 1200,
        height: 800,
      },
    ],
  },
  'california': {
    name: 'California',
    description: 'From coastal cliffs to Sierra Nevada peaks',
    photos: [
      {
        id: 'ca-1',
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
        alt: 'California mountains',
        title: 'Sierra Nevada',
        width: 1200,
        height: 800,
      },
    ],
  },
  'new-england': {
    name: 'New England',
    description: 'Autumn foliage, rocky coastlines, and historic charm',
    photos: [
      {
        id: 'ne-1',
        src: 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63',
        alt: 'New England fall',
        title: 'Autumn Colors',
        width: 1200,
        height: 800,
      },
    ],
  },
  'hawaii': {
    name: 'Hawaii',
    description: 'Tropical paradise with volcanic landscapes and pristine beaches',
    photos: [
      {
        id: 'hi-1',
        src: 'https://images.unsplash.com/photo-1542259009477-d625272157b7',
        alt: 'Hawaii coastline',
        title: 'Hawaiian Paradise',
        width: 1200,
        height: 800,
      },
    ],
  },
  'intimate-landscapes': {
    name: 'Intimate Landscapes',
    description: 'Close-up details revealing nature\'s intricate beauty',
    photos: [
      {
        id: 'il-1',
        src: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d',
        alt: 'Forest detail',
        title: 'Nature\'s Details',
        width: 1200,
        height: 800,
      },
    ],
  },
  'utah': {
    name: 'Utah',
    description: 'Red rock country, arches, and canyon landscapes',
    photos: [
      {
        id: 'ut-1',
        src: 'https://images.unsplash.com/photo-1531961086086-54f566729a46',
        alt: 'Utah red rocks',
        title: 'Canyon Country',
        width: 1200,
        height: 800,
      },
    ],
  },
  'new-mexico': {
    name: 'New Mexico',
    description: 'High desert landscapes and ancient geological wonders',
    photos: [
      {
        id: 'nm-1',
        src: 'https://images.unsplash.com/photo-1589802829985-817e51171b92',
        alt: 'New Mexico desert',
        title: 'Desert Sky',
        width: 1200,
        height: 800,
      },
    ],
  },
  'rocky-mountains': {
    name: 'Rocky Mountains',
    description: 'Majestic peaks, alpine meadows, and pristine wilderness',
    photos: [
      {
        id: 'rm-1',
        src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b',
        alt: 'Rocky Mountains',
        title: 'Mountain Majesty',
        width: 1200,
        height: 800,
      },
    ],
  },
  'new-zealand': {
    name: 'New Zealand',
    description: 'Fjords, mountains, and emerald landscapes',
    photos: [
      {
        id: 'nz-1',
        src: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad',
        alt: 'New Zealand landscape',
        title: 'Milford Sound',
        width: 1200,
        height: 800,
      },
    ],
  },
  'panoramas': {
    name: 'Panoramas',
    description: 'Sweeping vistas and wide-angle views',
    photos: [
      {
        id: 'pan-1',
        src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
        alt: 'Panoramic view',
        title: 'Wide Horizon',
        width: 1200,
        height: 800,
      },
    ],
  },
  'south-america': {
    name: 'South America',
    description: 'Patagonia, Andes, and diverse South American landscapes',
    photos: [
      {
        id: 'sa-1',
        src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
        alt: 'South America landscape',
        title: 'Patagonian Beauty',
        width: 1200,
        height: 800,
      },
    ],
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const gallery = regionalGalleries[slug];

  if (!gallery) {
    return {
      title: 'Gallery Not Found',
    };
  }

  return {
    title: `${gallery.name} Gallery - Ajit Photography`,
    description: gallery.description,
  };
}

export default async function RegionalGalleryPage({ params }: PageProps) {
  const { slug } = await params;
  const gallery = regionalGalleries[slug];

  if (!gallery) {
    notFound();
  }

  return (
    <div>
      <Hero
        title={gallery.name}
        subtitle={gallery.description}
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Back to Gallery Link */}
          <Link
            href="/gallery"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8 font-medium"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to All Galleries
          </Link>

          {/* Photo Count */}
          <div className="mb-8">
            <p className="text-gray-600">
              {gallery.photos.length} {gallery.photos.length === 1 ? 'photo' : 'photos'} in this collection
            </p>
          </div>

          {/* Photo Grid */}
          <PhotoGrid photos={gallery.photos} columns={3} />

          {/* Placeholder Info */}
          <div className="mt-16 text-center p-8 bg-blue-50 rounded-lg max-w-4xl mx-auto">
            <h3 className="font-bold text-lg mb-2">Add Your Photos</h3>
            <p className="text-gray-700 text-sm">
              Replace these placeholder images with actual {gallery.name} photographs.
              Update the <code className="bg-white px-2 py-1 rounded">photos</code> array
              in <code className="bg-white px-2 py-1 rounded">app/gallery/[slug]/page.tsx</code>
              for the '{slug}' region.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// Generate static params for all gallery pages
export async function generateStaticParams() {
  return Object.keys(regionalGalleries).map((slug) => ({
    slug,
  }));
}
