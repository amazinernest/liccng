import Image from 'next/image';
import { ButtonLink } from '@/components/ui/Button';
import { IMG } from '@/lib/content';

export default function NotFound() {
  return (
    <section className="on-dark relative flex min-h-[100svh] items-end overflow-hidden bg-ink" data-header-theme="dark">
      <Image src={IMG.worship} alt="" fill sizes="100vw" className="object-cover opacity-30" />
      <div className="container-x relative pb-16 pt-[calc(var(--header-h)+5rem)]">
        <span className="tag tag-dark tag-dot">Page not found</span>
        <h1 className="title-in mt-6 max-w-[16ch] text-h1 text-white">We couldn’t find that page. <span className="serif-accent text-signal">You are still welcome.</span></h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="signal">Back to home</ButtonLink>
          <ButtonLink href="/visit" variant="ghost-dark">Plan a visit</ButtonLink>
        </div>
      </div>
    </section>
  );
}
