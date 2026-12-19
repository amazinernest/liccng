import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { GiveCard } from '@/components/forms/GiveCard';
import { CHURCH, GIVING, IMG, tel } from '@/lib/content';

export const metadata: Metadata = { title: 'Give', description: 'Give your tithes and offerings to Lighthouse International Christian Centre by bank transfer or GTBank USSD.', alternates: { canonical: '/give' } };

export default function GivePage() {
  return (
    <>
      <PageHero
        tag="Give"
        crumbs={[{ name: 'Give', path: '/give' }]}
        title={<>Your generosity <span className="serif-accent text-emerald">fuels the mission.</span></>}
        intro={<p>Giving your tithes and offerings is quick, easy, and secure — by bank transfer or GTBank USSD code.</p>}
      />
      <section className="bg-paper pb-[clamp(4rem,8vw,7rem)]" data-header-theme="light">
        <div className="container-x grid gap-4 lg:grid-cols-2">
          {GIVING.map((g) => <GiveCard key={g.accountNumber} {...g} />)}
        </div>
        <div className="container-x mt-8">
          <p className="max-w-3xl text-sm text-slate">
            For transfers, use the account number and bank details above. In the USSD codes, replace “amount” with the figure you wish to give. For enquiries call{' '}
            <a href={tel(CHURCH.givingPhone)} className="num text-ink underline underline-offset-2">{CHURCH.givingPhone}</a> or email{' '}
            <a href={`mailto:${CHURCH.email}`} className="text-ink underline underline-offset-2">{CHURCH.email}</a>.
          </p>
        </div>
      </section>
      <section aria-hidden="true" className="bg-paper pb-[clamp(5rem,11vw,10rem)]">
        <div className="container-x">
          <div className="media-frame relative aspect-[16/7]" data-mask-reveal>
            <Image src={IMG.giving} alt="" fill sizes="100vw" className="object-cover object-[50%_35%]" />
          </div>
        </div>
      </section>
    </>
  );
}
