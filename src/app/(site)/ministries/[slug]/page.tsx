import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/site/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { MINISTRIES } from '@/lib/content';
import { MINISTRY_CONTENT } from '@/lib/ministries';

export const dynamicParams = false;
export function generateStaticParams() {
  return MINISTRIES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = MINISTRIES.find((x) => x.slug === slug);
  const c = MINISTRY_CONTENT[slug];
  if (!m || !c) return {};
  return { title: m.name, description: c.summary, alternates: { canonical: `/ministries/${slug}` } };
}

export default async function MinistryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = MINISTRIES.find((x) => x.slug === slug);
  const c = MINISTRY_CONTENT[slug];
  if (!m || !c) notFound();
  const others = MINISTRIES.filter((x) => x.slug !== slug);
  return (
    <>
      <PageHero tag="Ministry" crumbs={[{ name: 'Ministries', path: '/ministries' }, { name: m.name, path: `/ministries/${slug}` }]} title={<>{m.name}</>} intro={<p>{c.summary}</p>} />
      <section aria-hidden="true" className="bg-paper">
        <div className="container-x">
          <div className="media-frame relative aspect-[16/9] md:aspect-[21/8]" data-mask-reveal>
            <Image src={m.image} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section className="section-y bg-paper" aria-labelledby="article-title" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <span className="tag tag-dot tag-light-dot h-fit">From the ministry</span>
          <article className="max-w-[68ch]">
            <h2 id="article-title" className="text-h2">{c.title}</h2>
            <div className="mt-10 space-y-6 text-[1.075rem] leading-[1.75] text-ink/85">
              {c.body.map((b, i) => {
                if ('q' in b) return <blockquote key={i} className="border-l-2 border-emerald pl-5 serif-accent text-[1.25rem] leading-relaxed text-ink">{b.q}</blockquote>;
                if ('h' in b) return <h3 key={i} className="pt-4 text-h3 text-ink">{b.h}</h3>;
                if ('li' in b) return <p key={i} className="rounded-sm bg-card p-5 ring-1 ring-rule"><strong className="block font-medium text-ink">{b.lead}</strong><span className="mt-1 block">{b.li}</span></p>;
                return <p key={i}>{b.p}</p>;
              })}
            </div>
            {c.author && <p className="mt-10 border-t border-rule pt-6 font-medium text-ink">{c.author}</p>}
            <div className="mt-12 flex flex-wrap gap-3">
              <ButtonLink href={`/contact?subject=${encodeURIComponent(m.name)}`} variant="ink">{`Ask about ${m.name.replace(/ \(.*\)$/, '')}`}</ButtonLink>
              <ButtonLink href="/ministries" variant="light">All ministries</ButtonLink>
            </div>
          </article>
        </div>
      </section>
      <section className="bg-paper-2 py-16" aria-labelledby="more-title" data-header-theme="light">
        <div className="container-x">
          <h2 id="more-title" className="text-h3">Other ministries</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <a href={`/ministries/${o.slug}`} className="group flex items-center gap-5 rounded-sm bg-card p-4 ring-1 ring-rule transition-shadow hover:shadow-card">
                  <span className="relative block h-20 w-28 shrink-0 overflow-hidden rounded-sm"><Image src={o.image} alt="" fill sizes="112px" className="object-cover" /></span>
                  <span><span className="block text-lg">{o.name}</span><span className="mt-1 block text-sm text-slate">{MINISTRY_CONTENT[o.slug]?.summary}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
