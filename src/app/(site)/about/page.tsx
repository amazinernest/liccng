import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { CHURCH, ETHICS, HISTORY, IMG, MISSION, PASTORS, SERVICES, VISION } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About us',
  description: `${CHURCH.name} (LICC) is a family of believers in Samonda, Ibadan, pursuing God’s presence, growing in truth, and living with purpose.`,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        tag="Who we are"
        crumbs={[{ name: 'About', path: '/about' }]}
        title={<>A family where <span className="serif-accent text-emerald">grace lifts.</span></>}
        intro={<p>{CHURCH.name} is a family of believers pursuing God’s presence, growing in truth, and living with purpose — gathered at {CHURCH.venue}, Samonda, Ibadan.</p>}
      />
      <section aria-hidden="true" className="bg-paper">
        <div className="container-x">
          <div className="media-frame relative aspect-[16/9] md:aspect-[21/9]" data-mask-reveal>
            <div className="absolute inset-[-8%]" data-parallax="0.16">
              <Image src={IMG.congregation} alt="" fill sizes="100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-paper" aria-labelledby="mv-title" data-header-theme="light">
        <div className="container-x">
          <h2 id="mv-title" className="sr-only">Our mission and vision</h2>
          <div className="grid gap-px overflow-hidden rounded-sm border border-rule bg-rule lg:grid-cols-2">
            <div className="bg-card p-8 md:p-12" data-reveal>
              <span className="tag tag-dot tag-light-dot">Our mission</span>
              <p className="mt-8 text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.3] tracking-[-0.02em]">{MISSION}</p>
            </div>
            <div className="on-dark bg-emerald p-8 text-white md:p-12" data-reveal>
              <span className="tag tag-dark tag-dot">Vision statement</span>
              <p className="mt-8 text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.08] tracking-[-0.03em]">{VISION.replace(/\.$/, '')}<span className="serif-accent text-signal">.</span></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-paper-2" aria-labelledby="ethics-title" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <span className="tag tag-dot tag-light-dot h-fit" data-reveal>Our ethics</span>
          <div>
            <h2 id="ethics-title" className="max-w-[20ch] text-h2" data-split>The principles we live by.</h2>
            <ol className="mt-14 grid gap-px overflow-hidden rounded-sm border border-rule bg-rule sm:grid-cols-2 xl:grid-cols-4">
              {ETHICS.map((e, i) => (
                <li key={e.t} className="flex flex-col bg-card p-7 md:p-8" data-reveal>
                  <span className="num text-sm text-emerald">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-8 text-[1.45rem] leading-tight tracking-[-0.03em]">{e.t}</h3>
                  <p className="mt-2 text-slate">{e.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section-y bg-paper" aria-labelledby="story-title" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:h-fit">
            <span className="tag tag-dot tag-light-dot" data-reveal>Brief from history</span>
            <h2 id="story-title" className="mt-5 text-h2" data-split>Our story.</h2>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-rule pt-6" data-reveal>
              <div><dt className="kicker">Encounter</dt><dd className="num mt-2 text-lg">11 Nov 1986</dd></div>
              <div><dt className="kicker">LICC born</dt><dd className="num mt-2 text-lg">16 Apr 2006</dd></div>
            </dl>
          </div>
          <div className="space-y-6 text-lead text-slate">
            {HISTORY.map((para) => <p key={para.slice(0, 24)} data-reveal>{para}</p>)}
            <p className="text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight tracking-[-0.02em] text-ink" data-reveal>And in these years of her existence, <span className="serif-accent text-emerald">it could only have been God!</span></p>
          </div>
        </div>
      </section>

      <section className="on-dark section-y bg-ink" aria-labelledby="gather-title" data-header-theme="dark">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="media-frame aspect-[4/3]" data-mask-reveal>
            <Image src={IMG.choir} alt="The LICC choir gathered on stage" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <span className="tag tag-dark tag-dot" data-reveal>When we gather</span>
            <h2 id="gather-title" className="mt-5 text-h2 text-white" data-split>Online and onsite, every week.</h2>
            <ul className="mt-10 border-t border-white/12">
              {SERVICES.map((s) => (
                <li key={s.name} className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/12 py-4" data-reveal>
                  <span className="text-lg text-white">{s.name}</span>
                  <span className="num text-sm text-mist">{s.day} · {s.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10" data-reveal><ButtonLink href="/visit" variant="signal">Plan a visit</ButtonLink></div>
          </div>
        </div>
      </section>

      <section className="section-y bg-paper" aria-labelledby="team-title" data-header-theme="light">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="tag tag-dot tag-light-dot" data-reveal>Leadership</span>
              <h2 id="team-title" className="mt-5 text-h2" data-split>Our pastors.</h2>
            </div>
            <div data-reveal><ButtonLink href="/pastors" variant="light">Meet the pastoral team</ButtonLink></div>
          </div>
          <ul className="mt-14 grid gap-8 sm:grid-cols-3">
            {PASTORS.slice(0, 3).map((p) => (
              <li key={p.slug} data-reveal>
                <div className="media-frame aspect-[4/5] bg-paper-2"><Image src={p.photo} alt={`Portrait of ${p.name}`} fill sizes="(min-width:640px) 30vw, 100vw" className="object-cover object-top" /></div>
                <h3 className="mt-5 text-[1.35rem] tracking-[-0.03em]">{p.name}</h3>
                <p className="text-sm text-slate">{p.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
