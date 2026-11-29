'use client';
import { useState } from 'react';
import siteConfig from '@/config/siteConfig';
import { waLink } from '@/lib/whatsapp';

const field = 'w-full rounded-2xl border border-rose/20 bg-white px-4 py-3 text-base';

export default function BookingForm() {
  const [errors, setErrors] = useState({});
  function submit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const err = {};
    if (d.name.trim().length < 2) err.name = 'Enter your full name.';
    if (!/^\d{10}$/.test(d.phone.replace(/[\s+-]/g, '').slice(-10)) || d.phone.replace(/\D/g, '').length < 10) err.phone = 'Enter a valid 10-digit phone number.';
    if (!d.date) err.date = 'Choose your event date.';
    else if (new Date(d.date) < new Date(new Date().toDateString())) err.date = 'Date cannot be in the past.';
    setErrors(err);
    if (Object.keys(err).length) return;
    const msg = `Hello ${siteConfig.name}, I would like to book an appointment.\nName: ${d.name}\nPhone: ${d.phone}\nService: ${d.service}\nDate: ${d.date}\nNotes: ${d.notes || '-'}`;
    window.open(waLink(msg), '_blank', 'noopener');
  }
  const Err = ({ k }) => (errors[k] ? <p className="mt-1 text-sm text-red-700" role="alert">{errors[k]}</p> : null);
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div><label htmlFor="name" className="mb-1 block text-sm">Full name</label><input id="name" name="name" autoComplete="name" className={field} /><Err k="name" /></div>
      <div><label htmlFor="phone" className="mb-1 block text-sm">Phone number</label><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={field} /><Err k="phone" /></div>
      <div><label htmlFor="service" className="mb-1 block text-sm">Service</label>
        <select id="service" name="service" className={field}>{siteConfig.services.map((s) => <option key={s.title}>{s.title}</option>)}</select></div>
      <div><label htmlFor="date" className="mb-1 block text-sm">Event date</label><input id="date" name="date" type="date" className={field} /><Err k="date" /></div>
      <div><label htmlFor="notes" className="mb-1 block text-sm">Notes (optional)</label><textarea id="notes" name="notes" rows={3} className={field} /></div>
      <button type="submit" className="btn btn-primary w-full">Send booking on WhatsApp</button>
      <p className="text-xs text-ink/60">Your request opens in WhatsApp so the artist can confirm availability.</p>
    </form>
  );
}
