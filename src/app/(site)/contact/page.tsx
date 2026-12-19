import type { Metadata } from 'next';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { ContactForm } from '@/components/forms/ContactForm';
import { CHURCH, tel } from '@/lib/content';

export const metadata: Metadata = { title: 'Contact', description: `Contact Lighthouse International Christian Centre: call ${CHURCH.phones.join(' or ')}, email ${CHURCH.email}, or visit ${CHURCH.venue}, Samonda, Ibadan.`, alternates: { canonical: '/contact' } };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ subject?: string }> }) {
  const { subject } = await searchParams;
  return (
    <>
      <PageHero tag="Contact" crumbs={[{ name: 'Contact', path: '/contact' }]} title={<>We’d love to <span className="serif-accent text-emerald">hear from you.</span></>} intro={<p>Call us, send an email, visit, or write to us below.</p>} />
      <section className="bg-paper pb-[clamp(5rem,11vw,10rem)]" data-header-theme="light">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <ul className="h-fit border-t border-rule">
            {CHURCH.phones.map((p) => (
              <li key={p} className="border-b border-rule">
                <a href={tel(p)} className="group flex items-center gap-5 py-6"><Phone size={19} className="text-emerald" aria-hidden="true" /><span className="flex-1"><span className="kicker block">Call</span><span className="num mt-1 block text-[1.2rem]">{p}</span></span><ArrowUpRight size={18} className="opacity-40 transition-all group-hover:rotate-45 group-hover:opacity-100" aria-hidden="true" /></a>
              </li>
            ))}
            <li className="border-b border-rule">
              <a href={`mailto:${CHURCH.email}`} className="group flex items-center gap-5 py-6"><Mail size={19} className="text-emerald" aria-hidden="true" /><span className="flex-1"><span className="kicker block">Email</span><span className="mt-1 block text-[1.2rem]">{CHURCH.email}</span></span><ArrowUpRight size={18} className="opacity-40 transition-all group-hover:rotate-45 group-hover:opacity-100" aria-hidden="true" /></a>
            </li>
            <li className="border-b border-rule">
              <a href={CHURCH.mapsHref} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 py-6"><MapPin size={19} className="text-emerald" aria-hidden="true" /><span className="flex-1"><span className="kicker block">Visit</span><span className="mt-1 block text-[1.2rem]">{CHURCH.venue}, {CHURCH.address}</span></span><ArrowUpRight size={18} className="opacity-40 transition-all group-hover:rotate-45 group-hover:opacity-100" aria-hidden="true" /></a>
            </li>
            <li className="py-6">
              <span className="kicker block">Follow</span>
              <span className="mt-3 flex flex-wrap gap-2">{CHURCH.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-sm bg-card px-3 text-sm ring-1 ring-rule hover:bg-paper-2">{s.label}</a>)}</span>
            </li>
          </ul>
          <ContactForm subject={subject} />
        </div>
      </section>
    </>
  );
}
