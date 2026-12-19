import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { CHURCH, MINISTRIES, tel } from '@/lib/content';

const who = [
  { label: 'About LICC', href: '/about' },
  { label: 'Our pastors', href: '/pastors' },
  { label: 'Ministries & departments', href: '/ministries' },
  { label: 'Plan a visit', href: '/visit' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-ink" data-header-theme="dark">
      <div className="container-x">
        <div className="grid gap-10 border-b border-rule-dark py-20 md:grid-cols-[1.4fr_1fr] md:items-end md:py-28">
          <div>
            <span className="tag tag-dark tag-dot" data-reveal>Sundays · 7:30 AM & 8:30 AM</span>
            <h2 className="mt-6 text-h1 text-white" data-split>
              There’s a seat for you. <span className="serif-accent text-signal">Welcome home.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end" data-reveal>
            <ButtonLink href="/visit" variant="signal" magnetic>Plan your visit</ButtonLink>
            <ButtonLink href={CHURCH.live} variant="ghost-dark">Watch online</ButtonLink>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-6 text-sm leading-relaxed text-mist">{CHURCH.statement}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {CHURCH.socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-sm border border-white/15 px-3 text-sm text-white/85 transition-colors hover:bg-white/10">{s.label}</a></li>
              ))}
            </ul>
          </div>
          <nav aria-labelledby="f-who">
            <p id="f-who" className="kicker !text-mist">Who we are</p>
            <ul className="mt-4 grid gap-1 text-[0.95rem]">{who.map((l) => <li key={l.href}><Link className="link-u inline-block py-1 text-white/90 hover:text-white" href={l.href}>{l.label}</Link></li>)}</ul>
          </nav>
          <nav aria-labelledby="f-min">
            <p id="f-min" className="kicker !text-mist">Ministries & media</p>
            <ul className="mt-4 grid gap-1 text-[0.95rem]">
              {MINISTRIES.map((m) => <li key={m.slug}><Link className="link-u inline-block py-1 text-white/90 hover:text-white" href={`/ministries#${m.slug}`}>{m.name}</Link></li>)}
              <li><Link className="link-u inline-block py-1 text-white/90 hover:text-white" href="/sermons">Sermons</Link></li>
              <li><a className="link-u inline-block py-1 text-white/90 hover:text-white" href={CHURCH.app} target="_blank" rel="noopener noreferrer">LICC mobile app</a></li>
              <li><a className="link-u inline-block py-1 text-white/90 hover:text-white" href={CHURCH.lighthouse} target="_blank" rel="noopener noreferrer">LightHouse</a></li>
            </ul>
          </nav>
          <div>
            <p className="kicker !text-mist">Visit & contact</p>
            <address className="mt-4 grid gap-2 text-[0.95rem] not-italic text-white/90">
              <a href={CHURCH.mapsHref} target="_blank" rel="noopener noreferrer" className="leading-relaxed">
                {CHURCH.venue},<br />{CHURCH.address}
                <span className="mt-1 flex items-center gap-1 text-sm text-signal">Get directions <ArrowUpRight size={14} aria-hidden="true" /></span>
              </a>
              {CHURCH.phones.map((p) => <a key={p} href={tel(p)} className="num link-u w-fit py-1">{p}</a>)}
              <a href={`mailto:${CHURCH.email}`} className="link-u w-fit py-1">{CHURCH.email}</a>
            </address>
          </div>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <div className="container-x">
          <svg viewBox="0 0 1000 150" className="w-full translate-y-[18%]" role="presentation" focusable="false">
            <text x="0" y="128" fill="#fff" fillOpacity="0.06" fontSize="168" fontWeight="500" letterSpacing="-9" fontFamily="var(--font-sans)" textLength="1000" lengthAdjust="spacingAndGlyphs">Where grace lifts</text>
          </svg>
        </div>
      </div>

      <div className="relative border-t border-rule-dark bg-ink">
        <div className="container-x flex flex-col gap-3 py-6 text-[0.8125rem] text-mist md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {CHURCH.name}. All rights reserved.</p>
          <p>Designed and developed by <a href="https://www.e65web.com.ng/" target="_blank" rel="noopener" className="link-u inline-block py-1 text-white/90 hover:text-white">E65Web</a></p>
        </div>
      </div>
    </footer>
  );
}
