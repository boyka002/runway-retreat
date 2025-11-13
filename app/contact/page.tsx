"use client";
import { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const email = String(data.get('email') || '').trim();
    if (!name || !phone || !email) {
      setStatus('Please fill required fields.');
      return;
    }
    setStatus('Thanks! We will get back to you shortly.');
    form.reset();
  }

  const waMessage = encodeURIComponent(
    'Hello Runway Retreat, I would like to check availability.\nDates: [check-in -> check-out]\nGuests: [number]\n— Sent from website'
  );

  return (
    <div className="section">
      <div className="container max-w-2xl">
        <h1 className="font-display text-4xl md:text-5xl mb-6">Contact & Booking</h1>
        <p className="text-lg text-slate-700 mb-8">
          Tell us your dates and guest count. We’ll respond quickly.
        </p>

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm mb-1" htmlFor="name">Name*</label>
              <input id="name" name="name" required className="w-full rounded-xl border p-3" />
            </div>
            <div>
              <label className="block text-sm mb-1" htmlFor="phone">Phone*</label>
              <input id="phone" name="phone" required className="w-full rounded-xl border p-3" />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="email">Email*</label>
            <input id="email" name="email" type="email" required className="w-full rounded-xl border p-3" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block text-sm mb-1" htmlFor="checkin">Check-in</label>
              <input id="checkin" name="checkin" type="date" className="w-full rounded-xl border p-3" />
            </div>
            <div>
              <label className="block text-sm mb-1" htmlFor="checkout">Check-out</label>
              <input id="checkout" name="checkout" type="date" className="w-full rounded-xl border p-3" />
            </div>
            <div>
              <label className="block text-sm mb-1" htmlFor="guests">Guests</label>
              <input id="guests" name="guests" type="number" min={1} defaultValue={2} className="w-full rounded-xl border p-3" />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="message">Message</label>
            <textarea id="message" name="message" className="w-full rounded-xl border p-3" rows={4} />
          </div>
          {status && <p aria-live="polite" className="text-sm text-green-700">{status}</p>}
          <div className="flex gap-3">
            <button type="submit" className="rounded-xl bg-accent text-white px-5 py-3 hover:opacity-95">Submit</button>
            <a
              className="rounded-xl border px-5 py-3 hover:bg-gray-100"
              href={`https://wa.me/918000000000?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

