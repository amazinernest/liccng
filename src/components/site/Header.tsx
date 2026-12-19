'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useLive } from '@/components/live/useLive';
import { Radio } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { NAV, CHURCH, tel } from '@/lib/content';
import { useMotion } from '../motion/MotionProvider';

export function Header() {
  const liveStatus = useLive();
  const liveHref = liveStatus?.live ? liveStatus.href : CHURCH.live;
  const pathname = usePathname();
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const { lenis } = useMotion();

  useEffect(() => {
    let lastY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - lastY) > 6) { setHidden(y > lastY && y > 420); lastY = y; }
      let theme = 'light';
      document.querySelectorAll<HTMLElement>('[data-header-theme]').forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= 38 && r.bottom > 38) theme = s.dataset.headerTheme!;
      });
      setDark(theme === 'dark');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [pathname]);

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    if (menu) { lenis?.stop(); document.body.style.overflow = 'hidden'; } else { lenis?.start(); document.body.style.overflow = ''; }
  }, [menu, lenis]);

  const active = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const onDark = dark || menu;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[100] transition-transform duration-500 ease-[var(--ease-out-expo)] ${hidden && !menu ? '-translate-y-full' : ''}`}>
        <div className={`absolute inset-0 -z-10 transition-opacity duration-500 ${scrolled && !menu ? 'opacity-100' : 'opacity-0'} ${onDark ? 'bg-ink/75' : 'bg-paper/85'} backdrop-blur-xl`} aria-hidden="true" />
        <div className={`container-x flex h-[var(--header-h)] items-center justify-between gap-6 ${onDark ? 'text-white' : 'text-ink'}`}>
          <Link href="/" className="relative z-10 py-2" aria-label={`${CHURCH.name} — home`}>
            <Logo tone={onDark ? 'light' : 'dark'} />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className={`flex items-center gap-1 rounded-sm p-1 text-[0.9rem] transition-colors duration-500 ${onDark ? 'bg-white/[0.07] ring-1 ring-white/10' : 'bg-card ring-1 ring-rule'} backdrop-blur-md`}>
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={active(item.href) ? 'page' : undefined}
                    className={`block rounded-[3px] px-3.5 py-2 transition-colors ${active(item.href) ? (onDark ? 'bg-white/12' : 'bg-paper-2') : onDark ? 'hover:bg-white/10' : 'hover:bg-paper'}`}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-4">
            <a href={liveHref} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 py-2 text-sm xl:flex">
              {liveStatus?.live ? <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" aria-hidden="true" /> : <Radio size={15} aria-hidden="true" />} {liveStatus?.live ? 'Live now' : 'Watch live'}
            </a>
            <Link href="/give" aria-current={active('/give') ? 'page' : undefined} className="link-u hidden py-2 text-sm md:block">Give</Link>
            <div className="hidden sm:block"><ButtonLink href="/visit" variant="signal" size="sm">Plan a visit</ButtonLink></div>
            <button type="button" onClick={() => setMenu((m) => !m)} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu"
              className={`grid h-11 w-11 place-items-center rounded-sm lg:hidden ${onDark ? 'bg-white/10' : 'bg-ink text-white'}`}>
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-500 ${menu ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-500 ${menu ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" data-lenis-prevent {...(!menu ? { inert: true } : {})}
        className={`fixed inset-0 z-[90] overflow-y-auto bg-ink text-white transition-[clip-path,visibility] duration-700 ease-[var(--ease-in-out-quart)] lg:hidden ${menu ? 'visible [clip-path:inset(0_0_0%_0)]' : 'invisible [clip-path:inset(0_0_100%_0)]'}`}>
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-[calc(var(--header-h)+1.5rem)]">
          <ul className="border-t border-white/10">
            {[{ label: 'Home', href: '/' }, ...NAV, { label: 'Plan a visit', href: '/visit' }, { label: 'Give', href: '/give' }, { label: 'Contact', href: '/contact' }].map((item, i) => (
              <li key={item.href} className={`border-b border-white/10 transition-all duration-700 ease-[var(--ease-out-expo)] ${menu ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`} style={{ transitionDelay: menu ? `${250 + i * 45}ms` : '0ms' }}>
                <Link href={item.href} aria-current={active(item.href) ? 'page' : undefined} className="flex items-baseline justify-between py-4 text-[clamp(1.8rem,8vw,2.6rem)] leading-none tracking-[-0.04em]">
                  {item.label}<span className="num text-xs text-mist">{String(i + 1).padStart(2, '0')}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={`mt-auto grid gap-4 pt-10 transition-opacity delay-500 duration-500 ${menu ? 'opacity-100' : 'opacity-0'}`}>
            <ButtonLink href={liveHref} variant="signal" className="w-full justify-start">{liveStatus?.live ? 'Live now — watch the service' : 'Watch the service live'}</ButtonLink>
            <div className="grid gap-1 text-sm text-mist">
              {CHURCH.phones.map((p) => <a key={p} href={tel(p)} className="num py-1 text-white">{p}</a>)}
              <a href={`mailto:${CHURCH.email}`} className="py-1 text-white">{CHURCH.email}</a>
              <span>{CHURCH.venue}, Samonda, Ibadan</span>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
