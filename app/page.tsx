import Hero from '@/components/Hero';
import FeatureIcons from '@/components/FeatureIcons';
import CTASection from '@/components/CTASection';
import RoomCard from '@/components/RoomCard';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import VideoSection from '@/components/VideoSection';
import Script from 'next/script';
import MapBlock from '@/components/MapBlock';
import { rooms } from '@/data/rooms';
import { reviews } from '@/data/reviews';

export default function HomePage() {
  return (
    <div className="">
      <Hero />

      <section id="amenities" className="section">
        <div className="container">
          <h2 className="font-display text-3xl md:text-4xl mb-6">Amenities</h2>
          <FeatureIcons />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="flex items-end justify-between mb-6">
            <h2 className="font-display text-3xl md:text-4xl">Rooms</h2>
            <a className="text-primary hover:underline" href="/rooms" aria-label="View all rooms">
              View all
            </a>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.slice(0, 3).map((room) => (
              <RoomCard key={room.id} room={room} />)
            )}
          </div>
        </div>
      </section>

      <section id="walkthrough" className="section">
        <div className="container">
          <VideoSection />
        </div>
      </section>

      <section id="reviews" className="section">
        <div className="container">
          <h2 className="font-display text-3xl md:text-4xl mb-6">What Guests Say</h2>
          <TestimonialCarousel items={reviews} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CTASection />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <MapBlock />
        </div>
      </section>
      <Script id="ld-lodging" type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'LodgingBusiness',
          name: 'Runway Retreat',
          url: 'https://runwayretreat.example.com',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Bajpe',
            addressRegion: 'Karnataka',
            addressCountry: 'IN'
          },
          telephone: '+918000000000',
          geo: { '@type': 'GeoCoordinates', latitude: 12.961, longitude: 74.891 },
          image: ['https://runwayretreat.example.com/images/og-home.png']
        })}
      </Script>
    </div>
  );
}
