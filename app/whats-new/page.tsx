import Hero from '@/components/Hero';
import PhotoGrid from '@/components/PhotoGrid';
import type { Photo } from '@/components/PhotoGrid';

const recentPhotos: Photo[] = [
  {
    id: 'new1',
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b',
    alt: 'Recent mountain landscape',
    title: 'Alpine Sunset',
    category: 'Mountains',
    width: 1200,
    height: 800,
  },
  {
    id: 'new2',
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
    alt: 'Recent forest scene',
    title: 'Autumn Forest',
    category: 'Forests',
    width: 1200,
    height: 800,
  },
];

export const metadata = {
  title: "What's New - Ajit Photography",
  description: 'Latest additions to the photography collection',
};

export default function WhatsNewPage() {
  return (
    <div>
      <Hero
        title="What's New"
        subtitle="Latest additions to the collection"
      />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover the most recent photographs added to the collection. Each piece
              represents new explorations and captures of nature's beauty.
            </p>
          </div>

          <PhotoGrid photos={recentPhotos} columns={3} />

          <div className="mt-12 text-center p-8 bg-blue-50 rounded-lg">
            <p className="text-gray-700">
              📝 <strong>Coming Soon:</strong> This page will showcase the latest photographs
              as they're added to the collection. Add new images and update this page regularly
              to keep visitors engaged.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
