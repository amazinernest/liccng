import Image from 'next/image';
import type { Metadata } from 'next';
import { Radio, Send, Smartphone } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { YouTube } from '@/components/home/YouTube';
import { CHURCH, IMG, LATEST_MESSAGE, fmtDate } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Sermons',
  description: 'Watch the latest message from LICC, catch the service live, or listen to sermons on Telegram and the LICC mobile app.',
  alternates: { canonical: '/sermons' },
};

const channels = [
  { icon: Radio, t: 'Watch live', d: 'Join Sunday and midweek services as they happen.', href: CHURCH.live, cta: 'live.liccng.org' },
  { icon: Send, t: 'Sermons on Telegram', d: 'Listen back to past messages in the LICC sermons channel.', href: CHURCH.telegramSermons, cta: 't.me/liccsermons' },
  { icon: Smartphone, t: 'LICC mobile app', d: 'Take the church with you on Android.', href: CHURCH.app, cta: 'Google Play' },
];

export default function SermonsPage() {
  return (
    <>
      <PageHero dark tag="Sermons" crumbs={[{ name: 'Sermons', path: '/sermons' }]} title={<>The Word, <span className="serif-accent text-signal">wherever you are.</span></>} intro={<p>Catch the latest message and be encouraged, strengthened, and inspired.</p>} />
      <section className="on-dark bg-ink pb-[clamp(5rem,11vw,10rem)]" data-header-theme="dark">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <YouTube id={LATEST_MESSAGE.youtubeId} title={`${LATEST_MESSAGE.title} — ${LATEST_MESSAGE.speaker}`} />
          <div>
            <span className="tag tag-dark tag-dot">This week’s message</span>
            <h2 className="mt-5 text-h2 text-white">{LATEST_MESSAGE.title}</h2>
            <p className="mt-4 text-lead text-mist">{LATEST_MESSAGE.speaker}</p>
            <p className="num mt-2 text-sm text-mist">{fmtDate(LATEST_MESSAGE.date)}</p>
          </div>
        </div>
      </section>
      <section className="section-y bg-paper" aria-labelledby="ch-title" data-header-theme="light">
        <div className="container-x">
          <h2 id="ch-title" className="text-h2" data-split>More ways to listen.</h2>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {channels.map((c) => (
              <li key={c.t} data-reveal>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col rounded-sm bg-card p-7 ring-1 ring-rule transition-shadow hover:shadow-card md:p-9">
                  <c.icon className="text-emerald" aria-hidden="true" />
                  <h3 className="mt-8 text-h3">{c.t}</h3>
                  <p className="mt-3 text-slate">{c.d}</p>
                  <span className="link-u mt-auto w-fit pt-8 text-sm font-medium">{c.cta} →</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="media-frame relative mt-16 aspect-[16/7]" data-mask-reveal>
            <Image src={IMG.listening} alt="Members of the congregation listening and taking notes" fill sizes="100vw" className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
