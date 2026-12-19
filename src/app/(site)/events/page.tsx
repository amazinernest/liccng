import Image from 'next/image';
import type { Metadata } from 'next';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { CHURCH, EVENTS, SERVICES, eventStatus, fmtDate, type ChurchEvent } from '@/lib/content';

export const revalidate = 3600;
export const metadata: Metadata = { title: 'Events', description: 'Conferences, prayer gatherings and special services at LICC, Samonda, Ibadan.', alternates: { canonical: '/events' } };

function EventRow({ e, past }: { e: ChurchEvent; past?: boolean }) {
  return (
    <li className="grid gap-6 border-b border-rule py-8 md:grid-cols-[14rem_1fr_auto] md:items-center" data-reveal>
      <div className="media-frame aspect-[16/10]">
        <Image src={e.image} alt="" fill sizes="(min-width:768px) 14rem, 100vw" className={`object-cover ${past ? 'grayscale-[40%]' : ''}`} />
      </div>
      <div>
        <h3 className="text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight tracking-[-0.03em]">{e.title}</h3>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate">
          <span className="flex items-center gap-1.5"><CalendarDays size={15} aria-hidden="true" />{fmtDate(e.start)}{e.end ? ` – ${fmtDate(e.end)}` : ''}</span>
          <span className="flex items-center gap-1.5"><Clock size={15} aria-hidden="true" />{e.time}</span>
          <span className="flex items-center gap-1.5"><MapPin size={15} aria-hidden="true" />{CHURCH.venue}</span>
        </p>
      </div>
      <span className={`tag w-fit ${past ? '' : 'tag-dot tag-light-dot'}`}>{past ? 'Held' : 'Upcoming'}</span>
    </li>
  );
}

export default function EventsPage() {
  const upcoming = EVENTS.filter((e) => eventStatus(e) === 'upcoming').sort((a, b) => a.start.localeCompare(b.start));
  const past = EVENTS.filter((e) => eventStatus(e) === 'past').sort((a, b) => b.start.localeCompare(a.start));
  return (
    <>
      <PageHero tag="Events" crumbs={[{ name: 'Events', path: '/events' }]} title={<>Gather with us <span className="serif-accent text-emerald">this season.</span></>} intro={<p>Conferences, prayer gatherings and special services at {CHURCH.venue}.</p>} />
      <section className="bg-paper pb-[clamp(4rem,8vw,7rem)]" data-header-theme="light">
        <div className="container-x">
          <h2 className="kicker">Upcoming</h2>
          {upcoming.length ? (
            <ul className="mt-4 border-t border-rule">{upcoming.map((e) => <EventRow key={e.slug} e={e} />)}</ul>
          ) : (
            <div className="mt-4 flex flex-col gap-6 rounded-sm bg-card p-8 ring-1 ring-rule md:flex-row md:items-center md:justify-between md:p-10" data-reveal>
              <div>
                <h3 className="text-h3">New dates are on the way.</h3>
                <p className="mt-2 max-w-xl text-slate">Our next special events will be announced soon. Weekly services continue every week — follow LICC on Instagram or Telegram for announcements.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="https://www.instagram.com/liccng/" variant="ink">Follow on Instagram</ButtonLink>
                <ButtonLink href={CHURCH.socials[3].href} variant="light">Join on Telegram</ButtonLink>
              </div>
            </div>
          )}

          <h2 className="kicker mt-20">Every week</h2>
          <ul className="mt-4 grid gap-px overflow-hidden rounded-sm border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.map((s) => (
              <li key={s.name} className="bg-card p-6" data-reveal>
                <p className="text-sm text-slate">{s.day}</p>
                <p className="mt-2 text-lg tracking-[-0.02em]">{s.name}</p>
                <p className="num mt-4 text-2xl tracking-[-0.04em] text-emerald">{s.time}</p>
              </li>
            ))}
          </ul>

          {past.length > 0 && (
            <>
              <h2 className="kicker mt-20">Earlier this year</h2>
              <ul className="mt-4 border-t border-rule">{past.map((e) => <EventRow key={e.slug} e={e} past />)}</ul>
            </>
          )}
        </div>
      </section>
    </>
  );
}
