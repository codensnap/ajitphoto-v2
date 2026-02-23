import Hero from '@/components/Hero';
import PhotoGrid from '@/components/PhotoGrid';
import type { Photo } from '@/components/PhotoGrid';

const awardWinningPhotos: Photo[] = [
  {
    id: 'award1',
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
    alt: 'Award winning mountain photograph',
    title: 'Mountain Majesty',
    category: 'First Place - Landscape Photography Awards 2023',
    width: 1200,
    height: 800,
  },
  {
    id: 'award2',
    src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    alt: 'Award winning coastal photograph',
    title: 'Ocean Dreams',
    category: 'Honorable Mention - International Photography Awards 2022',
    width: 1200,
    height: 800,
  },
];

export const metadata = {
  title: 'Award Winners - Ajit Photography',
  description: 'Award-winning landscape photographs recognized for excellence',
};

export default function AwardWinnersPage() {
  return (
    <div>
      <Hero
        title="Award Winners"
        subtitle="Photographs recognized for excellence"
      />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <p className="text-gray-600 max-w-2xl mx-auto">
              These photographs have been recognized with awards and honors from prestigious
              photography competitions around the world, celebrating technical excellence
              and artistic vision.
            </p>
          </div>

          <PhotoGrid photos={awardWinningPhotos} columns={2} />

          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center">Recognition & Awards</h2>
            <div className="space-y-4">
              <div className="p-6 bg-white shadow-md rounded-lg border-l-4 border-yellow-500">
                <h3 className="font-bold text-lg mb-2">Landscape Photography Awards 2023</h3>
                <p className="text-gray-600">First Place - Mountain Category</p>
              </div>
              <div className="p-6 bg-white shadow-md rounded-lg border-l-4 border-gray-400">
                <h3 className="font-bold text-lg mb-2">International Photography Awards 2022</h3>
                <p className="text-gray-600">Honorable Mention - Seascapes</p>
              </div>
              <div className="mt-8 text-center p-6 bg-blue-50 rounded-lg">
                <p className="text-gray-700 text-sm">
                  📝 Update this section with actual awards and recognition. Each award adds
                  credibility and showcases the quality of the work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
