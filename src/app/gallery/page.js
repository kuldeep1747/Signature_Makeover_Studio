import Gallery from '@/components/Gallery';
export const metadata = { title: 'Bridal Gallery', description: 'Traditional and modern bridal looks, engagement, party makeup and hairstyling.' };

export default function GalleryPage() {
  return (<div className="section wrap"><h1 className="mb-8 text-5xl">Gallery</h1><Gallery /></div>);
}
