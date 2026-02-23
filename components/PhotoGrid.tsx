import Image from 'next/image';
import Link from 'next/link';

export interface Photo {
  id: string;
  src: string;
  alt: string;
  title?: string;
  category?: string;
  width: number;
  height: number;
}

interface PhotoGridProps {
  photos: Photo[];
  columns?: 2 | 3 | 4;
}

export default function PhotoGrid({ photos, columns = 3 }: PhotoGridProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
  };

  return (
    <div className={`grid grid-cols-1 ${gridCols[columns]} gap-6`}>
      {photos.map((photo) => (
        <Link
          key={photo.id}
          href={`/photo/${photo.id}`}
          className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-100 hover:shadow-xl transition-shadow duration-300"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {photo.title && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h3 className="text-white font-medium">{photo.title}</h3>
              {photo.category && (
                <p className="text-gray-300 text-sm mt-1">{photo.category}</p>
              )}
            </div>
          )}
        </Link>
      ))}
    </div>
  );
}
