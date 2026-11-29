'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import siteConfig from '@/config/siteConfig';
import { bookLink } from '@/lib/whatsapp';

export const links = [['Home', '/'], ['About', '/about/'], ['Services', '/services/'], ['Gallery', '/gallery/'], ['Packages', '/packages/'], ['Contact', '/contact/']];

export default function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-rose/10 bg-ivory/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-2xl font-semibold text-rose">{siteConfig.name}</Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map(([l, h]) => (
            <Link key={h} href={h} className={`text-sm transition hover:text-rose ${path === h ? 'text-rose' : ''}`}>{l}</Link>
          ))}
          <a href={bookLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-[40px] !px-5">Book now</a>
        </nav>
      </div>
    </header>
  );
}
