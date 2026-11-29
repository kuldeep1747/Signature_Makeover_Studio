import Link from 'next/link';
import { Phone, MapPin, Instagram } from 'lucide-react';
import siteConfig from '@/config/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory/80">
      <div className="wrap grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-petal">{siteConfig.name}</p>
          <p className="mt-2 text-sm">{siteConfig.description}</p>
        </div>
        <ul className="space-y-2 text-sm">
          <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 translate-y-0.5" />{siteConfig.phone}</li>
          <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 translate-y-0.5" />{siteConfig.address}</li>
          <li><a className="flex gap-2 hover:text-petal" href={siteConfig.instagram} target="_blank" rel="noopener noreferrer"><Instagram className="h-4 w-4" />Instagram</a></li>
        </ul>
        <ul className="space-y-2 text-sm">
          {['services', 'gallery', 'packages', 'about', 'contact'].map((p) => (
            <li key={p}><Link href={`/${p}/`} className="capitalize hover:text-petal">{p}</Link></li>
          ))}
        </ul>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
    </footer>
  );
}
