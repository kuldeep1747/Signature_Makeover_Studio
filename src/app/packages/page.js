import { Check } from 'lucide-react';
import siteConfig from '@/config/siteConfig';
import { bookLink } from '@/lib/whatsapp';
export const metadata = { title: 'Packages & Pricing', description: 'Bridal, engagement and party makeup packages.' };

export default function Packages() {
  return (
    <div className="section wrap">
      <h1 className="text-5xl">Packages</h1>
      <p className="mt-2 text-ink/60">Prices shown are placeholders. Edit them in siteConfig.js.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {siteConfig.packages.map((p) => (
          <div key={p.name} className={`flex flex-col rounded-3xl p-7 ${p.featured ? 'bg-ink text-ivory' : 'bg-white ring-1 ring-rose/10'}`}>
            <h2 className="text-3xl">{p.name}</h2>
            <p className={`mt-1 text-2xl ${p.featured ? 'text-petal' : 'text-rose'}`}>{p.price}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm">{p.items.map((i) => <li key={i} className="flex gap-2"><Check className="h-4 w-4 shrink-0 translate-y-0.5 text-gold" />{i}</li>)}</ul>
            <a href={bookLink(p.name)} target="_blank" rel="noopener noreferrer" className={`btn mt-6 ${p.featured ? 'bg-petal text-ink' : 'btn-primary'}`}>Book this package</a>
          </div>
        ))}
      </div>
    </div>
  );
}
