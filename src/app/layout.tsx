import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CHURCH } from '@/lib/content';

export const metadata: Metadata = {
  metadataBase: new URL(CHURCH.url),
  title: { default: `${CHURCH.name} (LICC) — Where grace lifts`, template: `%s · LICC` },
  description: `${CHURCH.statement} Join us at ${CHURCH.venue}, Samonda, Ibadan — Sundays at 7:30 AM and 8:30 AM, online and onsite.`,
  applicationName: 'LICC',
  icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon.svg', type: 'image/svg+xml' }, { url: '/icon.png', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  openGraph: { type: 'website', siteName: CHURCH.name, locale: 'en_NG' },
  twitter: { card: 'summary_large_image', site: '@liccng' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#15110c', width: 'device-width', initialScale: 1 };

const motionBoot = `(function(){try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion-ok');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('motion-ok')},3500)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/inter-tight-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
