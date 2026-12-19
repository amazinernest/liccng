import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { CHURCH, DEPARTMENTS, IMG, MINISTRIES } from '@/lib/content';
import { MINISTRY_CONTENT } from '@/lib/ministries';

export const metadata: Metadata = {
  title: 'Ministries & departments',
  description: 'Family Life Affairs, Light Impact Academy (LIMA), Kings Daughters and sixteen departments where you can serve at LICC.',
  alternates: { canonical: '/ministries' },
};

export default function MinistriesPage() {
  return (
    <>
      <PageHero tag="Get involved" crumbs={[{ name: 'Ministries', path: '/ministries' }]} title={<>Find your place <span className="serif-accent text-emerald">to serve.</span></>} intro={<p>Join a ministry or department and serve alongside the LICC family.</p>} />

      <section className="bg-paper pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="ministries-title" data-header-theme="light">
        <div className="container-x">
          <h2 id="ministries-title" className="sr-only">Ministries</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {MINISTRIES.map((m, i) => (
              <article key={m.slug} id={m.slug} className="group relative scroll-mt-28 overflow-hidden rounded-sm bg-ink text-white" data-reveal>
                <div className="relative aspect-[4/5]">
                  <Image src={m.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(21,17,12,0.9),rgba(21,17,12,0.1)_60%)]" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="num text-sm text-signal">Ministry 0{i + 1}</span>
                  <h3 className="mt-2 text-[1.8rem] leading-tight tracking-[-0.03em]">{m.name}</h3>
                  <p className="mt-2 text-sm text-white/80">{MINISTRY_CONTENT[m.slug]?.summary}</p>
                  <a href={`/ministries/${m.slug}`} className="link-u mt-3 inline-block py-1 text-sm text-white">Read more →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="departments" className="on-dark section-y scroll-mt-20 bg-ink" aria-labelledby="dept-title" data-header-theme="dark">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <span className="tag tag-dark tag-dot" data-reveal>Departments</span>
            <h2 id="dept-title" className="mt-5 text-h2 text-white" data-split>Our departments.</h2>
            <p className="mt-6 max-w-md text-mist" data-reveal>From ushering to media, sound and IT, there is a department where your gifts are needed.</p>
            <div className="media-frame mt-10 aspect-[4/3]" data-mask-reveal>
              <Image src={IMG.worshipTeam} alt="Members of the worship team singing" fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" />
            </div>
          </div>
          <ul className="grid content-start gap-px overflow-hidden rounded-sm bg-white/10 sm:grid-cols-2">
            {DEPARTMENTS.map((d, i) => (
              <li key={d} className="flex items-baseline gap-4 bg-ink px-5 py-5" data-reveal>
                <span className="num text-xs text-signal">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[1.15rem] tracking-[-0.02em] text-white">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-[clamp(4rem,8vw,7rem)]" data-header-theme="light">
        <div className="container-x flex flex-col gap-6 rounded-sm bg-card p-8 ring-1 ring-rule md:flex-row md:items-center md:justify-between md:p-12" data-reveal>
          <div>
            <h2 className="text-h3">Ready to serve?</h2>
            <p className="mt-2 text-slate">Speak to the church office and we’ll connect you with a ministry or department.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact?subject=Joining%20a%20department" variant="ink">Contact the office</ButtonLink>
            <ButtonLink href={`tel:${CHURCH.phones[0].replace(/\s/g, '')}`} variant="light">{`Call ${CHURCH.phones[0]}`}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
