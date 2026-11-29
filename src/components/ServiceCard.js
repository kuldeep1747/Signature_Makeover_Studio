import Img from './Img';
import { bookLink } from '@/lib/whatsapp';

export default function ServiceCard({ s }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-rose/10">
      <div className="aspect-[4/3]"><Img src={s.image} alt={s.title} /></div>
      <div className="p-5">
        <h3 className="text-2xl text-ink">{s.title}</h3>
        <p className="mt-1 text-sm text-ink/70">{s.desc}</p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-rose">Starting {s.price}</p>
          <a href={bookLink(s.title)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-[40px] !px-5">Book now</a>
        </div>
      </div>
    </article>
  );
}
