import Image from 'next/image';
import type { Metadata } from 'next';
import { Car, Clock, MapPin, MonitorPlay } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { CHURCH, IMG, SERVICES, tel } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Plan a visit',
  description: `Visit LICC at ${CHURCH.venue}, ${CHURCH.address}. Sundays: School of the Spirit 7:30 AM, Worship Service 8:30 AM.`,
  alternates: { canonical: '/visit' },
};

export default function VisitPage() {
  return (
    <>
      <PageHero
        tag="Plan a visit"
        crumbs={[{ name: 'Plan a visit', path: '/visit' }]}
        title={<>We’d love to <span className="serif-accent text-emerald">welcome you.</span></>}
        intro={<p>Join us on Sunday at 7:30 AM for the School of the Spirit and 8:30 AM for the Worship Service at {CHURCH.venue}, Samonda, Ibadan.</p>}
        aside={<div className="flex flex-wrap gap-3 lg:justify-end"><ButtonLink href={CHURCH.mapsHref} variant="signal">Get directions</ButtonLink><ButtonLink href={CHURCH.live} variant="light">Or watch online</ButtonLink></div>}
      />
      <section className="bg-paper pb-[clamp(4rem,8vw,7rem)]" data-header-theme="light">
        <div className="container-x grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="media-frame relative min-h-[22rem]" data-mask-reveal>
            <Image src={IMG.arrival} alt="Members arriving at church on a Sunday morning" fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
          </div>
          <div className="grid gap-4">
            {[
              { icon: Clock, t: 'Sunday services', d: 'School of the Spirit · 7:30 AM\nWorship Service · 8:30 AM' },
              { icon: MapPin, t: CHURCH.venue, d: CHURCH.address },
              { icon: MonitorPlay, t: 'Can’t make it in person?', d: 'Every service is also streamed live on our YouTube channel.' },
            ].map((b) => (
              <div key={b.t} className="rounded-sm bg-card p-7 ring-1 ring-rule" data-reveal>
                <b.icon className="text-emerald" aria-hidden="true" />
                <h2 className="mt-5 text-[1.4rem] tracking-[-0.03em]">{b.t}</h2>
                <p className="mt-2 whitespace-pre-line text-slate">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y-sm bg-paper" aria-labelledby="map-title" data-header-theme="light">
        <div className="container-x">
          <h2 id="map-title" className="text-h2" data-split>How to find us.</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="overflow-hidden rounded-sm ring-1 ring-rule">
              <iframe title={`Map: ${CHURCH.venue}, ${CHURCH.address}`} src={CHURCH.mapsEmbed} className="block aspect-[16/10] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="grid content-start gap-4" data-reveal>
              <p className="flex gap-3 text-slate"><Car className="shrink-0 text-emerald" aria-hidden="true" />{CHURCH.venue} is by the Old Airport Bus Stop on U.I. Road, Samonda.</p>
              <ButtonLink href={CHURCH.mapsHref} variant="ink" className="w-fit">Open in Google Maps</ButtonLink>
              <p className="text-sm text-slate">Need help finding us? Call <a className="num text-ink underline underline-offset-2" href={tel(CHURCH.phones[0])}>{CHURCH.phones[0]}</a>.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="on-dark section-y bg-ink" aria-labelledby="week-title" data-header-theme="dark">
        <div className="container-x">
          <h2 id="week-title" className="text-h2 text-white" data-split>During the week.</h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-sm bg-white/10 md:grid-cols-3">
            {SERVICES.filter((s) => s.day !== 'Sunday').map((s) => (
              <li key={s.name} className="bg-ink p-7" data-reveal>
                <p className="text-sm text-mist">{s.day} · {s.mode}</p>
                <p className="mt-3 text-[1.5rem] tracking-[-0.03em] text-white">{s.name}</p>
                <p className="num mt-6 text-3xl tracking-[-0.04em] text-signal">{s.time}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
