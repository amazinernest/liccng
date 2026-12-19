import Image from 'next/image';
import { ButtonLink } from '../ui/Button';
import { CHURCH, IMG } from '@/lib/content';

const times = [
  { k: 'School of the Spirit', v: 'Sundays · 7:30 AM' },
  { k: 'Worship Service', v: 'Sundays · 8:30 AM' },
  { k: 'Ezra Project', v: 'Tuesdays · 5:30 PM' },
  { k: 'Moriah Prayer', v: 'Wednesdays · 12:00 PM' },
];

export function Hero() {
  return (
    <section className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink" data-header-theme="dark" aria-labelledby="hero-title">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Image src={IMG.hero} alt="" fill priority sizes="100vw" className="hero-zoom object-cover object-[62%_30%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(21,17,12,0.92)_0%,rgba(21,17,12,0.7)_38%,rgba(21,17,12,0.15)_75%),linear-gradient(0deg,#15110c_0%,rgba(21,17,12,0)_45%)]" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="container-x flex flex-1 flex-col justify-end pb-10 pt-[calc(var(--header-h)+4rem)] md:pb-14">
        <span className="tag tag-dark tag-dot hero-fade w-fit" style={{ ['--d' as string]: '0.1s' }}>Welcome home</span>
        <h1 id="hero-title" className="mt-7 max-w-[13ch] text-display text-white">
          <span className="hero-line line-mask"><span>Welcome to LICC,</span></span>
          <span className="hero-line line-mask"><span>where grace</span></span>
          <span className="hero-line line-mask"><span><em className="serif-accent pr-[0.06em] text-signal">lifts.</em></span></span>
        </h1>
        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-[minmax(0,30rem)_1fr] md:items-end">
          <p className="hero-fade text-lead text-[#e4dccd]" style={{ ['--d' as string]: '0.45s' }}>
            {CHURCH.statement} Join us at {CHURCH.venue}, Samonda, Ibadan — or wherever you are, online.
          </p>
          <div className="hero-fade flex flex-wrap gap-3 md:justify-end" style={{ ['--d' as string]: '0.6s' }}>
            <ButtonLink href="/visit" variant="signal" magnetic>Plan a visit</ButtonLink>
            <ButtonLink href={CHURCH.live} variant="ghost-dark">Watch online</ButtonLink>
          </div>
        </div>
        <div className="hero-rule mt-12 h-px bg-white/15 md:mt-16" style={{ ['--d' as string]: '0.5s' }} />
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 pt-7 lg:grid-cols-4">
          {times.map((t, i) => (
            <div key={t.k} className="hero-fade" style={{ ['--d' as string]: `${0.7 + i * 0.08}s` }}>
              <dt className="text-[0.95rem] font-medium text-white">{t.k}</dt>
              <dd className="mt-1 text-[0.8125rem] text-mist">{t.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
