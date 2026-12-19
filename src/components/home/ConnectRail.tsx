'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

export type ConnectCard = { title: string; text: string; href: string; image: string; external?: boolean };

/** Valtriix-style photo card slider: swipe on touch, arrows on desktop. */
export function ConnectRail({ cards }: { cards: ConnectCard[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const go = (dir: number) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector('article');
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 16), behavior: 'smooth' });
  };
  return (
    <section className="section-y bg-paper" aria-labelledby="connect-title" data-header-theme="light">
      <div className="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="tag tag-dot tag-light-dot" data-reveal>United in faith</span>
          <h2 id="connect-title" className="mt-5 max-w-[16ch] text-h2" data-split>Ways to belong, grow and serve.</h2>
        </div>
        <div className="flex gap-2" data-reveal>
          <button type="button" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center rounded-sm bg-ink text-white transition-colors hover:bg-navy-3" aria-label="Previous"><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => go(1)} className="grid h-12 w-12 place-items-center rounded-sm bg-ink text-white transition-colors hover:bg-navy-3" aria-label="Next"><ArrowRight size={18} /></button>
        </div>
      </div>
      <div ref={rail} className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2" style={{ scrollPaddingInline: 'var(--gutter)' }} data-lenis-prevent-wheel>
        {cards.map((c) => {
          const inner = (
            <>
              <Image src={c.image} alt="" fill sizes="(min-width:1024px) 30vw, 80vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(21,17,12,0.85)_0%,rgba(21,17,12,0.05)_55%)]" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                <div>
                  <h3 className="text-[1.6rem] leading-tight tracking-[-0.03em]">{c.title}</h3>
                  <p className="mt-2 max-w-xs text-sm text-white/80">{c.text}</p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-signal text-ink transition-transform duration-500 group-hover:rotate-45" aria-hidden="true"><ArrowUpRight size={18} /></span>
              </div>
            </>
          );
          return (
            <article key={c.title} className="group relative aspect-[4/5] w-[78vw] shrink-0 snap-start overflow-hidden rounded-sm bg-ink sm:w-[46vw] lg:w-[calc((100vw-2*var(--gutter)-3rem)/3.3)] 2xl:w-[26rem]" data-cursor="Open">
              {c.external ? (
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="absolute inset-0" aria-label={c.title}>{inner}</a>
              ) : (
                <Link href={c.href} className="absolute inset-0" aria-label={c.title}>{inner}</Link>
              )}
            </article>
          );
        })}
        <div className="w-px shrink-0" aria-hidden="true" />
      </div>
    </section>
  );
}
