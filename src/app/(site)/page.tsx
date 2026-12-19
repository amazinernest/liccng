import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight, CalendarDays, MapPin, Smartphone } from 'lucide-react';
import { Hero } from '@/components/home/Hero';
import { Marquee } from '@/components/home/Marquee';
import { ConnectRail } from '@/components/home/ConnectRail';
import { YouTube } from '@/components/home/YouTube';
import { getVideos } from '@/lib/youtube';
import { ButtonLink } from '@/components/ui/Button';
import { CHURCH, EVENTS, IMG, MINISTRIES, PASTORS, SERVICES, eventStatus, fmtDate } from '@/lib/content';


export const metadata: Metadata = {
  title: { absolute: `${CHURCH.name} (LICC) — Where grace lifts` },
  alternates: { canonical: '/' },
};

export const revalidate = 900;

export default async function HomePage() {
  const [latest] = await getVideos(1);
  const upcoming = EVENTS.filter((e) => eventStatus(e) === 'upcoming');
  const highlights = (upcoming.length ? upcoming : [...EVENTS].reverse()).slice(0, 3);
  const lead = PASTORS[0];

  return (
    <>
      <Hero />
      <Marquee items={['Where grace lifts', CHURCH.motto, 'Welcome home', 'Pursuing God’s presence', 'Growing in truth', 'Living with purpose']} />

      {/* Who we are */}
      <section className="section-y bg-paper" aria-labelledby="intro-title" data-header-theme="light">
        <div className="container-x grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20">
          <div>
            <span className="tag tag-dot tag-light-dot" data-reveal>Who we are</span>
            <h2 id="intro-title" className="sr-only">Who we are</h2>
            <p className="mt-8 max-w-[22ch] text-statement" data-scrub-words>{CHURCH.statement}</p>
            <p className="mt-8 font-serif text-[1.6rem] italic text-emerald" data-reveal>{CHURCH.motto}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6" data-reveal>
              <ButtonLink href="/about" variant="ink">About LICC</ButtonLink>
              <Link href="/pastors" className="link-u inline-block py-2 text-sm font-medium">Meet our pastors</Link>
            </div>
          </div>
          <div className="relative">
            <div className="media-frame aspect-[4/5] w-[78%]" data-mask-reveal>
              <Image src={IMG.joy} alt="A member of the congregation smiling and waving during worship" fill sizes="(min-width:1024px) 32vw, 78vw" className="object-cover object-[40%_30%]" />
            </div>
            <div className="media-frame absolute bottom-[-8%] right-0 aspect-[4/3] w-[56%] border-[6px] border-paper shadow-pop" data-mask-reveal>
              <Image src={IMG.congregation2} alt="Worshippers seated together during a service" fill sizes="(min-width:1024px) 24vw, 56vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <ConnectRail
        cards={[
          { title: 'Plan a visit', text: 'Service times, directions and what to expect on your first Sunday.', href: '/visit', image: IMG.arrival },
          { title: 'Listen to sermons', text: 'Catch up on recent messages, online or on Telegram.', href: '/sermons', image: IMG.listening },
          { title: 'Get involved', text: 'Find a ministry or department to serve in.', href: '/ministries', image: IMG.involved },
          { title: 'Give online', text: 'Tithes and offerings by transfer or USSD.', href: '/give', image: IMG.giving },
          { title: 'Watch live', text: 'Join every service online, wherever you are.', href: CHURCH.live, image: IMG.worshipTeam, external: true },
        ]}
      />

      {/* Weekly rhythm — sticky stacked cards */}
      <section className="section-y bg-paper pt-0" aria-labelledby="rhythm-title" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:h-fit">
            <span className="tag tag-dot tag-light-dot" data-reveal>Weekly services</span>
            <h2 id="rhythm-title" className="mt-5 text-h2" data-split>A rhythm of worship, Word and prayer.</h2>
            <p className="mt-6 max-w-md text-slate" data-reveal>Every gathering is open to you — in person at {CHURCH.venue}, or online.</p>
            <div className="media-frame mt-10 hidden aspect-[16/11] lg:block" data-mask-reveal>
              <Image src={IMG.worship} alt="A worshipper with hands raised during a service" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <ol className="relative grid gap-5">
            {SERVICES.map((s, i) => (
              <li key={s.name} className="sticky rounded-sm border border-rule bg-card p-6 shadow-card md:p-10" style={{ top: `calc(var(--header-h) + 1.5rem + ${i * 1.1}rem)` }}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="num rounded-[2px] bg-signal px-2 py-1 text-xs text-ink">{String(i + 1).padStart(2, '0')}</span>
                  <span className="tag">{s.day}</span>
                  <span className="text-sm text-slate">{s.mode}</span>
                </div>
                <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
                  <h3 className="text-h3">{s.name}</h3>
                  <p className="num text-[clamp(1.8rem,3.4vw,2.6rem)] leading-none tracking-[-0.04em] text-emerald">{s.time}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* This week's message */}
      <section className="on-dark section-y relative overflow-hidden bg-ink" aria-labelledby="msg-title" data-header-theme="dark">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <span className="tag tag-dark tag-dot" data-reveal>This week’s message</span>
            <h2 id="msg-title" className="mt-5 text-h2 text-white" data-split>{latest.title}</h2>
            <p className="mt-5 text-lead text-mist" data-reveal>Latest from our YouTube channel · {fmtDate(latest.published.slice(0, 10))}</p>
            <p className="mt-6 max-w-md text-[#d9d0c0]" data-reveal>Catch the latest message and be encouraged, strengthened, and inspired.</p>
            <div className="mt-8 flex flex-wrap gap-3" data-reveal>
              <ButtonLink href="/sermons" variant="signal">More sermons</ButtonLink>
              <ButtonLink href={CHURCH.telegramSermons} variant="ghost-dark">Sermons on Telegram</ButtonLink>
            </div>
          </div>
          <div data-reveal><YouTube id={latest.id} title={latest.title} /></div>
        </div>
      </section>

      {/* Ministries */}
      <section className="section-y bg-paper" aria-labelledby="min-title" data-header-theme="light">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="tag tag-dot tag-light-dot" data-reveal>Ministries</span>
              <h2 id="min-title" className="mt-5 max-w-[18ch] text-h2" data-split>A place for every season of life.</h2>
            </div>
            <div data-reveal><ButtonLink href="/ministries" variant="light">Ministries & departments</ButtonLink></div>
          </div>
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {MINISTRIES.map((m, i) => (
              <li key={m.slug} data-reveal>
                <Link href={`/ministries#${m.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-sm bg-ink text-white" data-cursor="View">
                  <Image src={m.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(21,17,12,0.85),rgba(21,17,12,0.05)_60%)]" />
                  <span className="num absolute left-5 top-5 text-sm text-signal">0{i + 1}</span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                    <span className="text-[1.7rem] leading-tight tracking-[-0.03em]">{m.name}</span>
                    <ArrowUpRight className="shrink-0 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lead pastor */}
      <section className="section-y rule-t bg-paper" aria-labelledby="lead-title" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
          <figure className="min-w-0">
            <div className="media-frame aspect-[4/5] bg-paper-2" data-mask-reveal>
              <Image src={lead.photo} alt={`Portrait of ${lead.name}`} fill sizes="(min-width:1024px) 34vw, 100vw" className="object-cover object-top" />
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4 text-sm"><span className="font-medium">{lead.name}</span><span className="text-slate">{lead.role}</span></figcaption>
          </figure>
          <div className="min-w-0">
            <span className="tag tag-dot tag-light-dot" data-reveal>Our pastors</span>
            <h2 id="lead-title" className="mt-6 text-statement" data-split>
              Shepherded by a team that serves with <span className="serif-accent text-emerald">love and grace.</span>
            </h2>
            <p className="mt-8 max-w-lg text-slate" data-reveal>
              LICC is led by {lead.name}, Lead Pastor, together with a pastoral team of {PASTORS.length - 1} pastors.
            </p>
            <div className="mt-8 flex -space-x-3" data-reveal>
              {PASTORS.slice(1, 7).map((p, i) => (
                <Link key={p.slug} href={`/pastors#${p.slug}`} title={`${p.name}, ${p.role}`} className={`relative h-14 w-14 overflow-hidden rounded-full border-2 border-paper bg-paper-2 transition-transform duration-300 hover:z-10 hover:-translate-y-1 ${i >= 4 ? 'hidden sm:block' : ''}`}>
                  <Image src={p.photo} alt={p.name} fill sizes="56px" className="object-cover object-top" />
                </Link>
              ))}
              <Link href="/pastors" className="relative grid h-14 w-14 place-items-center rounded-full border-2 border-paper bg-ink text-white" aria-label="Meet all our pastors"><ArrowUpRight size={18} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="section-y rule-t bg-paper" aria-labelledby="events-title" data-header-theme="light">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="tag tag-dot tag-light-dot" data-reveal>{upcoming.length ? 'Upcoming events' : 'Recent events'}</span>
              <h2 id="events-title" className="mt-5 max-w-[18ch] text-h2" data-split>{upcoming.length ? 'Mark your calendar.' : 'Moments from this year.'}</h2>
            </div>
            <div data-reveal><ButtonLink href="/events" variant="light">All events</ButtonLink></div>
          </div>
          <ul className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {highlights.map((e) => (
              <li key={e.slug} data-reveal>
                <Link href="/events" className="group block">
                  <div className="media-frame aspect-[16/10]">
                    <Image src={e.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
                  </div>
                  <p className="mt-5 flex items-center gap-2 text-sm text-slate"><CalendarDays size={15} aria-hidden="true" />{fmtDate(e.start, { day: 'numeric', month: 'short', year: 'numeric' })}{e.end ? ` – ${fmtDate(e.end, { day: 'numeric', month: 'short' })}` : ''} · {e.time}</p>
                  <h3 className="mt-2 text-[1.45rem] leading-tight tracking-[-0.03em]">{e.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Photo strip */}
      <section aria-label="Life at LICC" className="overflow-hidden bg-paper pb-[clamp(4rem,8vw,7rem)]">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]" style={{ ['--marquee-duration' as string]: '70s' }}>
          {[...Array(2)].flatMap((_, k) =>
            [IMG.praise, IMG.choir, IMG.conference, IMG.congregation, IMG.worshipTeam, IMG.seated].map((src, i) => (
              <div key={`${k}-${i}`} className="relative h-[clamp(12rem,24vw,20rem)] w-[clamp(18rem,36vw,30rem)] shrink-0 overflow-hidden rounded-sm" aria-hidden={k === 1 ? true : undefined}>
                <Image src={src} alt={k === 0 ? 'Worship and fellowship at LICC' : ''} fill sizes="36vw" className="object-cover" />
              </div>
            )),
          )}
        </div>
      </section>

      {/* App + location */}
      <section className="bg-paper pb-[clamp(5rem,11vw,10rem)]" aria-label="Stay connected" data-header-theme="light">
        <div className="container-x grid gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-10 rounded-sm bg-emerald p-8 text-white md:p-12" data-reveal>
            <div>
              <Smartphone aria-hidden="true" />
              <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.05] tracking-[-0.04em]">Take LICC with you.</h2>
              <p className="mt-4 max-w-md text-white/80">Stay connected to LICC wherever you are with the LICC mobile app.</p>
            </div>
            <ButtonLink href={CHURCH.app} variant="light" className="w-fit">Get it on Google Play</ButtonLink>
          </div>
          <div className="flex flex-col justify-between gap-10 rounded-sm bg-card p-8 ring-1 ring-rule md:p-12" data-reveal>
            <div>
              <MapPin className="text-emerald" aria-hidden="true" />
              <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.05] tracking-[-0.04em]">{CHURCH.venue}</h2>
              <p className="mt-4 max-w-md text-slate">{CHURCH.address}.</p>
            </div>
            <ButtonLink href={CHURCH.mapsHref} variant="ink" className="w-fit">Get directions</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
