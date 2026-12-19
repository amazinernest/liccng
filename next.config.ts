import type { NextConfig } from 'next';

const config: NextConfig = {
  // Hostinger's build servers block local worker connections; run build helpers in worker threads instead.
  experimental: { turbopackPluginRuntimeStrategy: 'workerThreads' },
  poweredByHeader: false,
  images: { remotePatterns: [{ protocol: 'https', hostname: 'liccng.org', pathname: '/wp-content/uploads/**' }, { protocol: 'https', hostname: 'i.ytimg.com', pathname: '/vi/**' }], formats: ['image/avif', 'image/webp'], deviceSizes: [380, 640, 828, 1080, 1280, 1600, 1920, 2560], minimumCacheTTL: 60 * 60 * 24 * 30 },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
  async redirects() {
    // Keep links from the old WordPress site working
    return [
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/our-team', destination: '/pastors', permanent: true },
      { source: '/departments', destination: '/ministries#departments', permanent: true },
      { source: '/familylifeaffairs', destination: '/ministries/family-life-affairs', permanent: true },
      { source: '/light-impact-academy-lima', destination: '/ministries/light-impact-academy', permanent: true },
      { source: '/kings-daughters', destination: '/ministries/kings-daughters', permanent: true },
      { source: '/our-events', destination: '/events', permanent: true },
      { source: '/give-online', destination: '/give', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/contacts', destination: '/contact', permanent: true },
    ];
  },
};
export default config;
