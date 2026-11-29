'use client';
import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import siteConfig from '@/config/siteConfig';
import Img from './Img';

export default function Gallery({ limit }) {
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(null);
  const all = siteConfig.gallery.filter((g) => cat === 'All' || g.cat === cat);
  const items = limit ? all.slice(0, limit) : all;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div>
      {!limit && (
        <div className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0" role="tablist">
          {siteConfig.galleryCategories.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`shrink-0 rounded-full border px-5 py-2 text-sm transition ${cat === c ? 'border-rose bg-rose text-white' : 'border-rose/30 text-rose'}`}>{c}</button>
          ))}
        </div>
      )}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {items.map((g, i) => (
          <li key={g.id} className={`overflow-hidden rounded-2xl ${i % 5 === 0 ? 'aspect-[3/4]' : 'aspect-square'}`}>
            <button className="h-full w-full" onClick={() => setOpen(g)} aria-label={`View ${g.title}`}><Img src={g.src} alt={g.title} /></button>
          </li>
        ))}
      </ul>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.title} className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4" onClick={() => setOpen(null)}>
          <button className="absolute right-4 top-4 text-white" aria-label="Close preview"><X className="h-8 w-8" /></button>
          <div className="aspect-[3/4] max-h-[85vh] overflow-hidden rounded-2xl" onClick={(e) => e.stopPropagation()}><Img src={open.src} alt={open.title} /></div>
        </div>
      )}
    </div>
  );
}
