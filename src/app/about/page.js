import siteConfig from '@/config/siteConfig';
import Img from '@/components/Img';
export const metadata = { title: 'About', description: `Meet ${siteConfig.artist}, professional bridal makeup artist.` };

export default function About() {
  const a = siteConfig.about;
  return (
    <div className="section wrap grid gap-10 md:grid-cols-2">
      <div className="aspect-[4/5] overflow-hidden rounded-3xl"><Img src={siteConfig.aboutImage} alt={`Portrait of ${siteConfig.artist}`} /></div>
      <div>
        <h1 className="text-5xl">Meet {siteConfig.artist}</h1>
        <p className="mt-4 text-ink/80">{a.intro}</p>
        <h2 className="mt-8 text-3xl">Experience</h2><p className="mt-2 text-ink/80">{a.experience}</p>
        <h2 className="mt-8 text-3xl">Expertise</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">{a.expertise.map((e) => <li key={e}>{e}</li>)}</ul>
        <h2 className="mt-8 text-3xl">Philosophy</h2><p className="mt-2 text-ink/80">{a.philosophy}</p>
      </div>
    </div>
  );
}
