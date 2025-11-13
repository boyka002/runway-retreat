import RoomCard from '@/components/RoomCard';
import { rooms } from '@/data/rooms';

export const revalidate = 60;

export default function RoomsPage() {
  return (
    <div className="section">
      <div className="container">
        <h1 className="font-display text-4xl md:text-5xl mb-6">Rooms</h1>
        <p className="text-lg text-slate-700 mb-8">
          Cozy, well-appointed rooms with AC, fast Wi‑Fi, and ensuite bathrooms.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </div>
  );
}

