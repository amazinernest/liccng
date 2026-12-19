import { LiveBanner } from '@/components/live/LiveBanner';
import { Suspense } from 'react';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { Cursor } from '@/components/motion/Cursor';
import { NavProgress } from '@/components/motion/NavProgress';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { JsonLd, churchLd } from '@/components/site/JsonLd';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <Suspense fallback={null}><NavProgress /></Suspense>
      <Cursor />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
      <LiveBanner />
      <JsonLd data={churchLd()} />
    </MotionProvider>
  );
}
