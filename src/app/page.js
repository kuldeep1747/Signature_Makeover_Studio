import Link from 'next/link';
import { MessageCircle, CalendarHeart, Star, Instagram, Phone, MapPin, Clock } from 'lucide-react';
import siteConfig from '@/config/siteConfig';
import { waLink } from '@/lib/whatsapp';
import Img from '@/components/Img';
import ServiceCard from '@/components/ServiceCard';
import Gallery from '@/components/Gallery';

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-blush/70 to-ivory">
        <div className="wrap grid items-center gap-10 py-12 md:grid-cols-2 md:py-24">
          <div className="hero-in">
            <p className="font-display text-xl italic text-gold">{siteConfig.name}</p>
            <h1 className="mt-3 text-5xl leading-[1.05] text-ink md:text-7xl">{siteConfig.tagline}</h1>
            <p className="mt-5 max-w-md text-ink/70">Bridal, engagement and party makeup with hairstyling, by {siteConfig.artist}.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact/#booking" className="btn btn-primary"><CalendarHeart className="h-4 w-4" />Book appointment</Link>
              <a href={waLink(`Hello ${siteConfig.name}, I would like to book bridal makeup.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><MessageCircle className="h-4 w-4" />WhatsApp booking</a>
            </div>
          </div>
          <div className="mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-[999px] rounded-b-3xl ring-1 ring-gold/40">
            <Img src={siteConfig.heroImage} alt="Bridal makeup by our artist" />
          </div>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="text-4xl md:text-5xl">Featured services</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.slice(0, 6).map((s) => <ServiceCard key={s.title} s={s} />)}
        </div>
        <Link href="/services/" className="btn btn-ghost mt-8">See all services</Link>
      </section>

      <section className="bg-blush/50 section">
        <div className="wrap">
          <h2 className="text-4xl md:text-5xl">Why brides choose us</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.whyUs.map(([t, d]) => (
              <div key={t} className="border-l-2 border-gold pl-4"><h3 className="text-2xl">{t}</h3><p className="mt-1 text-sm text-ink/70">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="text-4xl md:text-5xl">Client reviews</h2>
        <p className="mt-2 text-sm text-ink/50">Sample content. Replace with real client reviews in siteConfig.js.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {siteConfig.testimonials.map((t) => (
            <figure key={t.name} className="rounded-3xl bg-white p-6 ring-1 ring-rose/10">
              <div className="flex gap-1 text-gold" aria-hidden>{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <blockquote className="mt-3 font-display text-xl">{t.text}</blockquote>
              <figcaption className="mt-4 text-sm text-ink/60">{t.name}, {t.role}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-4xl md:text-5xl">From our Instagram</h2>
          <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Instagram className="h-4 w-4" />Follow</a>
        </div>
        <Gallery limit={6} />
      </section>

      <section className="bg-ink py-12 text-ivory">
        <div className="wrap grid gap-6 md:grid-cols-3">
          <p className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-petal" />{siteConfig.phone}</p>
          <p className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-petal" />{siteConfig.address}</p>
          <p className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-petal" />{siteConfig.hours[0][1]}, {siteConfig.hours[0][0]}</p>
        </div>
      </section>
    </>
  );
}
