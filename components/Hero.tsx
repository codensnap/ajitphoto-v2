import Image from 'next/image';

interface HeroProps {
  title: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function Hero({ title, subtitle, imageSrc, imageAlt }: HeroProps) {
  return (
    <section className={`relative py-16 md:py-24 flex items-center justify-center overflow-hidden ${!imageSrc ? 'bg-white' : ''}`}>
      {imageSrc && (
        <>
          <Image
            src={imageSrc}
            alt={imageAlt || title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/40" />
        </>
      )}

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className={`text-3xl md:text-5xl font-bold mb-4 ${imageSrc ? 'text-white' : 'text-gray-900'}`}>
          {title}
        </h1>
        {subtitle && (
          <p className={`text-base md:text-lg ${imageSrc ? 'text-gray-200' : 'text-gray-600'}`}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
