import { Phone, MapPin, Instagram, Clock, MessageCircle, Mail } from 'lucide-react';
import siteConfig from '@/config/siteConfig';
import { waLink } from '@/lib/whatsapp';
import BookingForm from '@/components/BookingForm';
export const metadata = { title: 'Contact & Booking', description: `Book an appointment with ${siteConfig.name}.` };

export default function Contact() {
  const row = 'flex gap-3';
  return (
    <div className="section wrap grid gap-12 md:grid-cols-2">
      <div>
        <h1 className="text-5xl">Contact</h1>
        <ul className="mt-6 space-y-4">
          <li className={row}><Phone className="h-5 w-5 text-rose" /><a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>{siteConfig.phone}</a></li>
          <li className={row}><MessageCircle className="h-5 w-5 text-rose" /><a href={waLink('Hello, I have a question.')} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
          <li className={row}><Mail className="h-5 w-5 text-rose" /><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          <li className={row}><MapPin className="h-5 w-5 shrink-0 text-rose" /><span>{siteConfig.address} <a className="text-rose underline" href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></span></li>
          <li className={row}><Instagram className="h-5 w-5 text-rose" /><a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li className={row}><Clock className="h-5 w-5 shrink-0 text-rose" /><span>{siteConfig.hours.map(([d, t]) => <span key={d} className="block">{d}: {t}</span>)}</span></li>
        </ul>
      </div>
      <div id="booking" className="scroll-mt-24 rounded-3xl bg-white p-6 ring-1 ring-rose/10 md:p-8">
        <h2 className="mb-5 text-4xl">Book an appointment</h2>
        <BookingForm />
      </div>
    </div>
  );
}
