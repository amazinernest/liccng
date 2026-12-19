import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowUpRight, Radio, Send, Smartphone, MonitorPlay } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { YouTube } from '@/components/home/YouTube';
import { LiveNow } from '@/components/live/LiveNow';
import { getArchive } from '@/lib/youtube';
import { SermonArchive } from '@/components/sermons/SermonArchive';
import { CHURCH, IMG, fmtDate } from '@/lib/content';

export const revalidate = 900;

export const metadata: Metadata = {
  title: 'Sermons',
  description: 'Watch the latest messages from LICC on YouTube, catch the service live, or listen to sermons on Telegram and the LICC mobile app.',
  alternates: { canonical: '/sermons' },
};

const channels = [
  { icon: MonitorPlay, t: 'YouTube channel', d: 'Watch our messages and live services. Subscribe to get new uploads.', href: CHURCH.youtube.url, cta: 'youtube.com/@liccng' },
  { icon: Radio, t: 'Watch live', d: 'Join Sunday and midweek services as they happen.', href: CHURCH.live, cta: 'Live on YouTube' },
  { icon: Send, t: 'Sermons on Telegram', d: 'Listen back to past messages in the LICC sermons channel.', href: CHURCH.telegramSermons, cta: 't.me/liccsermons' },
  { icon: Smartphone, t: 'LICC mobile app', d: 'Take the church with you on Android.', href: CHURCH.app, cta: 'Google Play' },
];

const day = (iso: string) => (iso ? fmtDate(iso.slice(0, 10)) : '');

export default async function SermonsPage() {
  const videos = await getArchive();
  const [latest] = videos;
  return (
    <>
      <PageHero dark tag="Sermons" crumbs={[{ name: 'Sermons', path: '/sermons' }]} title={<>The Word, <span className="serif-accent text-signal">wherever you are.</span></>} intro={<p>Watch the latest messages from LICC. New sermons show up here once they are on our YouTube channel.</p>} />
      <LiveNow />
      <section className="on-dark bg-ink pb-[clamp(5rem,11vw,10rem)]" data-header-theme="dark">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <YouTube id={latest.id} title={latest.title} />
          <div>
            <span className="tag tag-dark tag-dot">Latest message</span>
            <h2 className="mt-5 text-h3 text-white md:text-h2">{latest.title}</h2>
            {latest.published && <p className="num mt-4 text-sm text-mist">{day(latest.published)}</p>}
            <a href={CHURCH.youtube.url} target="_blank" rel="noopener noreferrer" className="link-u mt-8 inline-flex items-center gap-1.5 text-sm text-white">Subscribe on YouTube <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
      <section className="section-y bg-paper" aria-labelledby="recent-title" data-header-theme="light">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="recent-title" className="text-h2" data-split>Sermon library.</h2>
            <a href={`${CHURCH.youtube.url}/videos`} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1.5 text-sm font-medium">All videos on YouTube <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <p className="mt-4 max-w-[60ch] text-slate">Browse messages by year and month.</p>
          <div className="mt-10"><SermonArchive videos={videos.map(({ id, title, published }) => ({ id, title, published }))} /></div>
        </div>
      </section>
      <section className="section-y bg-paper-2" aria-labelledby="ch-title" data-header-theme="light">
        <div className="container-x">
          <h2 id="ch-title" className="text-h2" data-split>More ways to listen.</h2>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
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
