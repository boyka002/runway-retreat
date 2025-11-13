export default function MapBlock() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/10">
      <img
        src="/images/map.svg"
        alt="Map showing Runway Retreat in Bajpe, Mangalore"
        className="w-full h-72 object-cover"
        loading="lazy"
      />
      <div className="p-5 flex items-center justify-between">
        <div>
          <p className="font-medium">Runway Retreat</p>
          <p className="text-sm text-slate-700">Bajpe, Mangalore — Near Mangalore Airport</p>
        </div>
        <a
          className="rounded-xl bg-primary text-white px-4 py-2"
          href="https://maps.google.com/?q=Runway%20Retreat%20Bajpe"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on Google Maps
        </a>
      </div>
    </div>
  );
}

