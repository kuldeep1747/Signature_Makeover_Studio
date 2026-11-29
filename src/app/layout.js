import './globals.css';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import siteConfig from '@/config/siteConfig';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BottomNav from '@/components/BottomNav';

const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' });
const body = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-body' });

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: `${siteConfig.name} | Bridal Makeup Artist`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: { title: siteConfig.name, description: siteConfig.description, type: 'website', url: siteConfig.siteUrl },
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#FBF6F0' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="pb-20 md:pb-0">
        <Header />
        <main>{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
