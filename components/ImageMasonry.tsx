import Image from 'next/image';

const images = [
  '/images/gallery-1.svg',
  '/images/gallery-2.svg',
  '/images/gallery-3.svg',
  '/images/gallery-4.svg',
  '/images/gallery-5.svg',
  '/images/gallery-6.svg'
];

export default function ImageMasonry() {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
      {images.map((src, i) => (
        <div key={src} className="mb-4 break-inside-avoid rounded-2xl overflow-hidden border border-white/10">
          <Image
            src={src}
            alt={`Runway Retreat gallery image ${i + 1}`}
            width={1200}
            height={800}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}
