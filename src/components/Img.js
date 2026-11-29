import { Sparkles } from 'lucide-react';
// Shows the photo if `src` is set; otherwise a soft placeholder tile.
export default function Img({ src, alt, className = '' }) {
  if (src) return <img src={src} alt={alt} loading="lazy" decoding="async" className={`h-full w-full object-cover ${className}`} />;
  return (
    <div role="img" aria-label={alt} className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-blush via-ivory to-petal/60 ${className}`}>
      <Sparkles className="h-8 w-8 text-rose/40" aria-hidden />
    </div>
  );
}
