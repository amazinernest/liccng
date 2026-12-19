import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { CHURCH, IMG, PASTORS, SERVICES } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About us',
  description: `${CHURCH.name} (LICC) is a family of believers in Samonda, Ibadan, pursuing God’s presence, growing in truth, and living with purpose.`,
  alternates: { canonical: '/about' },
};

const pillars = [
  { t: 'Pursuing God’s presence', d: 'Worship and prayer sit at the heart of church life — from Sunday services to Moriah Prayer in the middle of the week.' },
  { t: 'Growing in truth', d: 'The Word is taught every week, beginning each Sunday with the School of the Spirit before the Worship Service.' },
  { t: 'Living with purpose', d: 'We serve one another and our city through our ministries and departments, raised in Christ and empowered to shine.' },
];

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

      <section className="section-y bg-paper" aria-labelledby="pillars-title" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <span className="tag tag-dot tag-light-dot h-fit" data-reveal>What shapes us</span>
          <div>
            <h2 id="pillars-title" className="max-w-[20ch] text-h2" data-split>{CHURCH.motto}</h2>
            <ol className="mt-14 grid gap-px overflow-hidden rounded-sm border border-rule bg-rule md:grid-cols-3">
              {pillars.map((p, i) => (
                <li key={p.t} className="flex flex-col bg-card p-7 md:p-9" data-reveal>
                  <span className="num text-sm text-emerald">0{i + 1}</span>
                  <h3 className="mt-10 text-[1.5rem] leading-tight tracking-[-0.03em]">{p.t}</h3>
                  <p className="mt-3 text-slate">{p.d}</p>
                </li>
              ))}
            </ol>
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
