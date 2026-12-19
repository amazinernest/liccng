import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { CHURCH, PASTORS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Our pastors',
  description: `Meet the pastors of ${CHURCH.name}, led by Revd. ‘Yemi Graceman Aduloju, Lead Pastor.`,
  alternates: { canonical: '/pastors' },
};

export default function PastorsPage() {
  const [lead, ...rest] = PASTORS;
  return (
    <>
      <PageHero tag="Our pastors" crumbs={[{ name: 'Pastors', path: '/pastors' }]} title={<>Shepherds of <span className="serif-accent text-emerald">the house.</span></>} intro={<p>The pastoral team that leads and cares for the LICC family.</p>} />
      <section className="bg-paper pb-[clamp(4rem,8vw,7rem)]" data-header-theme="light">
        <div className="container-x">
          <article id={lead.slug} className="grid scroll-mt-28 gap-10 rounded-sm bg-ink p-4 text-white md:grid-cols-[0.9fr_1.1fr] md:items-end md:p-6">
            <div className="media-frame aspect-[4/5] bg-ink-2" data-mask-reveal>
              <Image src={lead.photo} alt={`Portrait of ${lead.name}`} fill priority sizes="(min-width:768px) 40vw, 100vw" className="object-cover object-top" />
            </div>
            <div className="p-4 md:p-8">
              <span className="tag tag-dark tag-dot">{lead.role}</span>
              <h2 className="mt-6 text-h2 text-white">{lead.name}</h2>
              <p className="mt-4 font-serif text-[1.5rem] italic text-signal">{CHURCH.motto}</p>
            </div>
          </article>
          <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {rest.map((p) => (
              <li key={p.slug} id={p.slug} className="group scroll-mt-28" data-reveal>
                <div className="media-frame aspect-[4/5] bg-paper-2">
                  <Image src={p.photo} alt={`Portrait of ${p.name}`} fill sizes="(min-width:1024px) 24vw, (min-width:768px) 32vw, 50vw" className="object-cover object-top grayscale-[30%] transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-0" />
                </div>
                <h3 className="mt-4 text-[1.15rem] leading-tight tracking-[-0.02em] md:text-[1.3rem]">{p.name}</h3>
                <p className="mt-1 text-[0.875rem] text-slate">{p.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
