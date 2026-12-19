import { MotionProvider } from '@/components/motion/MotionProvider';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import NotFound from './(site)/not-found';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function RootNotFound() {
  return (
    <MotionProvider>
      <Header />
      <main id="main"><NotFound /></main>
      <Footer />
    </MotionProvider>
  );
}
