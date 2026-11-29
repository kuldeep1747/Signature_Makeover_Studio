import siteConfig from '@/config/siteConfig';
import ServiceCard from '@/components/ServiceCard';
export const metadata = { title: 'Services', description: 'Bridal, HD, airbrush, engagement, party makeup, hairstyling and more.' };

export default function Services() {
  return (
    <div className="section wrap">
      <h1 className="text-5xl">Our services</h1>
      <p className="mt-2 text-ink/60">Prices are starting prices and may vary by look.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{siteConfig.services.map((s) => <ServiceCard key={s.title} s={s} />)}</div>
    </div>
  );
}
