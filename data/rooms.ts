import type { Room } from '@/types';

export const rooms: Room[] = [
  {
    id: 'classic-queen',
    name: 'Classic Queen',
    description: 'Cozy queen bed, AC, ensuite, perfect for couples or solo travelers.',
    amenities: ['AC', 'Wi‑Fi', 'Queen bed', 'Ensuite'],
    price: 2499,
    image: '/images/room-1.svg',
    alt: 'Classic Queen room with window and greenery view'
  },
  {
    id: 'garden-deluxe',
    name: 'Garden Deluxe',
    description: 'Spacious room with sit-out and garden views; calm and airy.',
    amenities: ['AC', 'Wi‑Fi', 'Queen bed', 'Ensuite'],
    price: 2999,
    image: '/images/room-2.svg',
    alt: 'Garden Deluxe room facing a green courtyard'
  },
  {
    id: 'family-suite',
    name: 'Family Suite',
    description: 'Two interconnected rooms with ample space for small families.',
    amenities: ['AC', 'Wi‑Fi', 'Queen bed', 'Ensuite'],
    price: 3999,
    image: '/images/room-3.svg',
    alt: 'Family Suite with seating area and bright interiors'
  }
];

