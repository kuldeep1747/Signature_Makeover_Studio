'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Sparkles, Image as Gallery, CalendarHeart, Phone, MessageCircle } from 'lucide-react';
import siteConfig from '@/config/siteConfig';
import { waLink } from '@/lib/whatsapp';

const items = [[Home, 'Home', '/'], [Sparkles, 'Services', '/services/'], [Gallery, 'Gallery', '/gallery/'], [CalendarHeart, 'Booking', '/contact/#booking'], [Phone, 'Contact', '/contact/']];

export default function BottomNav() {
  const path = usePathname();
  return (
    <>
      <a href={waLink(`Hello ${siteConfig.name}, I would like to know more.`)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg md:bottom-6 md:right-6">
        <MessageCircle className="h-7 w-7" />
      </a>
      <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-40 border-t border-rose/15 bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <ul className="grid grid-cols-5">
          {items.map(([Icon, label, href]) => {
            const active = href.split('#')[0] === path && !href.includes('#');
            return (
              <li key={label}>
                <Link href={href} className={`flex h-16 flex-col items-center justify-center gap-1 text-[11px] ${active ? 'text-rose' : 'text-ink/60'}`}>
                  <Icon className="h-5 w-5" aria-hidden />{label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
