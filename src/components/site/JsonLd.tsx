import { CHURCH, SERVICES } from '@/lib/content';

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export const churchLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Church',
  name: CHURCH.name,
  alternateName: 'LICC',
  url: CHURCH.url,
  logo: `${CHURCH.url}/icon.png`,
  image: `${CHURCH.url}/images/photos/hero.jpg`,
  slogan: 'Where grace lifts',
  email: CHURCH.email,
  telephone: CHURCH.phones.map((p) => `+234${p.replace(/\D/g, '').slice(1)}`),
  address: { '@type': 'PostalAddress', streetAddress: `${CHURCH.venue}, ${CHURCH.address}`, addressLocality: 'Ibadan', addressRegion: 'Oyo', addressCountry: 'NG' },
  sameAs: CHURCH.socials.map((s) => s.href),
  event: SERVICES.filter((s) => s.day === 'Sunday').map((s) => ({ '@type': 'Event', name: s.name, eventSchedule: { '@type': 'Schedule', byDay: 'https://schema.org/Sunday', startTime: s.time, repeatFrequency: 'P1W' } })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${CHURCH.url}${it.path}` })),
});
